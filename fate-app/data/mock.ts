export type Profile = {
  id: string;
  name: string;
  age: number;
  bio: string;
  interests: string[];
  lookingFor: string;
  distanceLabel: string;
  photoHue: number;
  photos: string[];
  /** Approximate SF coords for map demo */
  lat: number;
  lng: number;
  locationSharing: boolean;
};

export type Venue = {
  id: string;
  name: string;
  category: string;
  offer: string;
  offerDetail: string;
  address: string;
  lat: number;
  lng: number;
  photos: string[];
};

/** Demo “your” photos on the You tab */
export const MY_PHOTOS = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80',
  'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=900&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&q=80',
  'https://images.unsplash.com/photo-1463453091185-61582044d556?w=900&q=80',
];

/** Demo profiles clustered around SF neighborhoods */
export const PROFILES: Profile[] = [
  {
    id: 'p1',
    name: 'Maya',
    age: 28,
    bio: 'Weekend markets, late jazz, and the kind of conversation that runs past closing.',
    interests: ['Jazz', 'Farmers markets', 'Film photography', 'Hiking'],
    lookingFor: 'Someone curious — not a checklist.',
    distanceLabel: '1.2 mi',
    photoHue: 28,
    photos: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=900&q=80',
    ],
    lat: 37.7699,
    lng: -122.4269,
    locationSharing: true,
  },
  {
    id: 'p2',
    name: 'Jordan',
    age: 31,
    bio: 'Climbing walls by day, natural wine by night. Looking for a co-adventurer.',
    interests: ['Climbing', 'Natural wine', 'Cooking', 'Dogs'],
    lookingFor: 'Real chemistry in the wild.',
    distanceLabel: '0.8 mi',
    photoHue: 195,
    photos: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900&q=80',
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=900&q=80',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&q=80',
    ],
    lat: 37.7715,
    lng: -122.4138,
    locationSharing: true,
  },
  {
    id: 'p3',
    name: 'Sofia',
    age: 26,
    bio: 'Bookstore aisles are my love language. Also espresso and terrible puns.',
    interests: ['Books', 'Espresso', 'Poetry', 'Museums'],
    lookingFor: 'Depth over small talk.',
    distanceLabel: '2.1 mi',
    photoHue: 340,
    photos: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&q=80',
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=900&q=80',
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=900&q=80',
    ],
    lat: 37.7599,
    lng: -122.4148,
    locationSharing: true,
  },
  {
    id: 'p4',
    name: 'Alex',
    age: 29,
    bio: 'I plan trips around food. Currently obsessed with dumplings and dawn runs.',
    interests: ['Food tours', 'Running', 'Travel', 'Board games'],
    lookingFor: 'Someone who shows up.',
    distanceLabel: '1.5 mi',
    photoHue: 145,
    photos: [
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=900&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80',
      'https://images.unsplash.com/photo-1463453091185-61582044d556?w=900&q=80',
    ],
    lat: 37.7765,
    lng: -122.4242,
    locationSharing: false,
  },
  {
    id: 'p5',
    name: 'Riley',
    age: 27,
    bio: 'Gallery openings, thrift finds, and playlists that somehow always fit the night.',
    interests: ['Art', 'Thrifting', 'Music', 'Cycling'],
    lookingFor: 'A spark that feels accidental.',
    distanceLabel: '0.6 mi',
    photoHue: 48,
    photos: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&q=80',
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=900&q=80',
      'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb675?w=900&q=80',
    ],
    lat: 37.7672,
    lng: -122.4298,
    locationSharing: true,
  },
  {
    id: 'p6',
    name: 'Sam',
    age: 33,
    bio: 'Architect by trade. Amateur baker. Professional walker-of-cities.',
    interests: ['Architecture', 'Baking', 'Walking', 'Design'],
    lookingFor: 'Connection without the performance.',
    distanceLabel: '3.0 mi',
    photoHue: 210,
    photos: [
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&q=80',
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=900&q=80',
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=900&q=80',
    ],
    lat: 37.7849,
    lng: -122.4094,
    locationSharing: true,
  },
];

export const VENUES: Venue[] = [
  {
    id: 'v1',
    name: 'The Lantern Room',
    category: 'Cocktail bar',
    offer: 'One complimentary drink',
    offerDetail:
      'When two Fate matches meet here, one drink is on the house. Check in together to claim.',
    address: 'Hayes Valley',
    lat: 37.7763,
    lng: -122.4241,
    photos: [
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=900&q=80',
      'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=900&q=80',
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=900&q=80',
    ],
  },
  {
    id: 'v2',
    name: 'Harbor & Hearth',
    category: 'Café',
    offer: 'Buy one, second 50% off',
    offerDetail: 'Coffee or pastry — for Fate pairs who found each other nearby.',
    address: 'Mission',
    lat: 37.7599,
    lng: -122.4148,
    photos: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80',
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=900&q=80',
      'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900&q=80',
    ],
  },
  {
    id: 'v3',
    name: 'Northstar Lounge',
    category: 'Wine bar',
    offer: 'Welcome pour for two',
    offerDetail: 'A tasting pour each when you check in as a Fate pair.',
    address: 'North Beach',
    lat: 37.8001,
    lng: -122.4095,
    photos: [
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=900&q=80',
      'https://images.unsplash.com/photo-1528823872057-9c018a7a5e2d?w=900&q=80',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80',
    ],
  },
];

/** User’s demo location (near Hayes Valley) */
export const USER_LOCATION = {
  lat: 37.7749,
  lng: -122.4194,
};
