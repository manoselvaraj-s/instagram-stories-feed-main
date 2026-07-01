export interface User {
  id: string;
  username: string;
  name: string;
  avatar: string;
}

export interface Story {
  id: string;
  user: User;
  imageUrl: string;
  isViewed: boolean;
}

export interface Comment {
  id: string;
  username: string;
  text: string;
  createdAt: string;
}

export interface Post {
  id: string;
  user: User;
  imageUrl: string;
  caption: string;
  likesCount: number;
  commentsCount: number;
  comments?: Comment[];
  isLiked: boolean;
  isBookmarked: boolean;
  createdAt: string; // Human readable duration like "2 hours ago"
  imageWidth: number;
  imageHeight: number;
}
