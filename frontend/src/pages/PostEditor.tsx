import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePosts } from '../hooks/usePosts';
import { BlogPost } from '../types';
import { ImageUpload } from '../components/ImageUpload';
import { ArrowLeft, Save, Eye, EyeOff, Image as ImageIcon } from 'lucide-react';

export const PostEditor = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { createPost, updatePost, isLoading: isSubmitting } = usePosts();
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [featuredImageUrl, setFeaturedImageUrl] = useState<string | null>(null);
  const [imageAltText, setImageAltText] = useState('');
  const [status, setStatus] = useState<'draft' | 'published'>('draft');
  const [isLoading, setIsLoading] = useState(false);
  const [post, setPost] = useState<BlogPost | null>(null);
  const [error, setError] = useState('');

  const isEditing = !!id;

  useEffect(() => {
    if (isEditing) {
      loadPost();
    }
  }, [id]);

  const loadPost = async () => {
    setIsLoading(true);
    try {
      // Import the service directly since usePosts doesn't have getPostById
      const { postsService } = await import('../services/posts');
      const postData = await postsService.getPostById(parseInt(id!));
      if (postData) {
        setPost(postData);
        setTitle(postData.title);
        setContent(postData.content);
        setExcerpt(postData.excerpt || '');
        setFeaturedImageUrl(postData.featured_image_url);
        setImageAltText(postData.image_alt_text || '');
        setStatus(postData.status);
      }
    } catch (err: unknown) {
      const error = err as { response?: { data?: { detail?: string } } };
      setError(error.response?.data?.detail || 'Failed to load post');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title.trim() || !content.trim()) {
      setError('Title and content are required');
      return;
    }

    const postData = {
      title: title.trim(),
      content: content.trim(),
      excerpt: excerpt.trim() || undefined,
      featured_image_url: featuredImageUrl || undefined,
      image_alt_text: imageAltText.trim() || undefined,
      status,
    };

    if (isEditing && post) {
      const result = await updatePost(parseInt(id!), postData);
      if (result) {
        navigate('/admin/dashboard');
      } else {
        setError('Failed to update post');
      }
    } else {
      const result = await createPost(postData);
      if (result) {
        navigate('/admin/dashboard');
      } else {
        setError('Failed to create post');
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate('/admin/dashboard')}
          className="inline-flex items-center text-gray-600 hover:text-primary-600"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Dashboard
        </button>
        <h1 className="text-2xl font-bold text-gray-900">
          {isEditing ? 'Edit Post' : 'New Post'}
        </h1>
      </div>

      {error && (
        <div className="mb-6 p-4 text-sm text-red-800 rounded-lg bg-red-50">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-lg shadow p-6 space-y-6">
          {/* Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              Title *
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input-field"
              placeholder="Enter post title"
              required
            />
          </div>

          {/* Excerpt */}
          <div>
            <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700 mb-1">
              Excerpt
            </label>
            <textarea
              id="excerpt"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              rows={2}
              className="input-field"
              placeholder="Brief description of the post (optional)"
            />
            <p className="mt-1 text-sm text-gray-500">
              If not provided, the first 200 characters of content will be used.
            </p>
          </div>

          {/* Featured Image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              <div className="flex items-center gap-2">
                <ImageIcon size={18} />
                Featured Image
              </div>
            </label>
            <ImageUpload
              currentImageUrl={featuredImageUrl}
              currentAltText={imageAltText}
              onImageUpload={setFeaturedImageUrl}
              onAltTextChange={setImageAltText}
            />
          </div>

          {/* Content */}
          <div>
            <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">
              Content *
            </label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={15}
              className="input-field font-mono"
              placeholder="Write your post content here... (HTML supported)"
              required
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <div className="flex items-center gap-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  value="draft"
                  checked={status === 'draft'}
                  onChange={(e) => setStatus(e.target.value as 'draft' | 'published')}
                  className="text-primary-600 focus:ring-primary-500"
                />
                <span className="ml-2 flex items-center text-sm text-gray-700">
                  <EyeOff size={16} className="mr-1" />
                  Draft
                </span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  value="published"
                  checked={status === 'published'}
                  onChange={(e) => setStatus(e.target.value as 'draft' | 'published')}
                  className="text-primary-600 focus:ring-primary-500"
                />
                <span className="ml-2 flex items-center text-sm text-gray-700">
                  <Eye size={16} className="mr-1" />
                  Published
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-4">
          <button
            type="button"
            onClick={() => navigate('/admin/dashboard')}
            className="btn-secondary"
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn-primary inline-flex items-center"
            disabled={isSubmitting}
          >
            <Save size={20} className="mr-2" />
            {isSubmitting ? 'Saving...' : isEditing ? 'Update Post' : 'Create Post'}
          </button>
        </div>
      </form>
    </div>
  );
};
