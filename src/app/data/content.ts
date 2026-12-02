import { Event, EventCategory, GalleryItem, CommunityStatistic } from '../models/content';

export interface SocialLink {
  name: string;
  icon: string;
  url: string;
}

export const CATEGORIES: EventCategory[] = [
  { id: 'all', name: 'All Events', icon: 'calendar3' },
  { id: 'car-shows', name: 'Car Shows', icon: 'car-front-fill' },
  { id: 'drift', name: 'Drift', icon: 'sign-turn-slight-right-fill' },
  { id: 'track-days', name: 'Track Days', icon: 'flag-fill' },
  { id: 'convoys', name: 'Convoys', icon: 'people-fill' },
  { id: 'night-rides', name: 'Night Rides', icon: 'moon-stars-fill' },
  { id: 'off-road', name: 'Off-Road', icon: 'triangle-fill' },
  { id: 'meets', name: 'Meets', icon: 'people-fill' }
];

export const EVENTS: Event[] = [
  {
    id: 'buc-event',
    title: 'BUC Event',
    date: '2026-12-17',
    time: '12:00 PM–8:00 PM, Cairo local time',
    location: 'BUC',
    tags: [],
    categories: [],
    image: 'assets/images/events/buc-event.webp',
    imageWidth: 512,
    imageHeight: 512,
    imageSrcset: '256w, 512w',
    imageFit: 'contain',
    description: '',
    ticketPrice: '',
    bookingUrl: ''
  }
];

export const GALLERY: GalleryItem[] = [];

export const STATISTICS: CommunityStatistic[] = [];

export const SOCIAL_LINKS: SocialLink[] = [];

export const STORY_VIDEO_URL = '';
