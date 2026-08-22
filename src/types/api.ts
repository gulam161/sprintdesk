/** Generic API error shape */
export interface ApiError {
  message: string;
  status?: number;
}

/** JSONPlaceholder post (used for notification polling) */
export interface JsonPlaceholderPost {
  userId: number;
  id: number;
  title: string;
  body: string;
}
