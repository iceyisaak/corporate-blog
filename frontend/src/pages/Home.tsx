import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePosts } from '../hooks/usePosts';
import { PostCard } from '../components/PostCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { BlogPostList } from '../types';
import { ArrowRight, Layers, Sparkles, TrendingUp, Users, Target } from 'lucide-react';

export const Home = () => {
  const { fetchPublishedPosts, isLoading } = usePosts();
  const [posts, setPosts] = useState<BlogPostList[]>([]);

  useEffect(() => {
    const loadPosts = async () => {
      const data = await fetchPublishedPosts(0, 6);
      setPosts(data);
    };
    loadPosts();
  }, [fetchPublishedPosts]);

  return (
    <div className="space-y-12 pt-0">
      {/* Hero Section - Full Width, No Gap */}
      <section
        className="relative min-h-[70vh] flex items-center w-screen -mx-[calc(50vw-50%)]"
        style={{
          backgroundImage: 'url(/images/hero-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          // marginTop: '0.5rem'
        }}
      >
        <div className="absolute inset-0 bg-gray-900/80" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="text-yellow-300" size={24} />
              <span className="text-gray-300 text-sm font-medium uppercase tracking-wide">
                Innovation & Knowledge Excellence
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white whitespace-nowrap">
              Welcome to AI Consultant.Co
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl">
              Discover the latest trends, strategies, and insights in artificial intelligence,
              machine learning, and digital transformation from our team of expert consultants.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/services"
                className="inline-flex items-center justify-center bg-white text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                <Layers size={20} className="mr-2" />
                Our Services
              </Link>
              <Link
                to="/blog"
                className="inline-flex items-center justify-center bg-gray-800 text-white border border-gray-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors"
              >
                Learn more
                <ArrowRight size={20} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-8 pt-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">About AI Consultant</h2>
            <p className="text-gray-600 mb-6 text-lg">
              We help businesses leverage artificial intelligence to drive innovation,
              optimize operations, and achieve sustainable growth. Our expert team brings
              decades of combined experience in AI strategy, implementation, and training.
            </p>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gray-100 rounded-lg">
                <div className="text-3xl font-bold text-gray-900">150+</div>
                <div className="text-sm text-gray-600">Projects Delivered</div>
              </div>
              <div className="text-center p-4 bg-gray-100 rounded-lg">
                <div className="text-3xl font-bold text-gray-900">50+</div>
                <div className="text-sm text-gray-600">Expert Consultants</div>
              </div>
              <div className="text-center p-4 bg-gray-100 rounded-lg">
                <div className="text-3xl font-bold text-gray-900">98%</div>
                <div className="text-sm text-gray-600">Client Satisfaction</div>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <img
              src="/images/office-space.jpg"
              alt="AI Consultant modern office"
              className="rounded-lg shadow-lg w-full h-80 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Featured Posts Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Latest Posts</h2>
            <p className="text-gray-600 mt-1">
              Stay updated with our most recent articles and insights
            </p>
          </div>
          <Link
            to="/blog"
            className="text-gray-600 hover:text-gray-900 font-medium flex items-center"
          >
            View All
            <ArrowRight size={18} className="ml-1" />
          </Link>
        </div>

        {isLoading ? (
          <LoadingSpinner />
        ) : posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg">
            <Sparkles className="mx-auto h-12 w-12 text-gray-300 mb-4" />
            <p className="text-gray-500">No posts published yet. Check back soon!</p>
          </div>
        )}
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-100 rounded-2xl">
        <div className="text-center mb-8 px-4">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Our Expert Team</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Diverse expertise, unified vision. Our team brings together specialists from
            machine learning, data science, business strategy, and software engineering.
          </p>
        </div>
        <img
          src="/images/team-photo.jpg"
          alt="AI Consultant expert team"
          className="w-full max-w-5xl mx-auto rounded-lg shadow-lg h-80 object-cover px-4"
        />
      </section>

      {/* AI Consulting Services Section */}
      <section className="bg-white rounded-2xl p-8 md:p-12 border border-gray-200">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Transform Your Business with AI
          </h2>
          <p className="text-gray-600">
            Our team of AI consultants helps organizations leverage cutting-edge technology
            to drive innovation, efficiency, and growth. From strategy to implementation,
            we guide you through every step of your AI journey.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="bg-gray-50 p-6 rounded-lg hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
              <Target className="text-gray-700" size={24} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">AI Strategy</h3>
            <p className="text-sm text-gray-600">
              Develop comprehensive AI roadmaps aligned with your business objectives.
            </p>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="text-gray-700" size={24} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Implementation</h3>
            <p className="text-sm text-gray-600">
              End-to-end AI solution development and deployment support.
            </p>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
              <Users className="text-gray-700" size={24} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Training</h3>
            <p className="text-sm text-gray-600">
              Empower your team with AI literacy and technical skills.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
