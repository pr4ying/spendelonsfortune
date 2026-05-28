import { Item } from './types';

export const ELON_TOTAL_WEALTH = 700000000000; // $700 Billion

export const ITEMS: Item[] = [
  { id: 'kopi', name: 'Kopi O at Hawker Centre', cost: 1, category: 'basic', iconName: 'Coffee' },
  { id: 'mrt', name: 'MRT Ride (Distance Fare)', cost: 2, category: 'basic', iconName: 'TrainFront' },
  { id: 'caipng', name: 'Cai Png (2 Veg 1 Meat)', cost: 4, category: 'basic', iconName: 'Utensils' },
  { id: 'bbt', name: 'Bubble Tea', cost: 5, category: 'basic', iconName: 'CupSoda' },
  { id: 'mcspicy', name: 'McSpicy Meal', cost: 8, category: 'basic', iconName: 'Flame' },
  { id: 'grab', name: 'Grab Ride (Surge)', cost: 25, category: 'basic', iconName: 'CarFront' },
  { id: 'haidilao', name: 'Haidilao Meal', cost: 100, category: 'basic', iconName: 'UtensilsCrossed' },
  { id: 'netflix', name: 'Netflix Premium (1y)', cost: 260, category: 'basic', iconName: 'Tv' },
  { id: 'iphone', name: 'Latest iPhone Pro', cost: 1500, category: 'basic', iconName: 'Smartphone' },
  { id: 'rolex', name: 'Rolex Submariner', cost: 15000, category: 'basic', iconName: 'Watch' },
  { id: 'tuition', name: 'NUS Tuition (4 Years)', cost: 30000, category: 'basic', iconName: 'GraduationCap' },
  { id: 'coe', name: 'Car COE (Category B)', cost: 100000, category: 'basic', iconName: 'FileText' },
  { id: 'bto', name: '4-Room HDB BTO Flat', cost: 450000, category: 'basic', iconName: 'Building2' },
  { id: 'condo', name: 'Private Condo (CCR)', cost: 2000000, category: 'luxury', iconName: 'Building' },
  { id: 'gcb', name: 'Good Class Bungalow (GCB)', cost: 30000000, category: 'luxury', iconName: 'Castle' },
  { id: 'superyacht', name: 'Superyacht at Sentosa', cost: 150000000, category: 'luxury', iconName: 'Ship' },
  { id: 'jewel', name: 'Build Jewel Changi', cost: 1300000000, category: 'mega', iconName: 'Droplet', trivia: 'Jewel Changi Airport cost approximately $1.7 billion SGD (about $1.3B USD) to build.' },
  { id: 'sia', name: 'Buy Singapore Airlines', cost: 11000000000, category: 'mega', iconName: 'PlaneTakeoff', trivia: 'Singapore Airlines is consistently ranked as one of the best airlines globally, with a market capitalization around $15B SGD.' },
  { id: 'mrt-line', name: 'Thomson-East Coast MRT Line', cost: 18000000000, category: 'mega', iconName: 'Train', trivia: 'The TEL is one of the most complex MRT lines in Singapore, costing over $25 billion SGD in total.' },
  { id: 'singtel', name: 'Buy Singtel', cost: 30000000000, category: 'mega', iconName: 'RadioTower', trivia: 'Singtel is the largest mobile network operator in Singapore with a market cap of over SGD 40 billion.' },
  { id: 'hunger', name: 'End World Hunger (1y)', cost: 40000000000, category: 'mega', iconName: 'Wheat', trivia: 'The UN once estimated that $40 billion per year could potentially end world hunger by 2030.' },
  { id: 'social', name: 'Global Social Network', cost: 44000000000, category: 'mega', iconName: 'Bird', trivia: 'Elon Musk famously purchased Twitter (now X) for $44 billion in 2022.' },
  { id: 'sg-gdp', name: 'Singapore GDP (1 Year)', cost: 500000000000, category: 'mega', iconName: 'Landmark', trivia: 'Singapore\'s nominal GDP in 2023 was roughly $500 billion USD.' },
];
