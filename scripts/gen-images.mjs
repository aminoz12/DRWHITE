// Generates the images listed in public/assets/AI-PROMPTS.md with the OpenAI Images API.
// Prompts with an "Attach:" line go to /images/edits with those cut-outs from public/assets/clean/
// as references; the rest go to /images/generations. Results land in public/assets/ai/<n>.png.
//
//   npm run images -- 1 4-6 21          generate these numbers (skips ones already made)
//   npm run images -- all               every prompt in the file
//   --story                             9:16 Instagram Story version (<n>-story.png)
//   --again                             make another version next to the existing one (<n>-2.png, …)
//   --quality high|xhigh|max|medium|low (default high)
//   --model <id>                        (default gpt-image-2.6-sunburst)
//   --jobs <n>                          parallel requests (default 2)
//   --file <path>                       another prompt file (e.g. docs/launch-15-posters.md);
//                                       its results go to public/assets/ai/<file name>/
//   --dry                               show what would be sent, no API calls
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const refsDir = resolve(root, 'public/assets/clean');

// USD per 1M tokens (OpenAI pricing for the gpt-image-2.x family, Nov 2026).
const PRICE = { imageIn: 8, textIn: 5, out: 30 };
const SIZES = { feed: '1088x1360', story: '1152x2048' }; // 4:5 and 9:16, both multiples of 16

function parseEnvFile(filePath) {
  if (!existsSync(filePath)) return {};
  return Object.fromEntries(
    readFileSync(filePath, 'utf8')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#') && line.includes('='))
      .map((line) => {
        const i = line.indexOf('=');
        return [line.slice(0, i).trim(), line.slice(i + 1).trim().replace(/^(['"])(.*)\1$/, '$2')];
      }),
  );
}

function parsePrompts(markdown) {
  const entries = [];
  const sections = markdown.split(/^### /m).slice(1);
  for (const section of sections) {
    const head = section.match(/^(\d+)\.png:\s*(.+)$/m);
    const prompt = section.match(/```\r?\n([\s\S]*?)\r?\n```/);
    if (!head || !prompt) continue;
    const attachLine = section.match(/^Attach:(.*)$/m)?.[1] ?? '';
    entries.push({
      id: Number(head[1]),
      title: head[2].trim(),
      refs: [...attachLine.matchAll(/`([^`]+\.(?:png|jpe?g|webp))`/gi)].map((m) => m[1]),
      prompt: prompt[1].trim(),
    });
  }
  return entries;
}

function parseArgs(argv) {
  const opts = { ids: [], all: false, story: false, again: false, dry: false, quality: 'high', model: 'gpt-image-2.6-sunburst', jobs: 2, file: null };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === 'all') opts.all = true;
    else if (arg === '--story') opts.story = true;
    else if (arg === '--again') opts.again = true;
    else if (arg === '--dry') opts.dry = true;
    else if (arg === '--quality') opts.quality = argv[++i];
    else if (arg === '--model') opts.model = argv[++i];
    else if (arg === '--jobs') opts.jobs = Math.max(1, Number(argv[++i]) || 1);
    else if (arg === '--file') opts.file = argv[++i];
    else if (/^\d+(-\d+)?$/.test(arg)) {
      const [from, to = from] = arg.split('-').map(Number);
      for (let n = from; n <= to; n++) opts.ids.push(n);
    } else throw new Error(`Unknown argument: ${arg}`);
  }
  return opts;
}

function outputPath(outDir, id, story, again) {
  const stem = story ? `${id}-story` : `${id}`;
  const first = resolve(outDir, `${stem}.png`);
  if (!again || !existsSync(first)) return first;
  for (let v = 2; ; v++) {
    const next = resolve(outDir, `${stem}-${v}.png`);
    if (!existsSync(next)) return next;
  }
}

function buildPrompt(entry, story) {
  let prompt = entry.prompt;
  if (story) prompt = prompt.replace('Vertical 4:5', 'Vertical 9:16');
  if (entry.refs.length > 1) {
    const list = entry.refs.map((file, i) => `image ${i + 1} is the ${file.replace(/^cliniwhite-|\.\w+$/g, '').replace(/-/g, ' ')}`);
    prompt = `Reference images: ${list.join('; ')}.\n\n${prompt}`;
  }
  return prompt;
}

async function callApi(key, entry, opts) {
  const size = opts.story ? SIZES.story : SIZES.feed;
  const prompt = buildPrompt(entry, opts.story);
  const common = { model: opts.model, prompt, size, quality: opts.quality, output_format: 'png', n: 1 };

  let url;
  let init;
  if (entry.refs.length) {
    const form = new FormData();
    for (const [k, v] of Object.entries(common)) form.append(k, String(v));
    for (const file of entry.refs) {
      form.append('image[]', new Blob([readFileSync(resolve(refsDir, file))], { type: 'image/png' }), file);
    }
    url = 'https://api.openai.com/v1/images/edits';
    init = { body: form };
  } else {
    url = 'https://api.openai.com/v1/images/generations';
    init = { body: JSON.stringify(common), headers: { 'Content-Type': 'application/json' } };
  }

  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, {
      method: 'POST',
      ...init,
      headers: { ...init.headers, Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(15 * 60 * 1000),
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok) return json;
    const retryable = res.status === 429 || res.status >= 500;
    if (!retryable || attempt === 3) throw new Error(`${res.status} ${json.error?.message ?? res.statusText}`);
    await new Promise((r) => setTimeout(r, 5000 * attempt));
  }
}

function costOf(usage) {
  if (!usage) return 0;
  const imageIn = usage.input_tokens_details?.image_tokens ?? 0;
  const textIn = usage.input_tokens_details?.text_tokens ?? usage.input_tokens - imageIn;
  return (imageIn * PRICE.imageIn + textIn * PRICE.textIn + usage.output_tokens * PRICE.out) / 1e6;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const promptsFile = resolve(root, opts.file ?? 'public/assets/AI-PROMPTS.md');
  const outDir = opts.file
    ? resolve(root, 'public/assets/ai', basename(promptsFile).replace(/\.md$/i, ''))
    : resolve(root, 'public/assets/ai');
  const entries = parsePrompts(readFileSync(promptsFile, 'utf8'));
  const byId = new Map(entries.map((e) => [e.id, e]));

  const missing = opts.ids.filter((id) => !byId.has(id));
  if (missing.length) throw new Error(`No prompt numbered ${missing.join(', ')} in ${basename(promptsFile)}`);
  const selected = opts.all ? entries : opts.ids.map((id) => byId.get(id));
  if (!selected.length) {
    console.log('Pick prompts to generate, e.g. `npm run images -- 1 4-6` or `npm run images -- all`.');
    return;
  }

  const jobs = selected
    .map((entry) => ({ entry, out: outputPath(outDir, entry.id, opts.story, opts.again) }))
    .filter(({ entry, out }) => {
      if (!opts.again && existsSync(out)) {
        console.log(`skip  ${entry.id}  already made (${basename(out)}; use --again for another version)`);
        return false;
      }
      return true;
    });

  if (opts.dry) {
    for (const { entry, out } of jobs) {
      console.log(`\n${entry.id}. ${entry.title} -> ${basename(out)}`);
      console.log(`   ${entry.refs.length ? `edit with ${entry.refs.join(', ')}` : 'generate'} | ${opts.model} | ${opts.quality} | ${opts.story ? SIZES.story : SIZES.feed}`);
      console.log(`   ${buildPrompt(entry, opts.story).replace(/\n/g, '\n   ')}`);
    }
    return;
  }

  const key = parseEnvFile(resolve(root, '.env.local')).OPENAI_API_KEY || process.env.OPENAI_API_KEY;
  if (!key) throw new Error('OPENAI_API_KEY is not set in .env.local');
  mkdirSync(outDir, { recursive: true });

  let total = 0;
  let failed = 0;
  const queue = [...jobs];
  const worker = async () => {
    for (let job = queue.shift(); job; job = queue.shift()) {
      const { entry, out } = job;
      const started = Date.now();
      console.log(`start ${entry.id}  ${entry.title}`);
      try {
        const json = await callApi(key, entry, opts);
        writeFileSync(out, Buffer.from(json.data[0].b64_json, 'base64'));
        const cost = costOf(json.usage);
        total += cost;
        console.log(`done  ${entry.id}  -> ${relative(root, out).replace(/\\/g, '/')}  ${Math.round((Date.now() - started) / 1000)}s  ~$${cost.toFixed(3)}`);
      } catch (err) {
        failed++;
        console.log(`FAIL  ${entry.id}  ${err.message}`);
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(opts.jobs, jobs.length) }, worker));

  if (jobs.length) console.log(`\n${jobs.length - failed}/${jobs.length} made, ~$${total.toFixed(2)} total`);
  if (failed) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
