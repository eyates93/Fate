export type Profile = {
  id: string;
  name: string;
  age: number;
  bio: string;
  interests: string[];
  lookingFor: string;
  distanceLabel: string;
  photoHue: number;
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
  partnerCode: string;
};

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
      'When two Fate matches meet here, one drink is on the house. Scan together to claim.',
    address: 'Hayes Valley',
    lat: 37.7763,
    lng: -122.4241,
    partnerCode: 'FATE-LANTERN',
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
    partnerCode: 'FATE-HARBOR',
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
    partnerCode: 'FATE-NORTH',
  },
];

/** User’s demo location (near Hayes Valley) */
export const USER_LOCATION = {
  lat: 37.7749,
  lng: -122.4194,
};
