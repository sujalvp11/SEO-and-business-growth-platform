import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, 
  BarChart3, 
  Globe, 
  Users, 
  Target, 
  Zap,
  CheckCircle,
  AlertCircle,
  Clock,
  RefreshCw,
  Eye,
  MousePointer,
  DollarSign,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Search,
  Tag,
  FileText,
  Key,
  Link,
  Settings,
  Smartphone,
  Monitor,
  Shield,
  Activity,
  Calendar,
  MessageCircle,
  Mail,
  ArrowRight,
  Star,
  TrendingDown,
  PieChart,
  LineChart
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface SEOScore {
  overall: number;
  pageSpeed: number;
  metaTags: number;
  content: number;
  technical: number;
  mobile: number;
  lastScan: string;
}

interface SocialMetrics {
  platform: string;
  followers: number;
  engagement: number;
  reach: number;
  growth: number;
  bestPost?: {
    content: string;
    engagement: number;
    date: string;
  };
}

interface AdMetrics {
  platform: string;
  impressions: number;
  clicks: number;
  ctr: number;
  cpc: number;
  roas: number;
  spend: number;
}

interface LeadData {
  total: number;
  new: number;
  contacted: number;
  converted: number;
  sources: {
    google: number;
    facebook: number;
    instagram: number;
    youtube: number;
  };
}

const DashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [seoScore, setSeoScore] = useState<SEOScore>({
    overall: 78,
    pageSpeed: 85,
    metaTags: 92,
    content: 75,
    technical: 88,
    mobile: 90,
    lastScan: new Date().toLocaleDateString()
  });
  const [isScanning, setIsScanning] = useState(false);
  const [expandedTools, setExpandedTools] = useState<string[]>([]);
  const { isAuthenticated } = useAuth();

  // Mock data - replace with real API calls
  const [socialMetrics] = useState<SocialMetrics[]>([
    {
      platform: 'Facebook',
      followers: 12450,
      engagement: 8.5,
      reach: 45600,
      growth: 12.3,
      bestPost: {
        content: "Exciting news! Our new product launch...",
        engagement: 234,
        date: "2 days ago"
      }
    },
    {
      platform: 'Instagram',
      followers: 18900,
      engagement: 6.8,
      reach: 32400,
      growth: 18.7
    },
    {
      platform: 'LinkedIn',
      followers: 8900,
      engagement: 4.2,
      reach: 15600,
      growth: 8.9
    },
    {
      platform: 'YouTube',
      followers: 15600,
      engagement: 12.1,
      reach: 89000,
      growth: 25.4
    }
  ]);

  const [adMetrics] = useState<AdMetrics[]>([
    {
      platform: 'Google Ads',
      impressions: 45600,
      clicks: 2340,
      ctr: 5.1,
      cpc: 2.45,
      roas: 4.2,
      spend: 5733
    },
    {
      platform: 'Meta Ads',
      impressions: 32400,
      clicks: 1890,
      ctr: 5.8,
      cpc: 1.89,
      roas: 5.1,
      spend: 3572
    },
    {
      platform: 'LinkedIn Ads',
      impressions: 15600,
      clicks: 890,
      ctr: 5.7,
      cpc: 4.56,
      roas: 3.8,
      spend: 4058
    }
  ]);

  const [leadData] = useState<LeadData>({
    total: 234,
    new: 89,
    contacted: 67,
    converted: 34,
    sources: {
      google: 89,
      facebook: 67,
      instagram: 45,
      youtube: 33
    }
  });

  const toggleTool = (tool: string) => {
    setExpandedTools(prev => 
      prev.includes(tool) 
        ? prev.filter(t => t !== tool)
        : [...prev, tool]
    );
  };

  const handleSEOScan = async () => {
    setIsScanning(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    setSeoScore(prev => ({
      ...prev,
      overall: Math.min(100, prev.overall + Math.floor(Math.random() * 5)),
      lastScan: new Date().toLocaleDateString()
    }));
    setIsScanning(false);
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 90) return 'bg-green-100';
    if (score >= 70) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
          <p className="text-gray-600 mb-6">Please log in to access your dashboard</p>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Business Growth Dashboard</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <Settings className="w-5 h-5" />
              </button>
              <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-white/80 backdrop-blur-sm rounded-xl p-1 mb-6 shadow-sm border border-gray-200">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'seo-tools', label: 'SEO Tools', icon: Search },
            { id: 'analytics', label: 'Analytics', icon: TrendingUp }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'overview' && (
              <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Dashboard Overview</h2>
                <p className="text-gray-600">Content will be added here</p>
              </div>
            )}
            {activeTab === 'seo-tools' && (
              <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">SEO Tools</h2>
                <p className="text-gray-600">Content will be added here</p>
              </div>
            )}
            {activeTab === 'analytics' && (
              <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Analytics</h2>
                <p className="text-gray-600">Content will be added here</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default DashboardPage;
