export const DUMMY_POSTS = [
    {
        id: "1",
        username: "gemini_traveler",
        userImage: "https://picsum.photos/seed/user1/200",
        postImage: "https://picsum.photos/seed/post1/600",
        likes: 1234,
        caption: "最高の景色！ #travel #sunset",
    },
    {
        id: "2",
        username: "nextjs_master",
        userImage: "https://picsum.photos/seed/user2/200",
        postImage: "https://picsum.photos/seed/post2/600",
        likes: 850,
        caption: "Coding all night... 💻",
    },
    {
        id: "3",
        username: "shibuya_foodie",
        userImage: "https://picsum.photos/seed/user3/200",
        postImage: "https://picsum.photos/seed/post3/600",
        likes: 2100,
        caption: "今日のランチ 🍜 #ramen",
    }
];

export const ALL_USERS = [
    ...DUMMY_POSTS.map(post => ({
        username: post.username,
        name: post.username.split('_')[0],
        image: post.userImage
    })),
    { username: "daisy_flower", name: "Daisy", image: "https://picsum.photos/seed/4/200" },
];