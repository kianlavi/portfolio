import { withBase } from './url';

export type Clip = { src: string; caption?: string; orientation?: 'portrait' | 'landscape' };
export type Group = {
  slug: string;
  title: string;
  kicker?: string;
  year: string;
  role?: string;
  description: string;
  clips: Clip[];
};

const enc = encodeURIComponent;
export const inbox = (name: string) => withBase(`/inbox/${enc(name)}`);
export const portrait = inbox('about me.jpeg');

export const groups: Group[] = [
  {
    slug: 'ptwa',
    title: 'Profile to WhatsApp',
    kicker: 'Meta · Business Messaging',
    year: '2025',
    role: 'Product Designer',
    description:
      'A new entry point that lets people start a WhatsApp chat from any Meta profile. The work spanned the current state audit and a launch surface — a rainbow banner — that pushed adoption past goal.',
    clips: [
      { src: 'ptwa - current experience.mov', caption: 'Current experience — diagnosing the gaps.', orientation: 'portrait' },
      { src: 'ptwa - rainbow banner.mov', caption: 'Rainbow banner — the launch entry point.', orientation: 'portrait' },
    ],
  },
  {
    slug: 'ig-to-wa',
    title: 'Instagram → WhatsApp',
    kicker: 'Meta · Cross-app messaging',
    year: '2025',
    role: 'Product Designer',
    description:
      'Designing the bridge between an Instagram conversation and a WhatsApp follow-up. Iterations covered the XMA → summary → message-send arc on iOS, and a v2 pass on Android.',
    clips: [
      { src: 'ig → wa - draft 2.1 xma → summary.mov', caption: 'Draft 2.1 — XMA into summary.', orientation: 'portrait' },
      { src: 'ig → wa - 2.2 summary → message send.mov', caption: 'Draft 2.2 — summary into message send.', orientation: 'portrait' },
      { src: 'ig → wa, v2 android.mov', caption: 'V2 — Android pass.', orientation: 'portrait' },
    ],
  },
  {
    slug: '3pd',
    title: 'Third-party data sharing',
    kicker: 'Meta · Privacy & Ads',
    year: '2025',
    role: 'Product Designer',
    description:
      'A unified surface for explaining and controlling what gets shared with advertisers — across the data sharing modal, iOS, and the PC web flow.',
    clips: [
      { src: '3pd - ads data sharing modal.mp4', caption: 'Ads data sharing modal.', orientation: 'landscape' },
      { src: '3pd - ios.mp4', caption: 'iOS flow.', orientation: 'portrait' },
      { src: '3pd - pc.mp4', caption: 'Web (PC) flow.', orientation: 'landscape' },
    ],
  },
  {
    slug: 'bcf',
    title: 'Business Chats Feature',
    kicker: 'Meta · Business Messaging',
    year: '2025',
    role: 'Product Designer',
    description:
      'Bringing the feature into the chat surface itself. The Android pass and the entry from an existing chat thread.',
    clips: [
      { src: 'bcf - android.mov', caption: 'Android.', orientation: 'portrait' },
      { src: 'bcf - from chats.mov', caption: 'From chats.', orientation: 'portrait' },
    ],
  },
];

// Flat list, useful for themes that want to shuffle/mix
export const allClips = groups.flatMap((g) =>
  g.clips.map((c) => ({ ...c, group: g.slug, groupTitle: g.title, year: g.year })),
);
