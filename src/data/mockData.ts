import { Listing } from '../types';

export const mockListings: Listing[] = [
  {
    id: 'listing-1',
    title: 'Sunny Desert Oasis - Converted School Bus',
    description: 'Beautiful 40ft school bus conversion with solar power, full kitchen, and stunning desert views. Perfect for digital nomads seeking adventure.',
    about: 'Welcome to our home on wheels! This 40-foot Blue Bird school bus has been lovingly converted into a comfortable living space that can accommodate up to 4 people. We spent two years planning and building this dream, incorporating sustainable living practices and off-grid capabilities.\n\nThe bus features a full kitchen with propane stove, oven, and refrigerator, a comfortable living area with convertible seating, a private bedroom with a queen-size bed, and a full bathroom with composting toilet and shower. Our 800W solar system with lithium batteries keeps us powered up even in remote locations.\n\nWe love sharing our story and helping others learn about bus life. Whether you\'re curious about the conversion process, want to experience nomadic living, or just need a unique place to stay, we\'d love to host you!',
    images: [
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800'
    ],
    location: {
      country: 'United States',
      state: 'Arizona',
      showOnMap: true
    },
    categories: ['nomads', 'bus-life', 'skoolies'],
    hashtags: ['solar', 'offgrid', 'desert', 'adventure', 'sustainable'],
    socialLinks: [
      { platform: 'instagram', url: 'https://instagram.com/buslife_adventures', isAffiliate: false },
      { platform: 'youtube', url: 'https://youtube.com/buslifejourney', isAffiliate: false },
      { platform: 'amazon', url: 'https://amazon.com/shop/buslife', isAffiliate: true }
    ],
    email: 'hello@buslifeadventures.com',
    createdBy: {
      id: 'user-1',
      name: 'Sarah & Mike',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      verified: true,
      bio: 'Full-time nomads since 2019, sharing our journey and helping others start theirs.'
    },
    verified: true,
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'listing-2',
    title: 'Mountain Homestead - Off-Grid Paradise',
    description: 'Sustainable homestead in the Rocky Mountains with permaculture gardens, renewable energy, and workshops on self-sufficient living.',
    about: 'Our 40-acre homestead sits at 8,000 feet elevation in the Colorado Rockies, where we\'ve been developing sustainable living systems for over a decade. We practice permaculture, raise heritage breed animals, and live completely off-grid using solar, wind, and micro-hydro power.\n\nWe offer workshops on homesteading skills, from food preservation to natural building techniques. Our property includes multiple guest cabins, a large workshop space, extensive gardens, and hiking trails. We believe in sharing knowledge and building community around sustainable living practices.\n\nVisitors can participate in daily farm activities, learn traditional skills, or simply enjoy the peace and beauty of mountain living. We welcome everyone from curious beginners to experienced homesteaders looking to connect and share knowledge.',
    images: [
      'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800'
    ],
    location: {
      country: 'United States',
      state: 'Colorado',
      showOnMap: true
    },
    categories: ['homesteaders', 'builders'],
    hashtags: ['permaculture', 'offgrid', 'sustainable', 'mountains', 'workshops'],
    socialLinks: [
      { platform: 'website', url: 'https://mountainhomestead.com', isAffiliate: false },
      { platform: 'facebook', url: 'https://facebook.com/mountainhomestead', isAffiliate: false }
    ],
    email: 'info@mountainhomestead.com',
    createdBy: {
      id: 'user-2',
      name: 'Jennifer & Tom',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
      verified: true,
      bio: 'Homesteading educators passionate about sustainable living and community building.'
    },
    verified: true,
    createdAt: '2024-01-10T14:30:00Z'
  },
  {
    id: 'listing-3',
    title: 'Tiny House Village - Community Living',
    description: 'Intentional community of tiny houses focused on minimalism, sustainability, and shared resources. Perfect for those seeking community.',
    about: 'Our tiny house village is an intentional community of 12 families living in custom-built tiny homes on 10 acres of beautiful land. We share common spaces including a community kitchen, workshop, garden, and gathering areas while maintaining privacy in our individual homes.\n\nEach tiny house is uniquely designed and built by its residents, showcasing different approaches to small space living. We practice resource sharing, group decision-making, and sustainable living practices. Our community garden provides fresh produce, and we have workshops on tiny house building, permaculture, and simple living.\n\nWe welcome visitors who are interested in tiny house living, intentional community, or sustainable practices. We offer tours, workshops, and short-term stays for those considering this lifestyle. Our community values include environmental stewardship, mutual support, and personal growth.',
    images: [
      'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=800',
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800',
      'https://images.unsplash.com/photo-1571055107559-3e67626fa8be?w=800'
    ],
    location: {
      country: 'United States',
      state: 'Oregon',
      showOnMap: true
    },
    categories: ['nomads', 'homesteaders'],
    hashtags: ['tinyhouse', 'community', 'minimalism', 'sustainable', 'intentional'],
    socialLinks: [
      { platform: 'website', url: 'https://tinyhousevillage.org', isAffiliate: false },
      { platform: 'instagram', url: 'https://instagram.com/tinyhousevillage', isAffiliate: false }
    ],
    email: 'welcome@tinyhousevillage.org',
    createdBy: {
      id: 'user-3',
      name: 'Community Council',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150',
      verified: true,
      bio: 'Collective of tiny house enthusiasts building sustainable community.'
    },
    verified: true,
    createdAt: '2024-01-08T09:15:00Z'
  },
  {
    id: 'listing-4',
    title: 'Healing Arts Retreat Center',
    description: 'Holistic healing center offering workshops, retreats, and healing sessions in a beautiful natural setting.',
    about: 'Our healing arts center sits on 25 acres of pristine forest land, providing a peaceful sanctuary for healing and personal growth. We offer a wide range of services including massage therapy, acupuncture, energy healing, yoga, meditation, and various workshop series.\n\nOur facilities include multiple treatment rooms, a large yoga studio, meditation gardens, walking trails, and comfortable accommodation for retreat participants. We host regular workshops on topics like herbalism, sound healing, breathwork, and spiritual development.\n\nOur team consists of experienced practitioners from various healing traditions who are passionate about supporting others on their wellness journey. We believe in the power of nature, community, and ancient wisdom to facilitate healing and transformation.',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      'https://images.unsplash.com/photo-1545389336-cf090694435e?w=800',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800'
    ],
    location: {
      country: 'United States',
      state: 'California',
      showOnMap: true
    },
    categories: ['healers'],
    hashtags: ['healing', 'wellness', 'retreat', 'yoga', 'meditation'],
    socialLinks: [
      { platform: 'website', url: 'https://healingartscenter.com', isAffiliate: false },
      { platform: 'facebook', url: 'https://facebook.com/healingartscenter', isAffiliate: false }
    ],
    email: 'info@healingartscenter.com',
    createdBy: {
      id: 'user-4',
      name: 'Maria Santos',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      verified: true,
      bio: 'Licensed massage therapist and energy healer with 15 years of experience.'
    },
    verified: true,
    createdAt: '2024-01-05T16:45:00Z'
  },
  {
    id: 'listing-5',
    title: 'Crypto Mining Farm & Education Center',
    description: 'Sustainable cryptocurrency mining operation powered by renewable energy, offering tours and educational workshops.',
    about: 'Our cryptocurrency mining facility operates entirely on renewable energy, combining solar, wind, and hydroelectric power to run our mining operations sustainably. We believe in the future of decentralized finance while being responsible stewards of the environment.\n\nWe offer educational tours and workshops covering blockchain technology, cryptocurrency basics, sustainable mining practices, and the future of digital finance. Our facility includes a visitor center, demonstration mining rigs, and classroom space for workshops.\n\nOur team includes blockchain developers, financial advisors, and renewable energy experts who are passionate about sharing knowledge and building the crypto community. We welcome everyone from complete beginners to experienced crypto enthusiasts.',
    images: [
      'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800',
      'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800',
      'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800'
    ],
    location: {
      country: 'United States',
      state: 'Texas',
      showOnMap: true
    },
    categories: ['crypto', 'builders'],
    hashtags: ['cryptocurrency', 'blockchain', 'sustainable', 'education', 'mining'],
    socialLinks: [
      { platform: 'website', url: 'https://cryptofarm.tech', isAffiliate: false },
      { platform: 'twitter', url: 'https://twitter.com/cryptofarm', isAffiliate: false },
      { platform: 'youtube', url: 'https://youtube.com/cryptoeducation', isAffiliate: false }
    ],
    email: 'learn@cryptofarm.tech',
    createdBy: {
      id: 'user-5',
      name: 'Alex Chen',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      verified: true,
      bio: 'Blockchain developer and sustainable technology advocate.'
    },
    verified: true,
    createdAt: '2024-01-03T11:20:00Z'
  },
  {
    id: 'listing-6',
    title: 'Artisan Craft Collective & Marketplace',
    description: 'Community of skilled craftspeople creating handmade goods, offering workshops and selling unique artisan products.',
    about: 'Our artisan collective brings together skilled craftspeople from various disciplines including woodworking, pottery, textiles, metalwork, and jewelry making. We share workshop space, tools, and knowledge while creating beautiful handmade goods.\n\nOur marketplace features unique, high-quality items made by our collective members. We also offer workshops and classes for people interested in learning traditional crafts and modern making techniques. Our space includes individual studios, shared workshops, a retail showroom, and classroom areas.\n\nWe believe in the value of handmade goods, traditional skills, and supporting local artisans. Our collective provides a supportive community for makers while offering customers access to truly unique, quality crafted items.',
    images: [
      'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800',
      'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=800',
      'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800'
    ],
    location: {
      country: 'United States',
      state: 'Vermont',
      showOnMap: true
    },
    categories: ['vendors', 'builders'],
    hashtags: ['handmade', 'artisan', 'crafts', 'workshops', 'marketplace'],
    socialLinks: [
      { platform: 'website', url: 'https://artisancollective.com', isAffiliate: false },
      { platform: 'instagram', url: 'https://instagram.com/artisancollective', isAffiliate: false },
      { platform: 'etsy', url: 'https://etsy.com/shop/artisancollective', isAffiliate: true }
    ],
    email: 'hello@artisancollective.com',
    createdBy: {
      id: 'user-6',
      name: 'Emma Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
      verified: true,
      bio: 'Master woodworker and collective organizer passionate about traditional crafts.'
    },
    verified: true,
    createdAt: '2024-01-01T08:30:00Z'
  },
  {
    id: 'listing-7',
    title: 'Vintage Airstream Community - Desert Glamping',
    description: 'Collection of restored vintage Airstream trailers in the Mojave Desert, offering unique glamping experiences.',
    about: 'Our vintage Airstream community features 8 beautifully restored trailers from the 1960s-1980s, each with its own unique character and modern amenities. Located on 20 acres in the stunning Mojave Desert, we offer an unforgettable glamping experience under some of the darkest skies in California.\n\nEach Airstream has been lovingly restored while maintaining its vintage charm. Modern additions include comfortable bedding, climate control, and updated electrical systems, all powered by our solar grid. Shared facilities include a community fire pit, outdoor kitchen, and stargazing deck.\n\nWe host astronomy nights, desert photography workshops, and vintage trailer restoration classes. Our community attracts travelers, photographers, and anyone seeking a unique desert experience. We also rent our trailers for film and photo shoots.',
    images: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800'
    ],
    location: {
      country: 'United States',
      state: 'California',
      showOnMap: true
    },
    categories: ['nomads', 'vintage'],
    hashtags: ['airstream', 'vintage', 'desert', 'glamping', 'stargazing'],
    socialLinks: [
      { platform: 'website', url: 'https://desertairstreams.com', isAffiliate: false },
      { platform: 'instagram', url: 'https://instagram.com/desertairstreams', isAffiliate: false }
    ],
    email: 'stay@desertairstreams.com',
    createdBy: {
      id: 'user-7',
      name: 'Jake & Luna',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      verified: true,
      bio: 'Vintage trailer enthusiasts and desert lovers sharing unique experiences.'
    },
    verified: true,
    createdAt: '2024-01-20T12:00:00Z'
  },
  {
    id: 'listing-8',
    title: 'Permaculture Farm & Learning Center',
    description: 'Working permaculture farm offering hands-on education, volunteer opportunities, and sustainable living workshops.',
    about: 'Our 50-acre permaculture farm demonstrates sustainable agriculture and regenerative land management practices. We grow diverse crops using natural methods, raise pastured animals, and maintain food forests and medicinal herb gardens.\n\nWe offer immersive learning experiences including permaculture design courses, natural building workshops, and seasonal farm programs. Visitors can participate in daily farm activities, learn about soil health, water management, and ecosystem design.\n\nOur facilities include a straw bale workshop, earthship-style accommodation, outdoor kitchen, and demonstration gardens. We welcome volunteers, students, and anyone interested in sustainable living and regenerative agriculture.',
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800',
      'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800'
    ],
    location: {
      country: 'United States',
      state: 'North Carolina',
      showOnMap: true
    },
    categories: ['homesteaders', 'builders'],
    hashtags: ['permaculture', 'sustainable', 'education', 'farming', 'regenerative'],
    socialLinks: [
      { platform: 'website', url: 'https://permaculturefarm.org', isAffiliate: false },
      { platform: 'facebook', url: 'https://facebook.com/permaculturefarm', isAffiliate: false }
    ],
    email: 'learn@permaculturefarm.org',
    createdBy: {
      id: 'user-8',
      name: 'David & Rachel',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
      verified: true,
      bio: 'Permaculture designers and educators with 20 years of farming experience.'
    },
    verified: true,
    createdAt: '2024-01-12T15:30:00Z'
  }
];
