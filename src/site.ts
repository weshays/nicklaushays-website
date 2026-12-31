// Everything that will change as Nick gets set up lives in this file.
// Anything left as null shows an obvious stand-in on the site.
import type { ImageMetadata } from 'astro';
import kitchenPTrap from './assets/videos/kitchen-p-trap.jpg';
import showerDrain from './assets/videos/shower-drain.jpg';
import toiletAuger from './assets/videos/toilet-auger.jpg';
import sinkHair from './assets/videos/sink-hair.jpg';
import tubDraining from './assets/videos/tub-draining.jpg';
import pTrap from './assets/videos/p-trap.jpg';
import washerDrain from './assets/videos/washer-drain.jpg';

export const site = {
  name: "Nick's Plumbing",
  description:
    'Nick is a plumber who works on the drains inside your house: sinks, showers, tubs, toilets and laundry.',
  /** Shown exactly as typed, e.g. '(555) 123-4567'. The call buttons dial it. */
  phone: null as string | null,
  /** One line under the phone number, e.g. where he works and when. */
  areaAndHours: null as string | null,
  /** Full links to his channel and profile. */
  youtube: null as string | null,
  instagram: null as string | null,
};

export const phoneText = site.phone ?? '(000) 000-0000';
/** With no number yet, call buttons go to the contact section instead of dialing. */
export const phoneHref = site.phone ? `tel:${site.phone.replace(/[^\d+]/g, '')}` : '#contact';

export interface Video {
  title: string;
  /** The part after "v=" in the YouTube address. Plays on the page. */
  youtubeId?: string;
  /** Full link to an Instagram reel. Opens on Instagram. */
  instagramUrl?: string;
  /** Leave out on a YouTube video to use its own thumbnail. */
  image?: ImageMetadata;
}

// The first video is the big one.
export const videos: Video[] = [
  { title: 'Swapping a leaky P-trap under a kitchen sink', image: kitchenPTrap },
  { title: 'Snaking a shower drain', image: showerDrain },
  { title: 'Clearing a toilet clog with an auger', image: toiletAuger },
];

export const reels: Video[] = [
  { title: 'What came out of this sink', image: sinkHair },
  { title: 'The best sound in plumbing', image: tubDraining },
  { title: 'What a P-trap actually does', image: pTrap },
  { title: 'Why your washer drain overflows', image: washerDrain },
];
