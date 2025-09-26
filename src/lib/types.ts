import type { ObjectId } from 'mongodb';

export interface Video {
  id: string;
  title: string;
  description: string;
  videoSrc: string;
  posterId: string;
  type: 'free' | 'paid';
}

export interface VideoDocument {
  _id: ObjectId;
  title: string;
  description: string;
  videoSrc: string;
  posterId: string;
  type: 'free' | 'paid';
  createdAt: Date;
}
