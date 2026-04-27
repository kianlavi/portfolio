import fs from 'node:fs';
import path from 'node:path';
import { withBase } from './url';

const CONTENT_DIR = path.join(process.cwd(), 'public', 'projects');

export type MediaType = 'image' | 'video' | 'gif' | 'svg';

export interface MediaItem {
  src: string;
  type: MediaType;
  caption?: string;
  alt?: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  company?: string;
  role?: string;
  year?: string;
  tags?: string[];
  summary?: string;
  link?: string;
  featured?: boolean;
  order?: number;
  cover?: string;
  media: MediaItem[];
}

function detectType(src: string): MediaType {
  const ext = path.extname(src).toLowerCase();
  if (['.mp4', '.webm', '.mov', '.m4v'].includes(ext)) return 'video';
  if (ext === '.gif') return 'gif';
  if (ext === '.svg') return 'svg';
  return 'image';
}

export function getProjects(): Project[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];

  const slugs = fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => fs.statSync(path.join(CONTENT_DIR, f)).isDirectory());

  const projects: Project[] = slugs.map((slug) => {
    const metaPath = path.join(CONTENT_DIR, slug, 'meta.json');
    if (!fs.existsSync(metaPath)) {
      return {
        slug,
        title: slug,
        media: [],
      };
    }
    const meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));
    const media: MediaItem[] = (meta.media ?? []).map((m: any) => ({
      caption: m.caption,
      alt: m.alt,
      type: m.type ?? detectType(m.src),
      src: withBase(`/projects/${slug}/${m.src}`),
    }));
    return {
      slug,
      ...meta,
      cover: meta.cover ? withBase(`/projects/${slug}/${meta.cover}`) : undefined,
      media,
    };
  });

  return projects.sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}
