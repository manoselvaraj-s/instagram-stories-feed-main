import { User, Story, Post } from '../types';

// Deterministic seed data for 15 users
export const MOCK_USERS: User[] = [
  { id: '1', username: 'alex_explore', name: 'Alex River', avatar: 'https://picsum.photos/id/1025/150/150' },
  { id: '2', username: 'julia_designs', name: 'Julia Chen', avatar: 'https://picsum.photos/id/1027/150/150' },
  { id: '3', username: 'marco_eats', name: 'Marco Silva', avatar: 'https://picsum.photos/id/177/150/150' },
  { id: '4', username: 'travel_bug', name: 'Sarah Jenkins', avatar: 'https://picsum.photos/id/338/150/150' },
  { id: '5', username: 'tech_insider', name: 'David Kim', avatar: 'https://picsum.photos/id/342/150/150' },
  { id: '6', username: 'nature_seeker', name: 'Emma Watson', avatar: 'https://picsum.photos/id/325/150/150' },
  { id: '7', username: 'fit_spirit', name: 'Chris Evans', avatar: 'https://picsum.photos/id/447/150/150' },
  { id: '8', username: 'pixel_artist', name: 'Maya Lin', avatar: 'https://picsum.photos/id/550/150/150' },
  { id: '9', username: 'chef_gabriel', name: 'Gabriel Laurent', avatar: 'https://picsum.photos/id/64/150/150' },
  { id: '10', username: 'indie_music', name: 'Chloe Bennett', avatar: 'https://picsum.photos/id/453/150/150' },
  { id: '11', username: 'photo_nomad', name: 'Lucas Gray', avatar: 'https://picsum.photos/id/669/150/150' },
  { id: '12', username: 'bookish_mode', name: 'Sophia Reed', avatar: 'https://picsum.photos/id/823/150/150' },
  { id: '13', username: 'green_thumb', name: 'Oliver Green', avatar: 'https://picsum.photos/id/883/150/150' },
  { id: '14', username: 'urban_hype', name: 'Zoe Bell', avatar: 'https://picsum.photos/id/996/150/150' },
  { id: '15', username: 'wanderlust_life', name: 'Liam Foster', avatar: 'https://picsum.photos/id/1005/150/150' }
];

// Generate stories for the top 12 users
export const getMockStories = (): Story[] => {
  return MOCK_USERS.slice(0, 12).map((user, idx) => {
    // Deterministic vertical images from picsum
    const storyImageIds = [1015, 1016, 1018, 1019, 1021, 1022, 1029, 1033, 1035, 1037, 1038, 1039];
    const imgId = storyImageIds[idx % storyImageIds.length];
    return {
      id: `story-${user.id}`,
      user,
      imageUrl: `https://picsum.photos/id/${imgId}/1080/1920`,
      isViewed: false
    };
  });
};

// Generate deterministic posts
export const getMockPosts = (page: number, limit: number = 10): Post[] => {
  const posts: Post[] = [];
  const startIdx = (page - 1) * limit;
  
  // Stable picsum IDs for feed images (square/portrait/landscape mix)
  const feedImageIds = [
    { id: 10, w: 1080, h: 1080 }, // Square
    { id: 1011, w: 1080, h: 1350 }, // Portrait (Instagram preferred)
    { id: 1012, w: 1080, h: 720 }, // Landscape
    { id: 1015, w: 1080, h: 1350 },
    { id: 1016, w: 1080, h: 1080 },
    { id: 1018, w: 1080, h: 720 },
    { id: 1019, w: 1080, h: 1350 },
    { id: 1020, w: 1080, h: 1080 },
    { id: 1021, w: 1080, h: 720 },
    { id: 1022, w: 1080, h: 1350 },
    { id: 1023, w: 1080, h: 1080 },
    { id: 1024, w: 1080, h: 720 },
    { id: 1025, w: 1080, h: 1080 },
    { id: 1026, w: 1080, h: 1350 },
    { id: 1028, w: 1080, h: 720 },
    { id: 103, w: 1080, h: 1080 },
    { id: 1031, w: 1080, h: 1350 },
    { id: 1032, w: 1080, h: 720 },
    { id: 1033, w: 1080, h: 1080 },
    { id: 1035, w: 1080, h: 1350 }
  ];

  const captions = [
    "Exploring the hidden paths of the world. Adventure awaits! 🌲✨ #explore #nature",
    "Design is not just what it looks like and feels like. Design is how it works. 💻🎨 #ux #ui",
    "Tasting the best pasta in town. Highly recommended! 🍝🇮🇹 #foodie #foodporn",
    "Lost in the beauty of sunset. Every sunset brings a promise of a new dawn. 🌅✈️ #travel #sunset",
    "Reviewing the latest tech gadgets today. Link in bio! 🤖📱 #tech #innovation",
    "Finding peace in the middle of the wilderness. Nature heals. 🍃⛰️ #mountains #peace",
    "Early morning sweat session. Stay active, stay healthy! 💪🏃‍♂️ #fitness #healthy",
    "Playing with light and shadows. Photography is poetry in frames. 📸🌓 #photography",
    "Whipped up this delicious French recipe. Cooking is love made visible. 🧑‍🍳🥖 #cooking",
    "Chords, melodies, and late-night inspiration. New single coming soon! 🎸🎶 #indie",
    "Another city, another story. Travel far enough, you meet yourself. 🎒🌆 #adventure",
    "Cozy afternoon with coffee and a captivating book. ☕📚 #read #cozy",
    "My urban garden is thriving. Planting seeds of happiness. 🌱🌸 #gardening #gogreen",
    "Streets of Tokyo. The neon lights are mesmerizing. 🇯🇵🗼 #japan #tokyo",
    "Golden hour in the valley. Simply breathtaking. 🏔️☀️ #sunset #valley",
    "Weekend getaway in this cozy cabin. Pure serenity. 🪵🏡 #cabin #weekend",
    "Exploring local art galleries. Creativity is intelligence having fun. 🎨✨ #art",
    "Delicious homemade pizza fresh out of the oven! 🍕🔥 #pizza #cooking",
    "Testing out my new camera lens. The clarity is insane! 📷👁️ #lenses #photo",
    "Focus on the journey, not the destination. Keep pushing forward! 🚀🌟 #motivation"
  ];

  for (let i = 0; i < limit; i++) {
    const globalIdx = startIdx + i;
    if (globalIdx >= 100) break; // limit to 100 posts as per requirement

    const user = MOCK_USERS[globalIdx % MOCK_USERS.length];
    const imageInfo = feedImageIds[globalIdx % feedImageIds.length];
    const caption = captions[globalIdx % captions.length];
    
    // Generate dates: younger for first posts, older for later posts
    let createdAt = '';
    if (globalIdx === 0) createdAt = '10m';
    else if (globalIdx === 1) createdAt = '42m';
    else if (globalIdx < 24) createdAt = `${globalIdx}h`;
    else createdAt = `${Math.floor(globalIdx / 24) + 1}d`;

    // Comments
    const commentList = [
      { id: `c-${globalIdx}-1`, username: MOCK_USERS[(globalIdx + 1) % MOCK_USERS.length].username, text: 'This is absolutely gorgeous!', createdAt: '5m' },
      { id: `c-${globalIdx}-2`, username: MOCK_USERS[(globalIdx + 3) % MOCK_USERS.length].username, text: 'Wow, love the colors here 😍', createdAt: '2m' }
    ];

    posts.push({
      id: `post-${globalIdx + 1}`,
      user,
      imageUrl: `https://picsum.photos/id/${imageInfo.id}/${imageInfo.w}/${imageInfo.h}`,
      imageWidth: imageInfo.w,
      imageHeight: imageInfo.h,
      caption,
      likesCount: Math.floor(Math.sin(globalIdx + 1) * 300) + 400,
      commentsCount: commentList.length,
      comments: commentList,
      isLiked: false,
      isBookmarked: false,
      createdAt
    });
  }

  return posts;
};

// Simulate API Latency
export const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchStoriesApi = async (): Promise<Story[]> => {
  await delay(800); // simulate network lag
  return getMockStories();
};

export const fetchPostsApi = async (page: number, limit: number = 10): Promise<Post[]> => {
  await delay(1200); // simulate network lag
  return getMockPosts(page, limit);
};
