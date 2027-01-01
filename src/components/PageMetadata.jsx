import { useEffect } from 'react';
export default function PageMetadata({ title, description, path, image = '/2e-studio-social-v1.jpg', imageAlt }) {
  const url = `https://jessie2e.com${path}`;
  const imageUrl = `https://jessie2e.com${image}`;
  const imageType = /\.jpe?g$/i.test(image) ? 'image/jpeg' : 'image/png';
  const resolvedImageAlt = imageAlt ?? (image === '/2e-studio-social-v1.jpg' ? '2e Studio bird artwork beside the words Look better online. Run better behind the scenes. Custom websites. Smarter systems. Affordable support.' : `Social sharing preview for ${title}`);
  useEffect(() => {
    document.title = title;
    const values = { 'meta[name="description"]': description, 'link[rel="canonical"]': url, 'meta[property="og:title"]': title, 'meta[property="og:description"]': description, 'meta[property="og:url"]': url, 'meta[property="og:image"]': imageUrl, 'meta[property="og:image:type"]': imageType, 'meta[property="og:image:alt"]': resolvedImageAlt, 'meta[name="twitter:card"]': 'summary_large_image', 'meta[name="twitter:title"]': title, 'meta[name="twitter:description"]': description, 'meta[name="twitter:image"]': imageUrl, 'meta[name="twitter:image:alt"]': resolvedImageAlt };
    Object.entries(values).forEach(([selector, value]) => {
      const tags = [...document.head.querySelectorAll(selector)];
      tags.slice(0, -1).forEach(tag => tag.remove());
      tags.at(-1)?.setAttribute(selector.startsWith('link') ? 'href' : 'content', value);
    });
  }, [title, description, url, imageUrl, resolvedImageAlt, imageType]);
  return <><title>{title}</title><meta name="description" content={description}/><link rel="canonical" href={url}/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:url" content={url}/><meta property="og:image" content={imageUrl}/><meta property="og:image:width" content="1200"/><meta property="og:image:height" content="630"/><meta property="og:image:type" content={imageType}/><meta property="og:image:alt" content={resolvedImageAlt}/><meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content={title}/><meta name="twitter:description" content={description}/><meta name="twitter:image" content={imageUrl}/><meta name="twitter:image:alt" content={resolvedImageAlt}/></>;
}
