export type VideoType = "main" | "secondary" | "challenge";

export interface Video {
  id: string;
  type: VideoType;
  uri: string;
}

export interface User {
  id: string;
  videos: Video[];
}