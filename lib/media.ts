export const SITE_VIDEOS = {
  vid01: "/assets/videos/vid-01.mp4",
  vid02: "/assets/videos/vid-02.mp4",
  vid03: "/assets/videos/vid-03.mp4",
} as const;

export type SiteVideoKey = keyof typeof SITE_VIDEOS;

export const SITE_VIDEO_LIST = [
  SITE_VIDEOS.vid01,
  SITE_VIDEOS.vid02,
  SITE_VIDEOS.vid03,
] as const;

export const getVideoByIndex = (index: number): string =>
  SITE_VIDEO_LIST[index % SITE_VIDEO_LIST.length];
