import { api } from './api';
import { BlogPost, BlogPostList, CreatePostRequest, UpdatePostRequest } from '../types';

export const postsService = {
  async getPublishedPosts(skip = 0, limit = 20, search?: string): Promise<BlogPostList[]> {
    const params = { skip, limit, search };
    const response = await api.get<BlogPostList[]>('/posts/', { params });
    return response.data;
  },

  async getAllPosts(skip = 0, limit = 100, status?: string): Promise<BlogPostList[]> {
    const params = { skip, limit, status };
    const response = await api.get<BlogPostList[]>('/posts/admin', { params });
    return response.data;
  },

  async getPost(slug: string): Promise<BlogPost> {
    const response = await api.get<BlogPost>(`/posts/${slug}`);
    return response.data;
  },

  async getPostById(postId: number): Promise<BlogPost> {
    const response = await api.get<BlogPost>(`/posts/by-id/${postId}`);
    return response.data;
  },

  async createPost(data: CreatePostRequest): Promise<BlogPost> {
    const response = await api.post<BlogPost>('/posts/', data);
    return response.data;
  },

  async updatePost(postId: number, data: UpdatePostRequest): Promise<BlogPost> {
    const response = await api.put<BlogPost>(`/posts/${postId}`, data);
    return response.data;
  },

  async deletePost(postId: number): Promise<void> {
    await api.delete(`/posts/${postId}`);
  },
};
