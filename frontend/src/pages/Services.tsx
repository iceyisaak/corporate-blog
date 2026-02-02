import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Brain, 
  TrendingUp, 
  Users, 
  Target, 
  Code, 
  BarChart3, 
  Shield, 
  Cpu,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  image: string;
}

const services: Service[] = [
  {
    id: 'ai-strategy',
    title: 'AI Strategy Consulting',
    description: 'Develop a comprehensive AI roadmap tailored to your business objectives. We help you identify opportunities, assess readiness, and create a phased implementation plan.',
    icon: <Target className="w-8 h-8" />,
    features: [
      'AI readiness assessment',
      'Use case identification',
      'ROI analysis and forecasting',
      'Technology stack recommendations',
      'Implementation roadmap'
    ],
    image: '/images/services/ai-strategy.jpg'
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning Solutions',
    description: 'Custom ML models designed to solve your specific business challenges. From predictive analytics to natural language processing, we build solutions that deliver results.',
    icon: <Brain className="w-8 h-8" />,
    features: [
      'Predictive modeling',
      'Natural language processing',
      'Computer vision solutions',
      'Recommendation systems',
      'Anomaly detection'
    ],
    image: '/images/services/machine-learning.jpg'
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics & Business Intelligence',
    description: 'Transform your raw data into actionable insights. Our analytics solutions help you make data-driven decisions and uncover hidden opportunities.',
    icon: <BarChart3 className="w-8 h-8" />,
    features: [
      'Data warehouse design',
      'Real-time dashboards',
      'KPI tracking and reporting',
      'Data visualization',
      'Advanced analytics'
    ],
    image: '/images/services/data-analytics.jpg'
  },
  {
    id: 'automation',
    title: 'Process Automation',
    description: 'Streamline operations with intelligent automation. We help you identify repetitive tasks and implement AI-powered solutions to increase efficiency.',
    icon: <Cpu className="w-8 h-8" />,
    features: [
      'Workflow automation',
      'Intelligent document processing',
      'RPA implementation',
      'Chatbot development',
      'Quality assurance automation'
    ],
    image: '/images/services/automation.jpg'
  },
  {
    id: 'implementation',
    title: 'AI Implementation & Integration',
    description: 'End-to-end implementation of AI solutions. We handle everything from model development to deployment, ensuring seamless integration with your existing systems.',
    icon: <Code className="w-8 h-8" />,
    features: [
      'MVP development',
      'System integration',
      'API development',
      'Cloud deployment',
      'Performance optimization'
    ],
    image: '/images/services/implementation.jpg'
  },
  {
    id: 'training',
    title: 'AI Training & Education',
    description: 'Empower your team with AI literacy and technical skills. Our training programs help organizations build internal AI capabilities and foster innovation.',
    icon: <Users className="w-8 h-8" />,
    features: [
      'Executive AI workshops',
      'Technical team training',
      'Data science bootcamps',
      'Custom curriculum development',
      'Ongoing mentorship'
    ],
    image: '/images/services/training.jpg'
  },
  {
    id: 'security',
    title: 'AI Governance & Security',
    description: 'Ensure responsible AI deployment with comprehensive governance frameworks. We help you address ethical concerns, ensure compliance, and manage risks.',
    icon: <Shield className="w-8 h-8" />,
    features: [
      'AI ethics framework',
      'Bias detection and mitigation',
      'Regulatory compliance',
      'Model monitoring',
      'Security best practices'
    ],
    image: '/images/services/security.jpg'
  },
  {
    id: 'growth',
    title: 'AI-Driven Growth Strategy',
    description: 'Leverage AI to drive business growth and competitive advantage. We help you identify growth opportunities and implement AI-powered solutions to capture them.',
    icon: <TrendingUp className="w-8 h-8" />,
    features: [
      'Market analysis',
      'Customer segmentation',
      'Personalization strategies',
      'Revenue optimization',
      'Competitive intelligence'
    ],
    image: '/images/services/growth.jpg'
  }
];

export const Services = () => {
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleImageLoad = (imageSrc: string) => {
    setLoadedImages(prev => new Set(prev).add(imageSrc));
  };

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white py-20 px-4 sm:px-6 lg:px-8 rounded-2xl overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="/images/services/hero-services.jpg" 
            alt="AI Services" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our AI Consulting Services
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Comprehensive AI solutions to transform your business. From strategy to implementation, 
            we guide you through every step of your AI journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/blog"
              className="inline-flex items-center justify-center bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Explore Our Insights
              <ArrowRight size={20} className="ml-2" />
            </Link>
            <a
              href="mailto:contact@aiconsultant.com"
              className="inline-flex items-center justify-center bg-gray-800 text-white border border-gray-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How We Can Help
          </h2>
          <p className="text-lg text-gray-600">
            We offer a comprehensive suite of AI consulting services designed to help businesses 
            at every stage of their AI journey, from initial strategy to full-scale implementation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {services.map((service) => (
            <div 
              key={service.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              <div className="relative h-48 overflow-hidden bg-gray-100">
                <img
                  src={service.image}
                  alt={service.title}
                  className={`w-full h-full object-cover transition-opacity duration-300 ${
                    loadedImages.has(service.image) ? 'opacity-100' : 'opacity-0'
                  }`}
                  onLoad={() => handleImageLoad(service.image)}
                />
                {!loadedImages.has(service.image) && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
                    <div className="animate-pulse w-12 h-12 rounded-full bg-gray-300"></div>
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary-100 rounded-lg text-primary-600">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
                </div>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8 rounded-2xl">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Process
            </h2>
            <p className="text-lg text-gray-600">
              A proven methodology to deliver successful AI projects
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Discovery', desc: 'Understand your business, challenges, and goals' },
              { step: '2', title: 'Strategy', desc: 'Develop a tailored AI roadmap and implementation plan' },
              { step: '3', title: 'Implementation', desc: 'Build and deploy AI solutions with agile methodology' },
              { step: '4', title: 'Optimization', desc: 'Continuously improve and scale your AI capabilities' }
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8 rounded-2xl">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Business with AI?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how our AI consulting services can help you achieve your business objectives. 
            Schedule a free consultation with our experts today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/blog"
              className="inline-flex items-center justify-center bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Read Our Blog
              <ArrowRight size={20} className="ml-2" />
            </Link>
            <a
              href="mailto:contact@aiconsultant.com"
              className="inline-flex items-center justify-center bg-gray-800 text-white border border-gray-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
