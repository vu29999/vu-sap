// Database types based on SQL schema

export interface Account {
  idx: number;
  uid: string; // VARCHAR(10) - user id
  password: string; // VARCHAR(255)
  email: string; // VARCHAR(100)
  profile?: string | null; // VARCHAR(255) - nullable
  name: string; // VARCHAR(20)
  nickname: string; // VARCHAR(12)
  phone: string; // VARCHAR(20)
  years: number; // TINYINT UNSIGNED
  module: string; // VARCHAR(100)
  company?: string | null; // VARCHAR(100) - nullable
  bio?: string | null; // TEXT - nullable
  points: number; // INTEGER UNSIGNED - default 0
  gidx: number; // INTEGER - grade ID, default 1
  timestamp: Date; // DATETIME
}

export interface Post {
  idx: number;
  uid: string; // VARCHAR(10) - account.uid
  category: string; // VARCHAR(20) - community type
  title: string; // VARCHAR(100)
  content: string; // TEXT
  hashtags?: string | null; // VARCHAR(255) - hashtags separated by ','
  bookmarks: number; // INTEGER UNSIGNED - default 0
  likes: number; // INTEGER UNSIGNED - default 0
  dislikes: number; // INTEGER UNSIGNED - default 0
  comments: number; // INTEGER UNSIGNED - default 0
  views: number; // INTEGER UNSIGNED - default 0
  timestamp: Date; // DATETIME
}

export interface Comment {
  idx: number;
  pidx: number; // INTEGER - post.idx
  cidx?: number | null; // INTEGER - comment.idx (for replies)
  uid: string; // VARCHAR(10) - account.uid
  content: string; // TEXT
  likes: number; // INTEGER UNSIGNED - default 0
  dislikes: number; // INTEGER UNSIGNED - default 0
  timestamp: Date; // DATETIME
}

export interface Bookmark {
  idx: number;
  uid: string; // VARCHAR(10) - account.uid
  pidx: number; // INTEGER - post.idx
  timestamp: Date; // DATETIME
}

export interface PointHistory {
  idx: number;
  uid: string; // VARCHAR(10) - account.uid
  type: string; // VARCHAR(20) - type
  amount: number; // INTEGER
  reason: string; // VARCHAR(100) - reason why added, removed
  description?: string | null; // TEXT - nullable
  rid?: string | null; // VARCHAR(20) - related post, comment etc
  timestamp: Date; // DATETIME
}

export interface Grade {
  idx: number;
  name: string; // VARCHAR(20) - grade name (bronze, silver, gold etc)
  min_posts: number; // INTEGER UNSIGNED - default 0
  min_comments: number; // INTEGER UNSIGNED - default 0
  benefits?: string | null; // TEXT - nullable
  icon?: string | null; // VARCHAR(255) - nullable
  color?: string | null; // VARCHAR(20) - nullable
  timestamp: Date; // DATETIME
}

// Input types for creating new records (without auto-generated fields)
export type CreateAccountInput = Omit<Account, "idx" | "timestamp"> & {
  gidx?: number; // optional since it has default value
  points?: number; // optional since it has default value
};

export type CreatePostInput = Omit<
  Post,
  | "idx"
  | "timestamp"
  | "bookmarks"
  | "likes"
  | "dislikes"
  | "comments"
  | "views"
>;

export type CreateCommentInput = Omit<
  Comment,
  "idx" | "timestamp" | "likes" | "dislikes"
>;

export type CreateBookmarkInput = Omit<Bookmark, "idx" | "timestamp">;

export type CreatePointHistoryInput = Omit<PointHistory, "idx" | "timestamp">;

export type CreateGradeInput = Omit<Grade, "idx" | "timestamp"> & {
  min_posts?: number; // optional since it has default value
  min_comments?: number; // optional since it has default value
};

// Update types for partial updates
export type UpdateAccountInput = Partial<
  Omit<Account, "idx" | "uid" | "timestamp">
>;

export type UpdatePostInput = Partial<Omit<Post, "idx" | "uid" | "timestamp">>;

export type UpdateCommentInput = Partial<
  Omit<Comment, "idx" | "pidx" | "uid" | "timestamp">
>;

export type UpdateGradeInput = Partial<Omit<Grade, "idx" | "timestamp">>;

// Response types with related data
export interface PostWithAuthor extends Post {
  author: Pick<Account, "uid" | "name" | "nickname" | "profile">;
}

export interface CommentWithAuthor extends Comment {
  author: Pick<Account, "uid" | "name" | "nickname" | "profile">;
  replies?: CommentWithAuthor[]; // for nested comments
}

export interface AccountWithGrade extends Account {
  grade: Grade;
}

// Enum types for better type safety
export enum PointHistoryType {
  EARN = "earn",
  SPEND = "spend",
  BONUS = "bonus",
  PENALTY = "penalty",
}

export enum PostCategory {
  GENERAL = "general",
  QUESTION = "question",
  DISCUSSION = "discussion",
  ANNOUNCEMENT = "announcement",
  TIPS = "tips",
}

// Utility types
export type AccountRole = "user" | "moderator" | "admin";

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Search and filter types
export interface PostFilters {
  category?: string;
  uid?: string;
  hashtags?: string[];
  dateFrom?: Date;
  dateTo?: Date;
}

export interface AccountFilters {
  name?: string;
  nickname?: string;
  module?: string;
  company?: string;
  years?: number;
  gidx?: number;
}
