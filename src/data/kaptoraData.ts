export type ScreenCategory = 'All' | 'Recording' | 'Library' | 'Settings' | 'Privacy';

export type ResolutionOption = '720p HD' | '1080p FHD' | 'Native';
export type FrameRateOption = '30fps' | '60fps';
export type AudioOption = 'No Audio' | 'Mic Only' | 'Internal + Mic';
export type FacecamShapeOption = 'Circle' | 'Rounded' | 'Portrait';
export type FacecamSizeOption = 'Small' | 'Medium' | 'Large';
export type CameraLensOption = 'Front' | 'Back';

export interface AppScreenshot {
  id: string;
  title: string;
  caption: string;
  category: Exclude<ScreenCategory, 'All'>;
  meta: string;
  src: string;
  alt: string;
}

export interface TourChapter {
  id: string;
  index: string;
  label: string;
  title: string;
  description: string;
  highlights: { heading: string; detail: string }[];
  screenshotId: string;
  controlMode: 'capture' | 'floating' | 'settings' | 'library';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const assetUrl = (filePath: string) => `${import.meta.env.BASE_URL}${filePath}`;

export const KAPTORA_ASSETS = {
  logoMark: assetUrl('assets/aistudio/1798154457625_12be1948.png'),
  splashPoster: assetUrl('assets/aistudio/file_000000002d1891f48e7a9a0230111dd1_8adcb225.png'),
  recordScreen: assetUrl('assets/aistudio/1798209274121_e9eeabae.jpg'),
  libraryScreen: assetUrl('assets/aistudio/1798209278236_7a1e494e.jpg'),
  settingsScreen: assetUrl('assets/aistudio/1798209284948_63072548.jpg'),
  privacyScreen: assetUrl('assets/aistudio/1798209290909_18310053.jpg'),
  onboardingCapture: assetUrl('assets/aistudio/1798209297492_bb13c2d2.jpg'),
  onboardingFloating: assetUrl('assets/aistudio/1798209302655_d66cbb12.jpg'),
  onboardingTrim: assetUrl('assets/aistudio/1798209307716_6b44bfc2.jpg'),
  splashPhone: assetUrl('assets/aistudio/1798209313518_c6ab7e45.jpg'),
} as const;

export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.kaptora.recorder';
export const SUPPORT_EMAIL = 'adamamrani888@gmail.com';

export const DEVELOPER_INFO = {
  fullName: 'Hsayni Abdelaziz',
  brandHandle: 'Hsaynix',
  role: 'Independent Android Developer',
  location: 'Morocco',
  email: 'adamamrani888@gmail.com',
  phoneDisplay: '+212 622 218 981',
  phoneHref: 'tel:+212622218981',
  portfolioUrl: 'https://hsaynix.github.io/portfolio',
  portfolioDisplay: 'hsaynix.github.io/portfolio',
} as const;

export const APP_SCREENSHOTS: AppScreenshot[] = [
  {
    id: 'record-main',
    title: 'One-Tap Studio Recorder',
    caption: 'Start recording in 1080p 60fps with instant access to audio, video quality, countdown timer, floating bubble, and Drawing Studio.',
    category: 'Recording',
    meta: '1080p · 60fps · Unlimited',
    src: KAPTORA_ASSETS.recordScreen,
    alt: 'Kaptora main recording screen showing the Record button, timer, audio, quality, and floating tools',
  },
  {
    id: 'floating-tools',
    title: 'Floating Controls & Live Annotation',
    caption: 'Command your session from any app with a draggable pill containing Pause, Instant Snap, Bookmark, 6-tool Drawing Studio, and Stop.',
    category: 'Recording',
    meta: '6 Drawing Tools · 5 Colors',
    src: KAPTORA_ASSETS.onboardingFloating,
    alt: 'Kaptora floating controls bar and live annotation color swatches screen',
  },
  {
    id: 'onboarding-capture',
    title: 'Crisp Capture with Dual Audio',
    caption: 'Combine clean internal device audio with live microphone voice commentary and smart countdown timers before rolling.',
    category: 'Recording',
    meta: 'Internal + Mic · Countdown',
    src: KAPTORA_ASSETS.onboardingCapture,
    alt: 'Kaptora screen highlighting 1080p 60fps recording with internal audio and microphone',
  },
  {
    id: 'library-clips',
    title: 'Organize & Manage Clips',
    caption: 'Browse, import, rename, and share recorded videos from a clean on-device library with duration and file-size details.',
    category: 'Library',
    meta: '42.8 MB View · Fast Import',
    src: KAPTORA_ASSETS.libraryScreen,
    alt: 'Kaptora clip library showing recorded videos with thumbnails, timestamps, and sizes',
  },
  {
    id: 'onboarding-trim',
    title: 'On-Device MP4 Trimmer & Bookmarks',
    caption: 'Jump directly to bookmarked moments, trim clips to the exact frame, preview playback speed, and share in one tap.',
    category: 'Library',
    meta: 'MP4 Trimmer · 2x Preview',
    src: KAPTORA_ASSETS.onboardingTrim,
    alt: 'Kaptora onboarding screen showcasing the on-device MP4 trimmer and bookmarks',
  },
  {
    id: 'studio-settings',
    title: 'Customizable Studio & Facecam',
    caption: 'Pick front or back camera lens, switch between Circle, Rounded, or Portrait facecam shapes, and tune encoding resolution and framerate.',
    category: 'Settings',
    meta: 'Facecam · Encoding',
    src: KAPTORA_ASSETS.settingsScreen,
    alt: 'Kaptora studio settings screen showing floating bubble, facecam shapes, and video encoding options',
  },
  {
    id: 'privacy-device',
    title: '100% Private & On-Device',
    caption: 'Keep every recording and screenshot stored exclusively on your phone with transparent permissions, cache cleanup, and zero cloud uploads.',
    category: 'Privacy',
    meta: 'Local Storage · No Cloud',
    src: KAPTORA_ASSETS.privacyScreen,
    alt: 'Kaptora privacy settings screen showing on-device storage note and legal support links',
  },
  {
    id: 'splash-studio',
    title: 'Kaptora Studio Launch',
    caption: 'A lightweight, calm launch experience that gets you from home screen to recording without accounts, ads, or setup friction.',
    category: 'Privacy',
    meta: 'v1.0 · No Account Needed',
    src: KAPTORA_ASSETS.splashPhone,
    alt: 'Kaptora Studio splash screen displaying the Kaptora logo mark',
  },
];

export const TOUR_CHAPTERS: TourChapter[] = [
  {
    id: 'capture',
    index: '01',
    label: 'One-Tap Capture',
    title: 'Record fluid 1080p 60fps video without friction',
    description:
      'Open Kaptora and tap Record. Set your audio source, resolution, and countdown timer right below the dial before you capture.',
    highlights: [
      {
        heading: 'Smart countdowns',
        detail: 'Give yourself a 3-second buffer to switch into your game or demo screen.',
      },
      {
        heading: 'No time limits',
        detail: 'Capture quick UI bugs or full walkthroughs with zero artificial caps or watermarks.',
      },
    ],
    screenshotId: 'record-main',
    controlMode: 'capture',
  },
  {
    id: 'floating',
    index: '02',
    label: 'Floating Tools',
    title: 'Pause, bookmark, and annotate live over any app',
    description:
      'A sleek draggable floating bubble stays within thumb reach so you can highlight UI elements or snap screenshots mid-recording.',
    highlights: [
      {
        heading: '6-tool Drawing Studio',
        detail: 'Draw arrows, shapes, and freehand notes in five crisp studio colors.',
      },
      {
        heading: 'Instant Snap & Bookmark',
        detail: 'Capture stills and drop timestamp markers to speed up trimming later.',
      },
    ],
    screenshotId: 'floating-tools',
    controlMode: 'floating',
  },
  {
    id: 'settings',
    index: '03',
    label: 'Studio Settings',
    title: 'Tune encoding and facecam geometry to your workflow',
    description:
      'Adjust resolution, framerate, camera lens, and floating facecam shape so every tutorial and gameplay video matches your style.',
    highlights: [
      {
        heading: 'Live facecam framing',
        detail: 'Switch between Front or Back lens, Circle, Rounded, or Portrait crops, and three sizes.',
      },
      {
        heading: 'Flexible encoding',
        detail: 'Choose 720p HD for compact sharing, 1080p FHD for clarity, or Native screen resolution.',
      },
    ],
    screenshotId: 'studio-settings',
    controlMode: 'settings',
  },
  {
    id: 'library',
    index: '04',
    label: 'Private Library',
    title: 'Trim, review bookmarks, and share directly from your phone',
    description:
      'Every capture lands neatly inside your local vault with clip durations, file sizes, fast imports, and an on-device MP4 trimmer.',
    highlights: [
      {
        heading: 'Built-in MP4 trimmer',
        detail: 'Cut dead air at the start or end without leaving Kaptora or uploading files.',
      },
      {
        heading: 'Instant bookmark jumps',
        detail: 'Review flagged moments in a single tap before sharing to your favorite app.',
      },
    ],
    screenshotId: 'library-clips',
    controlMode: 'library',
  },
];

export const SPEC_STRIP = [
  { label: 'Max Resolution', value: '1080p · Native', note: 'Crisp FHD or device match' },
  { label: 'Frame Rate', value: '30 / 60 fps', note: 'Smooth gameplay & UI' },
  { label: 'Drawing Suite', value: '6 Pro Tools', note: 'Live shapes & 5 colors' },
  { label: 'Privacy Model', value: '100% On-Device', note: 'Zero cloud uploads' },
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'cloud-uploads',
    question: 'Does Kaptora upload my recordings to the cloud?',
    answer:
      'No. All recordings, screenshots, thumbnails, and bookmarks stay exclusively on your Android device. Kaptora does not require an account and never uploads your media to external servers.',
  },
  {
    id: 'permissions',
    question: 'Why does Kaptora ask for Overlay and Camera permissions?',
    answer:
      'Overlay ("Display over other apps") permission is only used when you enable the draggable Floating Controls bubble so you can pause, draw, or stop from inside another app. Camera permission is only requested when you turn on the Floating Facecam bubble.',
  },
  {
    id: 'audio-recording',
    question: 'Can I record internal device audio and my microphone together?',
    answer:
      'Yes. You can switch between No Audio, Mic Only, or Internal + Mic to capture app sounds alongside your live voice commentary, subject to your Android version and the recorded app’s audio-capture policy.',
  },
  {
    id: 'trimming',
    question: 'Can I trim clips without installing a separate video editor?',
    answer:
      'Yes. Kaptora includes an on-device MP4 trimmer inside your Library. You can also drop bookmarks while recording to jump straight to key moments before trimming and sharing.',
  },
  {
    id: 'limits-watermarks',
    question: 'Are there recording time limits or watermarks?',
    answer:
      'Recordings have no artificial time limit—only your available device storage applies. Every clip you save stays clean and yours to share.',
  },
  {
    id: 'facecam-customization',
    question: 'How customizable is the Floating Camera (Facecam)?',
    answer:
      'You can pick your default lens (Front or Back), choose between Circle, Rounded, or Portrait shapes, set Small, Medium, or Large dimensions, and drag the live preview anywhere on screen.',
  },
  {
    id: 'cache-storage',
    question: 'How can I free up temporary space inside Kaptora?',
    answer:
      'Open Studio Settings and tap "Clear Thumbnail Cache" to remove temporary preview images without deleting any of your saved video recordings or screenshots.',
  },
];

export const DRAWING_SWATCHES = [
  { name: 'Purple', hex: '#7029E8' },
  { name: 'Blue', hex: '#2563EB' },
  { name: 'Cyan', hex: '#08C8F0' },
  { name: 'Record Red', hex: '#F43F5E' },
  { name: 'Navy', hex: '#172554' },
] as const;
