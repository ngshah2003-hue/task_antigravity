interface Attachment {
  image: string;
  thumbnail: string;
  index: string;
  duration: number;
  pages: number;
  _id: string;
}

export type ResourceFetchParams = {
  pageNo: number;
  limit: number;
  sortKey: string;
  sortOrder: number;
  needCount: boolean;
  searchTerm: string;
};

export const MediaType = {
  Image: 1,
  Video: 2,
  Pdf: 3,
  Audio: 4,
} as const;

export type MediaType = (typeof MediaType)[keyof typeof MediaType];

export const MediaTypeLabels: Record<MediaType, string> = {
  [MediaType.Image]: 'Image',
  [MediaType.Video]: 'Video',
  [MediaType.Pdf]: 'PDF Document',
  [MediaType.Audio]: 'Audio',
};

export interface ResourceRecord {
  _id: string;
  title: string;
  summary: string;
  category: string;
  mimeType: number;
  attachments: Attachment[];
  active: boolean;
  _createdAt: string;
  _updatedAt: string;
}
