import GuideCard from '@/app/guides/GuideCard';
import type { Guide } from '@/content/guides/types';
import SectionHeading from './SectionHeading';
import Marker from './Marker';

// "Keep reading" block under guides, product pages and landing pages: the
// internal links that tie the shop and the guides together.
export default function RelatedGuides({
  guides,
  eyebrow = 'Guides',
  className = 'bg-white',
}: {
  guides: Guide[];
  eyebrow?: string;
  className?: string;
}) {
  if (!guides.length) return null;
  return (
    <section aria-labelledby="related-guides-heading" className={`py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="related-guides-heading"
          eyebrow={eyebrow}
          split
          title={
            <>
              Good <Marker>to know</Marker>
            </>
          }
          action={{ label: 'All guides', href: '/guides' }}
        />
        <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {guides.slice(0, 3).map((guide) => (
            <li key={guide.slug}>
              <GuideCard guide={guide} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
