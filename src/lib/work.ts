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
    slug: 'ig-to-wa',
    title: 'Instagram → WhatsApp',
    kicker: 'Meta · Cross-app messaging',
    year: '2025',
    role: 'Product Designer',
    description:
      'Designing the bridge between a person talking to a business on instagram, and getting a follow-up on whatsapp.',
    clips: [
      { src: 'ig to wa - full (green).mov', caption: 'Full flow.', orientation: 'portrait' },
      { src: 'ig to wa - ad.mov', caption: 'Ad — the entry point.', orientation: 'portrait' },
      { src: 'ig to wa - ig.mov', caption: 'Instagram — the conversation.', orientation: 'portrait' },
      { src: 'ig to wa - wa.mov', caption: 'WhatsApp — the follow-up.', orientation: 'portrait' },
    ],
  },
  {
    slug: 'bcf',
    title: 'Business Conversational Feedback',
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
    slug: 'ayi',
    title: 'Access Your Information',
    kicker: 'Meta · Privacy',
    year: '2021',
    role: 'Product Designer',
    description:
      'A redesigned surface for people to see and manage the data Meta has about them — a unified flow across mobile and web.',
    clips: [
      { src: '3pd - ads data sharing modal.mp4', caption: 'Ads data sharing modal.', orientation: 'landscape' },
      { src: '3pd - ios.mp4', caption: 'iOS flow.', orientation: 'portrait' },
      { src: '3pd - pc.mp4', caption: 'Web (PC) flow.', orientation: 'landscape' },
    ],
  },
];

// Flat list, useful for themes that want to shuffle/mix
export const allClips = groups.flatMap((g) =>
  g.clips.map((c) => ({ ...c, group: g.slug, groupTitle: g.title, year: g.year })),
);
