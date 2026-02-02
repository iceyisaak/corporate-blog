import { useEffect, useState } from 'react';
import { usePosts } from '../hooks/usePosts';
import { PostCard } from '../components/PostCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { BlogPostList } from '../types';
import { Search } from 'lucide-react';

export const Blog = () => {
  const { fetchPublishedPosts, isLoading } = usePosts();
  const [posts, setPosts] = useState<BlogPostList[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredPosts, setFilteredPosts] = useState<BlogPostList[]>([]);

  useEffect(() => {
    const loadPosts = async () => {
      const data = await fetchPublishedPosts(0, 100);
      setPosts(data);
      setFilteredPosts(data);
    };
    loadPosts();
  }, [fetchPublishedPosts]);

  useEffect(() => {
    if (searchQuery) {
      const filtered = posts.filter(
        (post) =>
          post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (post.excerpt && post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      setFilteredPosts(filtered);
    } else {
      setFilteredPosts(posts);
    }
  }, [searchQuery, posts]);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">All Blog Posts</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Explore our collection of articles, insights, and updates from our team.
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-md mx-auto">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search posts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      {isLoading ? (
        <LoadingSpinner />
      ) : filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg">
          <p className="text-gray-500">
            {searchQuery ? 'No posts found matching your search.' : 'No posts published yet.'}
          </p>
        </div>
      )}
    </div>
  );
};
