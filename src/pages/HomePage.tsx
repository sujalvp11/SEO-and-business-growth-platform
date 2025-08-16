import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ChevronLeft,
  ChevronRight,
  Star,
  PlayCircle,
  ArrowRight,
  List
} from 'lucide-react';
import Button from '../components/Common/Button';
import AuthModal from '../components/Auth/AuthModal';
import { useAuth } from '../contexts/AuthContext';
import TypewriterEffect from '../components/TypewriterEffect';

const HomePage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>('login');
  const { isAuthenticated } = useAuth();

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Marketing Director',
      company: 'TechStart Inc.',
      content: 'GrowthSEO helped us increase our organic traffic by 300% in just 6 months. The AI-powered insights are game-changing.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      name: 'Michael Chen',
      role: 'Founder',
      company: 'EcoCommerce',
      content: 'The lead generation tools are incredible. We\'ve seen a 250% increase in qualified leads since switching to GrowthSEO.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Digital Strategist',
      company: 'Local Business Co.',
      content: 'The social media management features saved us 20 hours per week. The ROI has been phenomenal.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150'
    }
  ];

  const stats = [
    { value: '10K+', label: 'Active Users' },
    { value: '500M+', label: 'Keywords Tracked' },
    { value: '98%', label: 'Uptime' },
    { value: '24/7', label: 'Support' }
  ];

  // Toolkit tabs and images
  const toolkits = [
    {
      name: 'Traffic & Market',
      image:
        'https://images.pexels.com/photos/6476587/pexels-photo-6476587.jpeg?auto=compress&cs=tinysrgb&w=1600',
      points: [
        'Analyze traffic channels and sources',
        'Discover market trends and opportunities'
      ]
    },
    {
      name: 'SEO',
      image:
        'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=1600',
      points: [
        'Keyword research with AI insights',
        'Technical audits and rank tracking'
      ]
    },
    {
      name: 'Local',
      image:
        'https://images.pexels.com/photos/1089438/pexels-photo-1089438.jpeg?auto=compress&cs=tinysrgb&w=1600',
      points: ['Manage local listings', 'Track map pack rankings']
    },
    {
      name: 'Content',
      image:
        'https://images.pexels.com/photos/6476808/pexels-photo-6476808.jpeg?auto=compress&cs=tinysrgb&w=1600',
      points: ['Plan topics and briefs', 'Optimize on-page SEO']
    },
    {
      name: 'AI',
      image:
        'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1600',
      points: ['Smart recommendations', 'Automated insights']
    },
    {
      name: 'Social',
      image:
        'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1600',
      points: ['Schedule posts', 'Measure engagement']
    },
    {
      name: 'Advertising',
      image:
        'https://images.pexels.com/photos/6476584/pexels-photo-6476584.jpeg?auto=compress&cs=tinysrgb&w=1600',
      points: ['Optimize ad spend', 'Boost conversions']
    }
  ];

  const seoTools = [
    { 
      title: 'Meta Generator', 
      description: 'Create SEO-optimized meta tags', 
      icon: '🏷️',
      color: 'from-yellow-400 to-orange-500'
    },
    { 
      title: 'Keyword Tool', 
      description: 'Find high-value keywords', 
      icon: '🔍',
      color: 'from-blue-400 to-blue-600'
    },
    { 
      title: 'Backlink Checker', 
      description: 'Analyze your link profile', 
      icon: '🔗',
      color: 'from-gray-400 to-gray-600'
    },
    { 
      title: 'Tech SEO Audit', 
      description: 'Complete technical analysis', 
      icon: '⚙️',
      color: 'from-purple-400 to-purple-600'
    }
  ];



  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % toolkits.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [toolkits.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % toolkits.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + toolkits.length) % toolkits.length);
  };

  const handleDemoClick = () => {
    setIsPlaying(true);
    // Simulate demo video play
    setTimeout(() => setIsPlaying(false), 3000);
  };

  const handleAuthClick = (mode: 'login' | 'signup') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleListBusinessClick = () => {
    console.log('List Your Business button clicked!');
    if (isAuthenticated) {
      // User is logged in, redirect to business listing page
      console.log('Redirecting to business listing page...');
      // Here you would typically navigate to the business listing page
    } else {
      // User is not logged in, show auth modal
      console.log('Opening authentication modal...');
      setAuthModalMode('login');
      setIsAuthModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Grow Your Business with{' '}
              <TypewriterEffect 
                words={['AI-Powered SEO', 'Smart Analytics', 'Growth Marketing', 'Digital Success']}
                className="text-4xl md:text-6xl font-bold"
                speed={80}
                delay={3000}
              />
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Drive more traffic, generate quality leads, and boost your online visibility with our comprehensive SEO and growth platform designed for modern businesses.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 max-w-2xl mx-auto" id="get-started">
              <Button 
                size="lg" 
                className="w-full sm:w-auto text-base sm:text-lg px-8 py-4"
                onClick={handleListBusinessClick}
              >
                <List className="mr-2 w-5 h-5" />
                List Your Business
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full sm:w-auto text-base sm:text-lg px-8 py-4"
                onClick={handleDemoClick}
              >
                <PlayCircle className="mr-2 w-5 h-5" />
                {isPlaying ? 'Playing...' : 'Watch Demo'}
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-3xl mx-auto">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl backdrop-blur-sm"
                >
                  <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Toolkit Carousel Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Toolkits for every task
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Everything you need to optimize, track, and grow your online presence in one comprehensive platform.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {toolkits.map((category, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`px-5 py-2 rounded-full font-medium transition-all duration-200 border ${
                  index === currentSlide
                    ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900 border-gray-900 dark:border-white'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-500'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Toolkit Carousel - image focused */}
          <div className="relative">
            <div className="overflow-hidden">
              <motion.div
                className="flex gap-6 transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {toolkits.map((item, idx) => (
                  <div key={idx} className="w-full flex-shrink-0">
                    <div className="grid md:grid-cols-2 gap-8 items-center bg-gradient-to-r from-blue-50 to-green-50 dark:from-gray-800 dark:to-gray-700 p-6 md:p-10 rounded-2xl">
                      <div className="order-2 md:order-1">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{item.name}</h3>
                        <ul className="space-y-3 text-gray-700 dark:text-gray-300 mb-6">
                          {item.points.map((p, i) => (
                            <li key={i} className="flex items-start"><span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></span>{p}</li>
                          ))}
                        </ul>
                        <Button>
                          Learn More
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </div>
                      <div className="order-1 md:order-2">
                        <img src={item.image} alt={item.name} className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg" />
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 z-10"
              aria-label="Previous toolkit"
              title="Previous toolkit"
            >
              <ChevronLeft className="w-6 h-6 text-gray-900 dark:text-gray-100" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 z-10"
              aria-label="Next toolkit"
              title="Next toolkit"
            >
              <ChevronRight className="w-6 h-6 text-gray-900 dark:text-gray-100" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {toolkits.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  index === currentSlide
                    ? 'bg-gray-900 dark:bg-white'
                    : 'bg-gray-300 dark:bg-gray-600'
                }`}
                aria-label={`Go to toolkit ${index + 1}`}
                title={`Go to toolkit ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SEO Tools Demo */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Try Our SEO Tools
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Get instant insights about your website's SEO performance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {seoTools.map((tool, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 border border-gray-100 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500"
              >
                <div className={`text-3xl mb-4 w-16 h-16 bg-gradient-to-r ${tool.color} rounded-xl flex items-center justify-center text-white text-2xl`}>
                  {tool.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {tool.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {tool.description}
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  Try Now
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Join thousands of businesses growing with GrowthSEO
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-blue-50 to-green-50 dark:from-gray-800 dark:to-gray-700 p-6 rounded-xl border border-blue-100 dark:border-gray-600"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authModalMode}
      />

      {/* Floating Action Button for Mobile */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.3 }}
        className="fixed bottom-6 right-6 z-40 md:hidden bg-gradient-to-r from-blue-600 to-green-500 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-110"
        onClick={() => handleAuthClick('signup')}
        aria-label="Get Started"
      >
        <ArrowRight className="w-6 h-6" />
      </motion.button>
    </div>
  );
};

export default HomePage;
