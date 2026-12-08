// @purpose Map each remote media URL to the local file under /public/media that serves it.
import { MEDIA } from './media.mjs';

export { MEDIA };

const kebab = (s) => s.normalize('NFKD').replace(/[^\w\s-]/g, '').trim().toLowerCase().replace(/[\s_]+/g, '-');

export function localPath(url, base) {
  const ext = (url.match(/\.(jpe?g|png|webp|gif)(?:$|\?)/i)?.[1] || 'jpg').toLowerCase();
  const [dir, name] = base.split('/');
  return `media/${dir}/${kebab(name)}.${ext}`;
}

export const posterSrc = (slug) => {
  const p = MEDIA[slug]?.poster;
  return p ? `/${localPath(p.src, `posters/${slug}`)}` : null;
};

export const photoSrc = (name, url) => (url ? `/${localPath(url, `cast/${name}`)}` : null);
