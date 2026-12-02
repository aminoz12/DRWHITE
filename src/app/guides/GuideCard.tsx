import Link from 'next/link';
import Image from 'next/image';
import type { Guide } from '@/content/guides/types';

export default function GuideCard({ guide, headingLevel: Heading = 'h3' }: { guide: Guide; headingLevel?: 'h2' | 'h3' }) {
  return (
    <Link href={`/guides/${guide.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-lavender">
        <Image
          src={guide.image.src}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <p className="type-eyebrow mt-5 text-violet">
        {guide.topic} · {guide.readMinutes} min read
      </p>
      <Heading className="mt-2 text-balance font-display font-wide text-lg font-extrabold uppercase leading-tight tracking-[-0.01em] text-grape transition-colors group-hover:text-violet">
        {guide.title}
      </Heading>
      <p className="mt-2 line-clamp-3 text-base leading-relaxed text-gray-600">{guide.description}</p>
    </Link>
  );
}
