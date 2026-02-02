export interface User {
  id: number;
  email: string;
  username: string;
  full_name: string | null;
  is_admin: boolean;
  is_active: boolean;
  created_at: string;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt: string | null;
  featured_image_url: string | null;
  image_alt_text: string | null;
  status: 'draft' | 'published';
  author_id: number;
  created_at: string;
  updated_at: string | null;
  published_at: string | null;
  author: User;
}

export interface BlogPostList {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  featured_image_url: string | null;
  image_alt_text: string | null;
  status: 'draft' | 'published';
  created_at: string;
  published_at: string | null;
  author: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export interface CreatePostRequest {
  title: string;
  content: string;
  excerpt?: string;
  featured_image_url?: string;
  image_alt_text?: string;
  status: 'draft' | 'published';
}

export interface UpdatePostRequest {
  title?: string;
  content?: string;
  excerpt?: string;
  featured_image_url?: string;
  image_alt_text?: string;
  status?: 'draft' | 'published';
}
