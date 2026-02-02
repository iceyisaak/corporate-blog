import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { usePosts } from '../hooks/usePosts';
import { useAuth } from '../hooks/useAuth';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { BlogPost } from '../types';
import { Calendar, User, ArrowLeft, Edit, Trash2 } from 'lucide-react';

const PLACEHOLDER_IMAGE = '/images/placeholders/placeholder-blog.jpg';

export const Post = () => {
  const { slug } = useParams<{ slug: string }>();
  const { fetchPost, deletePost, isLoading } = usePosts();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [post, setPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    const loadPost = async () => {
      if (slug) {
        const data = await fetchPost(slug);
        if (data) {
          setPost(data);
        } else {
          navigate('/blog');
        }
      }
    };
    loadPost();
  }, [slug, fetchPost, navigate]);

  const handleDelete = async () => {
    if (post && window.confirm('Are you sure you want to delete this post?')) {
      const success = await deletePost(post.id);
      if (success) {
        navigate('/blog');
      }
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const canEdit = isAuthenticated && post && (
    user?.id === post.author_id || user?.is_admin
  );

  const imageUrl = post?.featured_image_url 
    ? post.featured_image_url.startsWith('/images/')
      ? post.featured_image_url  // Static images from public folder
      : `http://localhost:8000${post.featured_image_url}`  // Uploaded images from backend
    : PLACEHOLDER_IMAGE;

  if (isLoading || !post) {
    return <LoadingSpinner />;
  }

  return (
    <article className="max-w-4xl mx-auto">
      <Link
        to="/blog"
        className="inline-flex items-center text-gray-600 hover:text-primary-600 mb-6"
      >
        <ArrowLeft size={20} className="mr-2" />
        Back to Blog
      </Link>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Hero Image */}
        <div className="w-full max-h-[400px] overflow-hidden">
          <img
            src={imageUrl}
            alt={post.image_alt_text || post.title}
            className="w-full h-full object-cover"
            style={{ maxHeight: '400px' }}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = PLACEHOLDER_IMAGE;
            }}
          />
        </div>

        <div className="p-8">
          {canEdit && (
            <div className="flex items-center justify-end gap-2 mb-6">
              <Link
                to={`/admin/posts/${post.id}/edit`}
                className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
              >
                <Edit size={18} className="mr-1" />
                Edit
              </Link>
              <button
                onClick={handleDelete}
                className="inline-flex items-center text-red-600 hover:text-red-700 font-medium"
              >
                <Trash2 size={18} className="mr-1" />
                Delete
              </button>
            </div>
          )}

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-8 pb-8 border-b border-gray-200">
            <div className="flex items-center">
              <User size={18} className="mr-2" />
              <span>{post.author.full_name || post.author.username}</span>
            </div>
            <div className="flex items-center">
              <Calendar size={18} className="mr-2" />
              <span>{formatDate(post.published_at || post.created_at)}</span>
            </div>
            {post.status === 'draft' && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                Draft
              </span>
            )}
          </div>

          <div 
            className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </div>
    </article>
  );
};
