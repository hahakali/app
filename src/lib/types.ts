export interface Video {
  id: string;
  title: string;
  description: string;
  videoSrc: string;
  posterId: string;
  type: 'free' | 'paid';
}
