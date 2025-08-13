import { Listing } from '../types';

export const categories = [
  'All',
  'Beach House',
  'Mountain Cabin',
  'City Apartment',
  'Desert Retreat',
  'Forest Lodge',
  'Island Villa',
  'Historic Home'
];

export const allTags = [
  'Ocean View',
  'Mountain View',
  'WiFi',
  'Kitchen',
  'Pool',
  'Hot Tub',
  'Fireplace',
  'Pet Friendly',
  'Family Friendly',
  'Romantic',
  'Adventure',
  'Wellness',
  'Cultural',
  'Photography',
  'Hiking',
  'Surfing',
  'Yoga',
  'Meditation',
  'Local Cuisine',
  'Art & Culture'
];

export const mockListings: Listing[] = [
  {
    id: '1',
    title: 'Cliffside Sanctuary in Big Sur',
    description: 'Perched on dramatic cliffs overlooking the Pacific, this architectural marvel offers unparalleled ocean views and complete serenity. Wake to the sound of waves and endless horizons.',
    imageUrl: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 450,
    currency: 'USD',
    location: 'Big Sur, California',
    rating: 4.9,
    reviews: 127,
    category: 'Beach House',
    tags: ['Ocean View', 'Romantic', 'Photography', 'Hiking', 'Wellness'],
    host: {
      name: 'Elena Rodriguez',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100
