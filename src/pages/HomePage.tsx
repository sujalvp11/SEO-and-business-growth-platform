import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft,
  ChevronRight,
  Star,
  PlayCircle,
  ArrowRight,
  List,
  Search,
  TrendingUp,
  Users,
  Target,
  Zap,
  Shield,
  BarChart3,
  Globe,
  Smartphone,
  Monitor,
  Rocket,
  CheckCircle,
  ArrowUpRight,
  Bot
} from 'lucide-react';
import Button from '../components/Common/Button';
import AuthModal from '../components/Auth/AuthModal';
import { useAuth } from '../contexts/AuthContext';
import TypewriterEffect from '../components/TypewriterEffect';
import Footer from '../components/Layout/Footer';

const HomePage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>('login');
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const toolkits = [
    {
      title: 'Traffic & Market',
      icon: BarChart3,
      color: 'from-blue-500 to-blue-600',
      description: 'Analyze traffic patterns and market opportunities',
      features: [
        'Traffic channel analysis',
        'Market trend insights',
        'Competitive benchmarking',
        'Source & destination tracking'
      ],
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1600',
      metrics: {
        primary: { value: '2.4M', label: 'Monthly Visits' },
        secondary: [
          { value: '45%', label: 'Organic Traffic', color: 'text-blue-600' },
          { value: '32%', label: 'Direct Traffic', color: 'text-green-600' },
          { value: '23%', label: 'Referral Traffic', color: 'text-purple-600' }
        ]
      }
    },
    {
      title: 'SEO',
      icon: Zap,
      color: 'from-primary-500 to-purple-600',
      description: 'Comprehensive SEO tools and insights',
      features: [
        'AI-powered keyword research',
        'Backlink analysis',
        'Technical audits',
        'Ranking tracking'
      ],
      image: 'https://images.pexels.com/photos/6476587/pexels-photo-6476587.jpeg?auto=compress&cs=tinysrgb&w=1600',
      metrics: {
        primary: { value: '8.96%', label: 'Visibility Score' },
        secondary: [
          { value: '61%', label: 'Keyword Volume', color: 'text-blue-600' },
          { value: '98%', label: 'Site Performance', color: 'text-green-600' },
          { value: '82%', label: 'Internal Linking', color: 'text-purple-600' }
        ]
      }
    },
    {
      title: 'Local',
      icon: Target,
      color: 'from-green-500 to-green-600',
      description: 'Local SEO and business optimization',
      features: [
        'Google Business Profile',
        'Local keyword tracking',
        'Review management',
        'Map optimization'
      ],
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1600',
      metrics: {
        primary: { value: '257', label: 'Total Reviews' },
        secondary: [
          { value: '4.8★', label: 'Average Rating', color: 'text-yellow-600' },
          { value: '145+', label: 'Monthly Interactions', color: 'text-green-600' },
          { value: '5.82', label: 'Local Score', color: 'text-blue-600' }
        ]
      }
    },
    {
      title: 'Content',
      icon: BarChart3,
      color: 'from-yellow-500 to-orange-600',
      description: 'Content creation and optimization',
      features: [
        'Content calendar',
        'SEO optimization',
        'Performance tracking',
        'Topic research'
      ],
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1600',
      metrics: {
        primary: { value: '156', label: 'Published Articles' },
        secondary: [
          { value: '89%', label: 'Engagement Rate', color: 'text-green-600' },
          { value: '2.3K', label: 'Monthly Views', color: 'text-blue-600' },
          { value: '67%', label: 'SEO Score', color: 'text-purple-600' }
        ]
      }
    },
    {
      title: 'AI',
      icon: Zap,
      color: 'from-indigo-500 to-purple-600',
      description: 'AI-powered insights and automation',
      features: [
        'Predictive analytics',
        'Smart recommendations',
        'Automated reporting',
        'Intelligent insights'
      ],
      image: 'https://images.pexels.com/photos/6476587/pexels-photo-6476587.jpeg?auto=compress&cs=tinysrgb&w=1600',
      metrics: {
        primary: { value: '94%', label: 'AI Accuracy' },
        secondary: [
          { value: '3.2x', label: 'Faster Analysis', color: 'text-green-600' },
          { value: '87%', label: 'Prediction Rate', color: 'text-blue-600' },
          { value: '2.1K', label: 'Insights Generated', color: 'text-purple-600' }
        ]
      }
    },
    {
      title: 'Social',
      icon: Users,
      color: 'from-pink-500 to-red-600',
      description: 'Social media management and analytics',
      features: [
        'Multi-platform posting',
        'Engagement tracking',
        'Content scheduling',
        'Audience insights'
      ],
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1600',
      metrics: {
        primary: { value: '12.4K', label: 'Followers' },
        secondary: [
          { value: '6.2%', label: 'Engagement Rate', color: 'text-green-600' },
          { value: '89', label: 'Posts This Month', color: 'text-blue-600' },
          { value: '2.1K', label: 'Monthly Reach', color: 'text-purple-600' }
        ]
      }
    },
    {
      title: 'Advertising',
      icon: TrendingUp,
      color: 'from-red-500 to-pink-600',
      description: 'PPC and advertising optimization',
      features: [
        'Campaign management',
        'ROI tracking',
        'A/B testing',
        'Budget optimization'
      ],
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1600',
      metrics: {
        primary: { value: '3.2x', label: 'ROI Increase' },
        secondary: [
          { value: '45%', label: 'Cost Reduction', color: 'text-green-600' },
          { value: '2.8x', label: 'Conversion Rate', color: 'text-blue-600' },
          { value: '78%', label: 'Quality Score', color: 'text-purple-600' }
        ]
      }
    }
  ];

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
    { value: '-+', label: 'Active Users', icon: Users },
    { value: '500M+', label: 'Keywords Tracked', icon: Search },
    { value: '98%', label: 'Uptime', icon: Shield },
    { value: '24/7', label: 'Support', icon: Target }
  ];

  const features = [
    {
      title: 'AI-Powered SEO Analysis',
      description: 'Get intelligent insights and recommendations to optimize your website for search engines with our advanced AI technology.',
      icon: Zap,
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1600',
      benefits: ['Real-time keyword tracking', 'Automated technical audits', 'Competitive analysis', 'Content optimization suggestions']
    },
    {
      title: 'Comprehensive Analytics Dashboard',
      description: 'Monitor your website performance with detailed analytics, traffic insights, and conversion tracking in one unified dashboard.',
      icon: BarChart3,
      image: 'https://images.pexels.com/photos/6476587/pexels-photo-6476587.jpeg?auto=compress&cs=tinysrgb&w=1600',
      benefits: ['Traffic source analysis', 'Conversion funnel tracking', 'ROI measurement', 'Custom reporting']
    },
    {
      title: 'Multi-Platform Social Management',
      description: 'Manage all your social media accounts from one platform with advanced scheduling, analytics, and engagement tools.',
      icon: Globe,
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1600',
      benefits: ['Cross-platform posting', 'Engagement analytics', 'Content calendar', 'Automated responses']
    }
  ];

  const seoTools = [
    { 
      title: 'Meta Generator', 
      description: 'Create SEO-optimized meta tags that drive clicks and improve rankings', 
      icon: '🏷️',
      color: 'from-yellow-400 to-orange-500',
      features: ['Character count optimization', 'Keyword integration', 'Preview testing']
    },
    { 
      title: 'Keyword Research', 
      description: 'Discover high-value keywords with search volume and difficulty analysis', 
      icon: '🔍',
      color: 'from-blue-400 to-blue-600',
      features: ['Search volume data', 'Competition analysis', 'Long-tail suggestions']
    },
    { 
      title: 'Backlink Checker', 
      description: 'Analyze your link profile and identify link building opportunities', 
      icon: '🔗',
      color: 'from-purple-400 to-purple-600',
      features: ['Domain authority scoring', 'Toxic link detection', 'Link building suggestions']
    },
    { 
      title: 'Technical SEO Audit', 
      description: 'Complete technical analysis to identify and fix SEO issues', 
      icon: '⚙️',
      color: 'from-green-400 to-green-600',
      features: ['Page speed analysis', 'Mobile optimization', 'Schema markup validation']
    }
  ];



  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % toolkits.length);
    }, 8000);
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
    setTimeout(() => setIsPlaying(false), 3000);
  };

  const handleAuthClick = (mode: 'login' | 'signup') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleListBusinessClick = () => {
    if (isAuthenticated) {
      navigate('/list-business');
    } else {
      setAuthModalMode('login');
      setIsAuthModalOpen(true);
    }
  };

  const toggleChatbot = () => {
    setIsChatbotOpen(!isChatbotOpen);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-600/5 to-purple-600/5"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 xl:py-32 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center px-3 sm:px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-6 sm:mb-8 border border-gray-200/50 dark:border-gray-700/50"
            >
              <Rocket className="w-3 h-3 sm:w-4 sm:h-4 mr-2 text-primary-600" />
              <span className="hidden sm:inline">Trusted by 10,000+ businesses worldwide</span>
              <span className="sm:hidden">10,000+ businesses trust us</span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 dark:text-white mb-6 sm:mb-8 leading-tight px-2">
              Transform Your Business with{' '}
              <span className="bg-gradient-to-r from-primary-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                <TypewriterEffect 
                  words={['AI-Powered SEO', 'Smart Analytics', 'Growth Marketing', 'Digital Success']}
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold"
                  speed={80}
                  delay={3000}
                />
              </span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 sm:mb-12 max-w-4xl mx-auto leading-relaxed px-4">
              Drive more traffic, generate quality leads, and boost your online visibility with our comprehensive SEO and growth platform designed for modern businesses.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-12 sm:mb-16 max-w-2xl mx-auto px-4">
              <Button 
                size="lg" 
                className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-10 py-4 sm:py-5 shadow-2xl hover:shadow-primary-500/25"
                onClick={handleListBusinessClick}
              >
                <List className="mr-2 sm:mr-3 w-5 h-5 sm:w-6 sm:h-6" />
                List Your Business
                <ArrowRight className="ml-2 sm:ml-3 w-5 h-5 sm:w-6 sm:h-6" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-10 py-4 sm:py-5 border-2"
                onClick={handleDemoClick}
              >
                <PlayCircle className="mr-2 sm:mr-3 w-5 h-5 sm:w-6 sm:h-6" />
                {isPlaying ? 'Playing...' : 'Watch Demo'}
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 max-w-4xl mx-auto px-4">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    className="text-center p-4 sm:p-6 bg-white/60 dark:bg-gray-800/60 rounded-xl sm:rounded-2xl backdrop-blur-sm border border-white/20 dark:border-gray-700/20 hover:bg-white/80 dark:hover:bg-gray-800/80 transition-all duration-300"
                  >
                    <IconComponent className="w-6 h-6 sm:w-8 sm:h-8 text-primary-600 mx-auto mb-2 sm:mb-3" />
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-1 sm:mb-2">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-medium">
                      {stat.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>



      {/* Toolkits for Every Task Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sm:mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
            >
              Toolkits for Every Task
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto px-4"
            >
              Comprehensive tools designed for every aspect of your digital growth
            </motion.p>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
            {toolkits.map((toolkit, index) => (
              <motion.button
                key={toolkit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => setCurrentSlide(index)}
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm sm:text-base font-medium transition-all duration-300 ${
                  currentSlide === index
                    ? 'bg-primary-600 text-white shadow-lg scale-105' 
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 hover:scale-105'
                }`}
              >
                {toolkit.title}
              </motion.button>
            ))}
          </div>

          {/* Single Slide Display */}
          <div className="relative max-w-5xl mx-auto">
            {/* Navigation Arrows */}
            <button 
              onClick={prevSlide}
              className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-300 hover:scale-110 border border-gray-200 dark:border-gray-600"
              aria-label="Previous toolkit"
              title="Previous toolkit"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
            
            <button 
              onClick={nextSlide}
              className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-300 hover:scale-110 border border-gray-200 dark:border-gray-600"
              aria-label="Next toolkit"
              title="Next toolkit"
            >
              <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>

            {/* Slide Container */}
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="flex flex-col lg:flex-row">
                {/* Content Side */}
                <div className="flex-1 p-6 sm:p-8 lg:p-12">
                  <div className="flex items-center mb-6">
                    <div className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r ${toolkits[currentSlide].color} rounded-xl sm:rounded-2xl flex items-center justify-center mr-4`}>
                      {(() => {
                        const IconComponent = toolkits[currentSlide].icon;
                        return <IconComponent className="w-6 h-6 sm:w-8 sm:h-8 text-white" />;
                      })()}
                    </div>
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                      {toolkits[currentSlide].title}
                    </h3>
                  </div>
                  
                  <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
                    {toolkits[currentSlide].description}
                  </p>
                  
                  <div className="grid sm:grid-cols-2 gap-6 mb-8">
                    <div>
                      <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">Key Features</h4>
                      <ul className="space-y-3">
                        {toolkits[currentSlide].features.map((feature, idx) => (
                          <li key={idx} className="flex items-start text-gray-700">
                            <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                            <span className="text-base sm:text-lg">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">Performance Metrics</h4>
                      <div className="space-y-4">
                        <div className="text-center p-4 bg-gray-50 rounded-xl">
                          <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-1">
                            {toolkits[currentSlide].metrics.primary.value}
                          </div>
                          <div className="text-sm sm:text-base text-gray-600">
                            {toolkits[currentSlide].metrics.primary.label}
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {toolkits[currentSlide].metrics.secondary.map((metric, idx) => (
                            <div key={idx} className="text-center p-2 bg-gray-50 rounded-lg">
                              <div className={`text-lg sm:text-xl font-bold ${metric.color} mb-1`}>
                                {metric.value}
                              </div>
                              <div className="text-xs sm:text-sm text-gray-600">
                                {metric.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <Button className="w-full sm:w-auto">
                    Try {toolkits[currentSlide].title}
                    <ArrowUpRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>

                {/* Image Side */}
                <div className="flex-1 lg:w-96">
                  <div className="relative h-64 sm:h-80 lg:h-full">
                    <img 
                      src={toolkits[currentSlide].image} 
                      alt={toolkits[currentSlide].title} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Slide Indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {toolkits.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                    currentSlide === index 
                      ? 'bg-primary-600 scale-125' 
                      : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Before-Listing Prompt */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-blue-200/50">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Zap className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              🚀 Unlock Full SEO Tools & Analytics
            </h2>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              To access comprehensive SEO tools, ad analytics, and social media insights, 
              list your business first and get a complete growth platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleListBusinessClick}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl font-semibold text-lg"
              >
                List Your Business Now
              </button>
              <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-all duration-200 font-semibold text-lg">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Tools Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sm:mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
            >
              Powerful SEO Tools
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto px-4"
            >
              Get instant insights about your website's SEO performance with our advanced tools
            </motion.p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {seoTools.map((tool, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500 transform hover:-translate-y-2"
              >
                <div className={`text-3xl sm:text-4xl mb-4 sm:mb-6 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r ${tool.color} rounded-xl sm:rounded-2xl flex items-center justify-center text-white text-2xl sm:text-3xl group-hover:scale-110 transition-transform duration-300`}>
                  {tool.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3">
                  {tool.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-4 sm:mb-6 leading-relaxed">
                  {tool.description}
                </p>
                <ul className="space-y-1 sm:space-y-2 mb-4 sm:mb-6">
                  {tool.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                      <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" size="sm" className="w-full group-hover:bg-primary-600 group-hover:text-white group-hover:border-primary-600">
                  Try Now
                  <ArrowUpRight className="ml-2 w-4 h-4" />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sm:mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
            >
              What Our Customers Say
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto px-4"
            >
              Join thousands of businesses growing with Exploriza
            </motion.p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-center mb-4 sm:mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-sm sm:text-base lg:text-lg text-gray-700 dark:text-gray-300 mb-6 sm:mb-8 italic leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full mr-3 sm:mr-4 object-cover"
                  />
                  <div>
                    <div className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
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

      {/* Chatbot Modal */}
      {isChatbotOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop with blur */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={toggleChatbot}
          ></div>
          
          {/* Chatbot Container - Mobile-like format */}
          <div className="relative w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl h-[80vh] max-h-[700px] bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-600">
            {/* Header - Mobile app style */}
            <div className="flex items-center justify-between p-4 sm:p-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
              <div className="flex items-center">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center mr-3">
                  <Bot className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold">AI Assistant</h3>
                  <p className="text-xs sm:text-sm text-purple-100">Online • Ready to help</p>
                </div>
              </div>
              <button
                onClick={toggleChatbot}
                className="p-2 hover:bg-white/20 rounded-full transition-colors bg-white/10 backdrop-blur-sm"
                aria-label="Close chatbot"
                title="Close chatbot"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {/* Chatbot Content - Botpress Integration */}
            <div className="flex-1 h-full overflow-hidden bg-gray-50 dark:bg-gray-900">
              <iframe
                src="https://cdn.botpress.cloud/webchat/v3.1/shareable.html?configUrl=https://files.bpcontent.cloud/2025/07/20/20/20250720205412-U1CHJOZS.json"
                className="w-full h-full border-0"
                title="AI Assistant Chatbot"
                allow="microphone; camera; geolocation"
              />
            </div>
            
            {/* Mobile-like bottom indicator */}
            <div className="h-1 bg-gradient-to-r from-purple-600 to-pink-600"></div>
          </div>
        </div>
      )}



      {/* Footer - Only visible on HomePage */}
      <Footer />

      {/* Floating Chatbot Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 0.3 }}
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-blue-600 via-green-600 to-gray-800 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-110"
        onClick={toggleChatbot}
        aria-label="Open AI Assistant"
        title="Open AI Assistant"
      >
        <Bot className="w-6 h-6" />
      </motion.button>
    </div>
  );
};

export default HomePage;
