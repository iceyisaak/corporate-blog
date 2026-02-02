import { Link } from 'react-router-dom';
import { BlogPostList } from '../types';
import { Calendar, User } from 'lucide-react';

interface PostCardProps {
  post: BlogPostList;
  showStatus?: boolean;
}

const PLACEHOLDER_IMAGE = '/images/placeholders/placeholder-blog.jpg';

export const PostCard = ({ post, showStatus = false }: PostCardProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const imageUrl = post.featured_image_url 
    ? post.featured_image_url.startsWith('/images/')
      ? post.featured_image_url  // Static images from public folder
      : `http://localhost:8000${post.featured_image_url}`  // Uploaded images from backend
    : PLACEHOLDER_IMAGE;

  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* Image Area */}
      <Link to={`/blog/${post.slug}`} className="block">
        <div className="aspect-video w-full overflow-hidden bg-gray-100">
          <img
            src={imageUrl}
            alt={post.image_alt_text || post.title}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
            onError={(e) => {
              // Fallback to placeholder if image fails to load
              const target = e.target as HTMLImageElement;
              target.src = PLACEHOLDER_IMAGE;
            }}
          />
        </div>
      </Link>

      <div className="p-6">
        {showStatus && (
          <div className="mb-3">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                post.status === 'published'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}
            >
              {post.status === 'published' ? 'Published' : 'Draft'}
            </span>
          </div>
        )}
        
        <Link to={`/blog/${post.slug}`}>
          <h2 className="text-xl font-semibold text-gray-900 mb-3 hover:text-primary-600 transition-colors">
            {post.title}
          </h2>
        </Link>
        
        {post.excerpt && (
          <p className="text-gray-600 mb-4 line-clamp-3">
            {post.excerpt}
          </p>
        )}
        
        <div className="flex items-center text-sm text-gray-500 space-x-4">
          <div className="flex items-center">
            <User size={16} className="mr-1" />
            <span>{post.author.full_name || post.author.username}</span>
          </div>
          <div className="flex items-center">
            <Calendar size={16} className="mr-1" />
            <span>{formatDate(post.published_at || post.created_at)}</span>
          </div>
        </div>
      </div>
    </article>
  );
};
