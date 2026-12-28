import { getAppVideo, videoEmbedUrl, videoPosterPath, videoWatchUrl } from '@/lib/appVideos';
import { getSiteUrl } from '@/lib/hreflang';

type FaqItem = { question: string; answer: string };
type HowToStep = { number?: string; title: string; description: string };

export function FaqStructuredData({ id, items }: { id: string; items: FaqItem[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function VideoStructuredData({ slug, description }: { slug: string; description: string }) {
  const video = getAppVideo(slug);
  if (!video) return null;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title,
    description,
    thumbnailUrl: `${getSiteUrl()}${videoPosterPath(slug)}`,
    uploadDate: video.uploadDate,
    embedUrl: videoEmbedUrl(video.id),
    url: videoWatchUrl(video.id),
  };

  return (
    <script
      id={`${slug}-video-structured-data`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function HowToStructuredData({
  id,
  name,
  description,
  steps,
}: {
  id: string;
  name: string;
  description: string;
  steps: HowToStep[];
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: step.description,
    })),
  };

  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
