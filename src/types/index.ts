// Export all database types
export * from "./database.types";

// Re-export commonly used types for convenience
export type {
  Account,
  Post,
  Comment,
  Bookmark,
  PointHistory,
  Grade,
  CreateAccountInput,
  CreatePostInput,
  CreateCommentInput,
  UpdateAccountInput,
  UpdatePostInput,
  PostWithAuthor,
  CommentWithAuthor,
  AccountWithGrade,
  ApiResponse,
  PaginatedResponse,
} from "./database.types";
