export type CategoryId = 'all'|'car-shows'|'drift'|'track-days'|'convoys'|'night-rides'|'off-road'|'meets';
export interface EventCategory { id: CategoryId; name: string; icon: string; }
export interface Event {
  id: string;
  title: string;
  date: string;
  time?: string;
  location: string;
  tags: string[];
  categories: CategoryId[];
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  imageSrcset?: string;
  imageFit?: 'cover' | 'contain';
  description: string;
  ticketPrice?: string;
  bookingUrl?: string;
}
export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  description: string;
}
export interface CommunityStatistic { icon:string; value?:string; label:string; detail?:string; }
