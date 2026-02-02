import { useState, useCallback } from 'react';
import { postsService } from '../services/posts';
import { CreatePostRequest, UpdatePostRequest } from '../types';

export const usePosts = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPublishedPosts = useCallback(async (skip = 0, limit = 20, search?: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const posts = await postsService.getPublishedPosts(skip, limit, search);
      return posts;
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to fetch posts');
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchAllPosts = useCallback(async (skip = 0, limit = 100, status?: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const posts = await postsService.getAllPosts(skip, limit, status);
      return posts;
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to fetch posts');
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchPost = useCallback(async (slug: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const post = await postsService.getPost(slug);
      return post;
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to fetch post');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createPost = useCallback(async (data: CreatePostRequest) => {
    setIsLoading(true);
    setError(null);
    try {
      const post = await postsService.createPost(data);
      return post;
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to create post');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updatePost = useCallback(async (postId: number, data: UpdatePostRequest) => {
    setIsLoading(true);
    setError(null);
    try {
      const post = await postsService.updatePost(postId, data);
      return post;
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to update post');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deletePost = useCallback(async (postId: number) => {
    setIsLoading(true);
    setError(null);
    try {
      await postsService.deletePost(postId);
      return true;
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to delete post');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    isLoading,
    error,
    fetchPublishedPosts,
    fetchAllPosts,
    fetchPost,
    createPost,
    updatePost,
    deletePost,
  };
};
