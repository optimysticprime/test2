import { Listing } from '../types';

export const mockListings: Listing[] = [
  // Skoolies listings
  {
    id: 'listing-1',
    title: 'Sunny Desert Oasis - Full Size Dog Nose',
    description: 'Beautiful 40ft International school bus conversion with solar power, full kitchen, and stunning desert views. Perfect for digital nomads seeking adventure.',
    about: 'Our journey began three years ago when we decided to leave the corporate world behind and embrace a life of freedom on the road. This 1995 International school bus has been our home, office, and sanctuary as we\'ve traveled across 47 states.\n\nThe conversion took us 18 months of weekends and evenings, learning everything from electrical work to plumbing. We\'ve installed a 800W solar system, composting toilet, full kitchen with propane stove and oven, and a cozy sleeping loft that feels like a treehouse.\n\nWhat makes this bus special is not just the craftsmanship, but the memories we\'ve created. From watching sunrises over the Grand Canyon to weathering storms in the Montana wilderness, this has been our constant companion through life\'s greatest adventures.',
    location: {
      country: 'United States',
      state: 'Arizona',
      showOnMap: true,
      coordinates: { lat: 34.0522, lng: -111.0937 }
    },
    images: [
      'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1544620347/pexels-photo-1544620347.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1558618666/pexels-photo-1558618666.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    categories: ['nomads', 'bus-life', 'skoolies', 'full-size-dog-nose'],
    hashtags: ['solar', 'offgrid', 'desert', 'adventure', 'sustainable', 'international', '1995'],
    socialLinks: [
      { platform: 'instagram', url: 'https://instagram.com/desertbusnomads', isAffiliate: false },
      { platform: 'youtube', url: 'https://youtube.com/desertbusnomads', isAffiliate: false }
    ],
    email: 'hello@desertbusnomads.com',
    vehicle: {
      make: 'International',
      model: 'All American',
      year: '1995'
    },
    ownership: {
      type: 'personal',
      originalListingAgent: {
        id: 'user-1',
        name: 'Sarah & Mike',
        email: 'sarahandmike@example.com',
        createdAt: '2024-01-15T10:00:00Z'
      },
      affiliateCredit: {
        bonusTokensEarned: 0,
        totalReferrals: 0,
        lifetimeValue: 0
      }
    },
    createdBy: {
      id: 'user-1',
      name: 'Sarah & Mike',
      email: 'sarahandmike@example.com',
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100',
      verified: true,
      bio: 'Full-time nomads sharing our bus life journey',
      createdAt: '2024-01-15T10:00:00Z'
    },
    createdAt: '2024-01-15T10:00:00Z',
    verified: true
  },
  {
    id: 'listing-2',
    title: 'Blue Bird Vintage Beauty - Short Bus',
    description: 'Restored 1985 Blue Bird short bus with vintage charm and modern amenities. Perfect for weekend adventures and festival life.',
    about: 'This 1985 Blue Bird short bus caught our eye at an auction three years ago. What started as a rusty old school bus has been transformed into a rolling work of art that turns heads wherever we go.\n\nWe kept the vintage aesthetic while adding modern conveniences - LED lighting, USB charging stations, and a compact kitchen. The interior features reclaimed wood paneling, vintage fabrics, and handcrafted storage solutions.\n\nThis bus has taken us to music festivals across the country, from Burning Man to Bonnaroo. It\'s not just transportation - it\'s a conversation starter and a home away from home.',
    location: {
      country: 'United States',
      state: 'California',
      showOnMap: true,
      coordinates: { lat: 36.7783, lng: -119.4179 }
    },
    images: [
      'https://images.pexels.com/photos/1319515/pexels-photo-1319515.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2662816/pexels-photo-2662816.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    categories: ['nomads', 'bus-life', 'skoolies', 'short-bus', 'vintage'],
    hashtags: ['vintage', 'festival', 'bluebird', '1985', 'restored', 'weekend'],
    socialLinks: [
      { platform: 'instagram', url: 'https://instagram.com/vintagebusfest', isAffiliate: false }
    ],
    email: 'contact@vintagebusfest.com',
    vehicle: {
      make: 'Blue Bird',
      model: 'TC/2000',
      year: '1985'
    },
    ownership: {
      type: 'personal',
      originalListingAgent: {
        id: 'user-4',
        name: 'Jake & Luna',
        email: 'jakeandluna@example.com',
        createdAt: '2024-01-12T16:20:00Z'
      },
      affiliateCredit: {
        bonusTokensEarned: 0,
        totalReferrals: 0,
        lifetimeValue: 0
      }
    },
    createdBy: {
      id: 'user-4',
      name: 'Jake & Luna',
      email: 'jakeandluna@example.com',
      avatar: 'https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=100',
      verified: true,
      bio: 'Festival nomads and vintage bus enthusiasts',
      createdAt: '2024-01-12T16:20:00Z'
    },
    createdAt: '2024-01-12T16:20:00Z',
    verified: true
  },
  // Van Life listings
  {
    id: 'listing-3',
    title: 'Mercedes Sprinter Adventure Van',
    description: 'High-top Sprinter van with 4x4 capability, perfect for off-road adventures and extended wilderness camping.',
    about: 'After years of dreaming about van life, we finally took the plunge and bought this 2019 Mercedes Sprinter 4x4. The high roof allows us to stand up inside, and the 4-wheel drive capability means we can access remote camping spots that other vans can\'t reach.\n\nOur build focuses on functionality and durability. We have a fixed bed, compact kitchen with induction cooktop, 400W solar system, and plenty of storage for outdoor gear. The garage area holds our mountain bikes, climbing gear, and kayaks.\n\nWe\'ve taken this van from the beaches of Baja to the mountains of Alaska. It\'s our basecamp for outdoor adventures and our cozy home when the weather turns rough.',
    location: {
      country: 'United States',
      state: 'Colorado',
      showOnMap: true,
      coordinates: { lat: 39.7392, lng: -104.9903 }
    },
    images: [
      'https://images.pexels.com/photos/906982/pexels-photo-906982.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    categories: ['nomads', 'van-life', 'full-size-van'],
    hashtags: ['sprinter', 'mercedes', '4x4', 'offroad', 'adventure', '2019'],
    socialLinks: [
      { platform: 'youtube', url: 'https://youtube.com/sprinterad', isAffiliate: false },
      { platform: 'website', url: 'https://sprinterad.com', isAffiliate: false }
    ],
    email: 'hello@sprinterad.com',
    vehicle: {
      make: 'Mercedes',
      model: 'Sprinter 4x4',
      year: '2019'
    },
    ownership: {
      type: 'personal',
      originalListingAgent: {
        id: 'user-5',
        name: 'Alex & Jordan',
        email: 'alexandjordan@example.com',
        createdAt: '2024-01-10T11:45:00Z'
      },
      affiliateCredit: {
        bonusTokensEarned: 0,
        totalReferrals: 0,
        lifetimeValue: 0
      }
    },
    createdBy: {
      id: 'user-5',
      name: 'Alex & Jordan',
      email: 'alexandjordan@example.com',
      avatar: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=100',
      verified: true,
      bio: 'Adventure seekers living full-time in our Sprinter',
      createdAt: '2024-01-10T11:45:00Z'
    },
    createdAt: '2024-01-10T11:45:00Z',
    verified: true
  },
  {
    id: 'listing-4',
    title: 'Classic VW Westfalia - Vintage Van Life',
    description: 'Restored 1978 Volkswagen Westfalia with original pop-top and classic charm. Slow travel at its finest.',
    about: 'This 1978 VW Westfalia has been in our family for over 20 years. My parents bought it for weekend camping trips, and now it\'s our full-time home as we travel the country at a leisurely 55mph.\n\nWe\'ve done a complete mechanical restoration while keeping all the original Westfalia features - the pop-top, the tiny sink, the fold-out bed, and that distinctive VW charm. The engine has been rebuilt, and we\'ve added a few modern touches like LED lights and a small solar panel.\n\nVan life in a Westfalia is different from the modern Sprinter builds. It\'s about embracing simplicity, taking your time, and connecting with the incredible community of VW enthusiasts you meet along the way.',
    location: {
      country: 'United States',
      state: 'Oregon',
      showOnMap: true,
      coordinates: { lat: 44.9778, lng: -123.0351 }
    },
    images: [
      'https://images.pexels.com/photos/1118448/pexels-photo-1118448.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    categories: ['nomads', 'van-life', 'vw', 'vintage'],
    hashtags: ['volkswagen', 'westfalia', '1978', 'vintage', 'restored', 'poptop'],
    socialLinks: [
      { platform: 'instagram', url: 'https://instagram.com/vwwestylife', isAffiliate: false }
    ],
    email: 'contact@vwwestylife.com',
    vehicle: {
      make: 'Volkswagen',
      model: 'Westfalia',
      year: '1978'
    },
    ownership: {
      type: 'personal',
      originalListingAgent: {
        id: 'user-6',
        name: 'Emma & Chris',
        email: 'emmaandchris@example.com',
        createdAt: '2024-01-08T14:30:00Z'
      },
      affiliateCredit: {
        bonusTokensEarned: 0,
        totalReferrals: 0,
        lifetimeValue: 0
      }
    },
    createdBy: {
      id: 'user-6',
      name: 'Emma & Chris',
      email: 'emmaandchris@example.com',
      avatar: 'https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=100',
      verified: true,
      bio: 'VW enthusiasts and slow travel advocates',
      createdAt: '2024-01-08T14:30:00Z'
    },
    createdAt: '2024-01-08T14:30:00Z',
    verified: true
  },
  // Tiny Home Life listings
  {
    id: 'listing-5',
    title: 'Modern Tiny House on Wheels',
    description: 'Custom-built 24ft tiny house on wheels with smart storage solutions and off-grid capabilities.',
    about: 'After living in a 2,000 sq ft house for years, we decided to downsize dramatically and build our dream tiny house. This 24-foot home on wheels has everything we need and nothing we don\'t.\n\nThe design maximizes every square inch with custom storage solutions, a murphy bed, and a kitchen that would make any chef jealous. We have a full bathroom with composting toilet, 600W solar system, and rainwater collection.\n\nLiving tiny has given us financial freedom and the ability to relocate whenever we want a change of scenery. We\'ve parked in friends\' backyards, RV parks, and even on our own piece of land.',
    location: {
      country: 'United States',
      state: 'Texas',
      showOnMap: true,
      coordinates: { lat: 31.9686, lng: -99.9018 }
    },
    images: [
      'https://images.pexels.com/photos/513584/pexels-photo-513584.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/502005/pexels-photo-502005.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    categories: ['nomads', 'tiny-home-life', 'on-wheels'],
    hashtags: ['tinyhouse', 'onwheels', 'offgrid', 'minimalism', 'custom', 'solar'],
    socialLinks: [
      { platform: 'youtube', url: 'https://youtube.com/tinyhouseonwheels', isAffiliate: false },
      { platform: 'instagram', url: 'https://instagram.com/tinyhouseonwheels', isAffiliate: false }
    ],
    email: 'hello@tinyhouseonwheels.com',
    ownership: {
      type: 'personal',
      originalListingAgent: {
        id: 'user-7',
        name: 'Maya & David',
        email: 'mayanddavid@example.com',
        createdAt: '2024-01-05T09:15:00Z'
      },
      affiliateCredit: {
        bonusTokensEarned: 0,
        totalReferrals: 0,
        lifetimeValue: 0
      }
    },
    createdBy: {
      id: 'user-7',
      name: 'Maya & David',
      email: 'mayanddavid@example.com',
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100',
      verified: true,
      bio: 'Tiny house builders and minimalist living advocates',
      createdAt: '2024-01-05T09:15:00Z'
    },
    createdAt: '2024-01-05T09:15:00Z',
    verified: true
  },
  {
    id: 'listing-6',
    title: 'Off-Grid Mountain Cabin',
    description: 'Hand-built 400 sq ft cabin in the mountains with solar power, wood stove, and incredible views.',
    about: 'We built this cabin with our own hands over the course of two summers. Located on 5 acres of forested mountain land, it\'s our retreat from the busy world and our experiment in simple living.\n\nThe cabin is built with local timber and features a wood-burning stove for heat, solar panels for electricity, and a gravity-fed water system from a natural spring. The loft bedroom has windows on three sides for incredible mountain views.\n\nWe use this as our weekend retreat and rent it out to others who want to experience off-grid living. It\'s the perfect place to disconnect from technology and reconnect with nature.',
    location: {
      country: 'United States',
      state: 'Montana',
      showOnMap: true,
      coordinates: { lat: 47.0527, lng: -109.6333 }
    },
    images: [
      'https://images.pexels.com/photos/1449824/pexels-photo-1449824.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/500382/pexels-photo-500382.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    categories: ['homesteaders', 'tiny-home-life', 'cabin'],
    hashtags: ['cabin', 'offgrid', 'mountains', 'handbuilt', 'retreat', 'solar'],
    socialLinks: [
      { platform: 'website', url: 'https://mountaincabinretreat.com', isAffiliate: false }
    ],
    email: 'info@mountaincabinretreat.com',
    ownership: {
      type: 'personal',
      originalListingAgent: {
        id: 'user-8',
        name: 'Sam & Riley',
        email: 'samandriley@example.com',
        createdAt: '2024-01-03T13:20:00Z'
      },
      affiliateCredit: {
        bonusTokensEarned: 0,
        totalReferrals: 0,
        lifetimeValue: 0
      }
    },
    createdBy: {
      id: 'user-8',
      name: 'Sam & Riley',
      email: 'samandriley@example.com',
      avatar: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=100',
      verified: true,
      bio: 'Mountain cabin builders and off-grid enthusiasts',
      createdAt: '2024-01-03T13:20:00Z'
    },
    createdAt: '2024-01-03T13:20:00Z',
    verified: true
  },
  {
    id: 'listing-7',
    title: 'Shipping Container Home',
    description: 'Converted 40ft shipping container with modern design and sustainable features.',
    about: 'What started as a single 40-foot shipping container has become our modern, sustainable home. We were drawn to container architecture for its durability, affordability, and environmental benefits.\n\nThe conversion includes floor-to-ceiling windows, bamboo flooring, and a green roof system. We\'ve added a 1kW solar array, rainwater harvesting, and a greywater recycling system. The interior feels spacious despite the compact footprint.\n\nContainer living has taught us that home isn\'t about square footage - it\'s about thoughtful design and living intentionally. We\'ve proven that sustainable living can be both comfortable and stylish.',
    location: {
      country: 'United States',
      state: 'California',
      showOnMap: true,
      coordinates: { lat: 36.7783, lng: -119.4179 }
    },
    images: [
      'https://images.pexels.com/photos/1571055/pexels-photo-1571055.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/441974/pexels-photo-441974.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    categories: ['tiny-home-life', 'shipping-container'],
    hashtags: ['container', 'shipping', 'sustainable', 'modern', 'solar', 'recycled'],
    socialLinks: [
      { platform: 'instagram', url: 'https://instagram.com/containerhome', isAffiliate: false },
      { platform: 'website', url: 'https://containerhome.com', isAffiliate: false }
    ],
    email: 'hello@containerhome.com',
    ownership: {
      type: 'personal',
      originalListingAgent: {
        id: 'user-9',
        name: 'Taylor & Morgan',
        email: 'taylorandmorgan@example.com',
        createdAt: '2024-01-01T10:00:00Z'
      },
      affiliateCredit: {
        bonusTokensEarned: 0,
        totalReferrals: 0,
        lifetimeValue: 0
      }
    },
    createdBy: {
      id: 'user-9',
      name: 'Taylor & Morgan',
      email: 'taylorandmorgan@example.com',
      avatar: 'https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=100',
      verified: true,
      bio: 'Container home pioneers and sustainable living advocates',
      createdAt: '2024-01-01T10:00:00Z'
    },
    createdAt: '2024-01-01T10:00:00Z',
    verified: true
  }
];
