import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, 
  Globe, 
  Settings, 
  CheckCircle, 
  ArrowLeft, 
  ArrowRight, 
  Upload,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Users,
  FileText,
  Link,
  MessageCircle,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  ExternalLink
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface BusinessFormData {
  // Step 1: Business Identity & Contact Info
  businessName: string;
  businessLogo: File | null;
  businessCategory: string;
  description: string;
  establishedYear: string;
  numberOfEmployees: string;
  contactPersonName: string;
  businessEmail: string;
  contactNumber: string;
  businessAddress: string;
  
  // Step 2: Online Presence
  websiteUrl: string;
  googleMyBusinessLink: string;
  facebookPageUrl: string;
  instagramProfile: string;
  linkedinPage: string;
  youtubeChannelUrl: string;
  whatsappBusinessNumber: string;
  businessBrochure: File | null;
  
  // Step 3: API & Integration
  googleAccountConnected: boolean;
  metaAccountConnected: boolean;
  sitemapFile: File | null;
  trackingPixels: string;
}

const BusinessListingPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Redirect unauthenticated users to login
  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);
  const [formData, setFormData] = useState<BusinessFormData>({
    businessName: '',
    businessLogo: null,
    businessCategory: '',
    description: '',
    establishedYear: '',
    numberOfEmployees: '',
    contactPersonName: '',
    businessEmail: '',
    contactNumber: '',
    businessAddress: '',
    websiteUrl: '',
    googleMyBusinessLink: '',
    facebookPageUrl: '',
    instagramProfile: '',
    linkedinPage: '',
    youtubeChannelUrl: '',
    whatsappBusinessNumber: '',
    businessBrochure: null,
    googleAccountConnected: false,
    metaAccountConnected: false,
    sitemapFile: null,
    trackingPixels: ''
  });

  const [errors, setErrors] = useState<Partial<BusinessFormData>>({});

  const businessCategories = [
    'Furniture', 'Gym', 'Salon', 'IT Services', 'Restaurant', 'Healthcare',
    'Education', 'Retail', 'Manufacturing', 'Consulting', 'Real Estate',
    'Automotive', 'Beauty & Wellness', 'Technology', 'Finance', 'Other'
  ];

  const employeeRanges = [
    '<5', '5–20', '21–50', '51+'
  ];

  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: currentYear - 1979 }, (_, i) => (currentYear - i).toString());

  const validateStep = (step: number): boolean => {
    const newErrors: Partial<BusinessFormData> = {};

    if (step === 1) {
      if (!formData.businessName.trim()) newErrors.businessName = 'Business name is required';
      if (!formData.businessCategory) newErrors.businessCategory = 'Business category is required';
      if (!formData.description.trim()) newErrors.description = 'Description is required';
      if (!formData.establishedYear) newErrors.establishedYear = 'Established year is required';
      if (!formData.numberOfEmployees) newErrors.numberOfEmployees = 'Number of employees is required';
      if (!formData.contactPersonName.trim()) newErrors.contactPersonName = 'Contact person name is required';
      if (!formData.businessEmail.trim()) newErrors.businessEmail = 'Business email is required';
      if (!formData.contactNumber.trim()) newErrors.contactNumber = 'Contact number is required';
      if (!formData.businessAddress.trim()) newErrors.businessAddress = 'Business address is required';
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (formData.businessEmail && !emailRegex.test(formData.businessEmail)) {
        newErrors.businessEmail = 'Please enter a valid email address';
      }
    }

    if (step === 2) {
      if (!formData.websiteUrl.trim()) newErrors.websiteUrl = 'Website URL is required';
      
      // URL validation
      const urlRegex = /^https?:\/\/.+/;
      if (formData.websiteUrl && !urlRegex.test(formData.websiteUrl)) {
        newErrors.websiteUrl = 'Please enter a valid URL starting with http:// or https://';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof BusinessFormData, value: string | File | null) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleFileUpload = (field: keyof BusinessFormData, file: File | null) => {
    if (file) {
      // File size validation
      const maxSize = field === 'businessLogo' ? 2 * 1024 * 1024 : 5 * 1024 * 1024; // 2MB for logo, 5MB for brochure
      if (file.size > maxSize) {
        alert(`File size must be less than ${field === 'businessLogo' ? '2MB' : '5MB'}`);
        return;
      }
      
      // File type validation
      if (field === 'businessLogo') {
        if (!['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
          alert('Please upload a PNG or JPG image file');
          return;
        }
      } else if (field === 'businessBrochure') {
        if (!['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(file.type)) {
          alert('Please upload a PDF or DOC file');
          return;
        }
      }
    }
    
    handleInputChange(field, file);
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 4));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;

    setIsSubmitting(true);
    
    try {
      // Simulate API call for now
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Show success message
      alert('✅ Business listed successfully! Redirecting to Dashboard...');
      
      // Redirect to dashboard
      navigate('/dashboard');
      
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStepIndicator = () => (
    <div className="mb-6 sm:mb-8">
      <div className="flex items-center justify-center space-x-2 sm:space-x-4 overflow-x-auto pb-2">
        {[1, 2, 3, 4].map((step) => (
          <div key={step} className="flex items-center flex-shrink-0">
            <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 shadow-md ${
              step < currentStep 
                ? 'bg-gradient-to-r from-green-500 to-emerald-600 border-green-600 text-white shadow-lg scale-110' 
                : step === currentStep 
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 border-blue-600 text-white shadow-lg scale-110' 
                : 'bg-white border-gray-300 text-gray-400 shadow-sm'
            }`}>
              {step < currentStep ? (
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              ) : (
                step === 1 ? <Building2 className="w-4 h-4 sm:w-5 sm:h-5" /> :
                step === 2 ? <Globe className="w-4 h-4 sm:w-5 sm:h-5" /> :
                step === 3 ? <Settings className="w-4 h-4 sm:w-5 sm:h-5" /> :
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              )}
            </div>
            {step < 4 && (
              <div className={`w-8 sm:w-16 h-1 mx-1 sm:mx-2 transition-all duration-300 rounded-full ${
                step < currentStep ? 'bg-gradient-to-r from-green-500 to-emerald-600' : 'bg-gray-300'
              }`} />
            )}
          </div>
        ))}
      </div>
      <div className="text-center mt-3 sm:mt-4">
        <p className="text-xs sm:text-sm font-medium text-gray-700 bg-white/70 backdrop-blur-sm rounded-full px-4 py-2 inline-block shadow-sm">
          {currentStep === 1 && 'Business Identity & Contact Info'}
          {currentStep === 2 && 'Online Presence'}
          {currentStep === 3 && 'API & Integration'}
          {currentStep === 4 && 'Complete'}
        </p>
      </div>
    </div>
  );

  const renderStep1 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-4 sm:space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {/* Business Name */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Business Name *
          </label>
          <input
            type="text"
            value={formData.businessName}
            onChange={(e) => handleInputChange('businessName', e.target.value)}
            className={`w-full px-3 sm:px-4 py-2 sm:py-3 border-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm ${
              errors.businessName ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-300 hover:border-blue-400 focus:border-blue-500'
            }`}
            placeholder="Enter your business name"
          />
          {errors.businessName && (
            <p className="mt-1 text-sm text-red-600">{errors.businessName}</p>
          )}
        </div>

        {/* Business Logo */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Business Logo
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 text-center hover:border-blue-400 hover:bg-blue-50/50 transition-all duration-200 bg-gradient-to-br from-gray-50 to-blue-50/30">
            <Upload className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500 mx-auto mb-2" />
            <input
              type="file"
              accept="image/png,image/jpeg,image/jpg"
              onChange={(e) => handleFileUpload('businessLogo', e.target.files?.[0] || null)}
              className="hidden"
              id="businessLogo"
            />
            <label htmlFor="businessLogo" className="cursor-pointer">
              <span className="text-sm text-gray-600">
                {formData.businessLogo ? formData.businessLogo.name : 'Click to upload logo (PNG, JPG, max 2MB)'}
              </span>
            </label>
          </div>
        </div>

        {/* Business Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Business Category / Type *
          </label>
          <select
            value={formData.businessCategory}
            onChange={(e) => handleInputChange('businessCategory', e.target.value)}
            className={`w-full px-3 sm:px-4 py-2 sm:py-3 border-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm ${
              errors.businessCategory ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-300 hover:border-blue-400 focus:border-blue-500'
            }`}
          >
            <option value="">Select category</option>
            {businessCategories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
          {errors.businessCategory && (
            <p className="mt-1 text-sm text-red-600">{errors.businessCategory}</p>
          )}
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description / About *
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            rows={4}
            maxLength={300}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
              errors.description ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Describe your business (max 300 characters)"
          />
          <div className="flex justify-between items-center mt-1">
            {errors.description && (
              <p className="text-sm text-red-600">{errors.description}</p>
            )}
            <span className="text-xs text-gray-500 ml-auto">
              {formData.description.length}/300
            </span>
          </div>
        </div>

        {/* Established Year */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Established Year *
          </label>
          <select
            value={formData.establishedYear}
            onChange={(e) => handleInputChange('establishedYear', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
              errors.establishedYear ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Select year</option>
            {yearOptions.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
          {errors.establishedYear && (
            <p className="mt-1 text-sm text-red-600">{errors.establishedYear}</p>
          )}
        </div>

        {/* Number of Employees */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Number of Employees *
          </label>
          <select
            value={formData.numberOfEmployees}
            onChange={(e) => handleInputChange('numberOfEmployees', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
              errors.numberOfEmployees ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Select range</option>
            {employeeRanges.map(range => (
              <option key={range} value={range}>{range}</option>
            ))}
          </select>
          {errors.numberOfEmployees && (
            <p className="mt-1 text-sm text-red-600">{errors.numberOfEmployees}</p>
          )}
        </div>

        {/* Contact Person Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Contact Person Name *
          </label>
          <input
            type="text"
            value={formData.contactPersonName}
            onChange={(e) => handleInputChange('contactPersonName', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
              errors.contactPersonName ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter contact person name"
          />
          {errors.contactPersonName && (
            <p className="mt-1 text-sm text-red-600">{errors.contactPersonName}</p>
          )}
        </div>

        {/* Business Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Business Email *
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="email"
              value={formData.businessEmail}
              onChange={(e) => handleInputChange('businessEmail', e.target.value)}
              className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                errors.businessEmail ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter business email"
            />
          </div>
          {errors.businessEmail && (
            <p className="mt-1 text-sm text-red-600">{errors.businessEmail}</p>
          )}
        </div>

        {/* Contact Number */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Contact Number *
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="tel"
              value={formData.contactNumber}
              onChange={(e) => handleInputChange('contactNumber', e.target.value)}
              className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                errors.contactNumber ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter contact number"
            />
          </div>
          {errors.contactNumber && (
            <p className="mt-1 text-sm text-red-600">{errors.contactNumber}</p>
          )}
        </div>

        {/* Business Address */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Business Address *
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <textarea
              value={formData.businessAddress}
              onChange={(e) => handleInputChange('businessAddress', e.target.value)}
              rows={3}
              className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                errors.businessAddress ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter full business address"
            />
          </div>
          {errors.businessAddress && (
            <p className="mt-1 text-sm text-red-600">{errors.businessAddress}</p>
          )}
        </div>
      </div>
    </motion.div>
  );

  const renderStep2 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Website URL */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Website URL *
          </label>
          <div className="relative">
            <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="url"
              value={formData.websiteUrl}
              onChange={(e) => handleInputChange('websiteUrl', e.target.value)}
              className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                errors.websiteUrl ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="https://yourwebsite.com"
            />
          </div>
          {errors.websiteUrl && (
            <p className="mt-1 text-sm text-red-600">{errors.websiteUrl}</p>
          )}
        </div>

        {/* Google My Business Link */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Google My Business Link
          </label>
          <div className="relative">
            <ExternalLink className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="url"
              value={formData.googleMyBusinessLink}
              onChange={(e) => handleInputChange('googleMyBusinessLink', e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Google My Business URL"
            />
          </div>
        </div>

        {/* Facebook Page URL */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Facebook Page URL
          </label>
          <div className="relative">
            <Facebook className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-600 w-5 h-5" />
            <input
              type="url"
              value={formData.facebookPageUrl}
              onChange={(e) => handleInputChange('facebookPageUrl', e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Facebook page URL"
            />
          </div>
        </div>

        {/* Instagram Profile */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Instagram Profile
          </label>
          <div className="relative">
            <Instagram className="absolute left-3 top-1/2 transform -translate-y-1/2 text-pink-600 w-5 h-5" />
            <input
              type="text"
              value={formData.instagramProfile}
              onChange={(e) => handleInputChange('instagramProfile', e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="@username or profile URL"
            />
          </div>
        </div>

        {/* LinkedIn Page */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            LinkedIn Page
          </label>
          <div className="relative">
            <Linkedin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-700 w-5 h-5" />
            <input
              type="url"
              value={formData.linkedinPage}
              onChange={(e) => handleInputChange('linkedinPage', e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="LinkedIn company page URL"
            />
          </div>
        </div>

        {/* YouTube Channel URL */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            YouTube Channel URL
          </label>
          <div className="relative">
            <Youtube className="absolute left-3 top-1/2 transform -translate-y-1/2 text-red-600 w-5 h-5" />
            <input
              type="url"
              value={formData.youtubeChannelUrl}
              onChange={(e) => handleInputChange('youtubeChannelUrl', e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="YouTube channel URL"
            />
          </div>
        </div>

        {/* WhatsApp Business Number */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            WhatsApp Business Number
          </label>
          <div className="relative">
            <MessageCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-600 w-5 h-5" />
            <input
              type="tel"
              value={formData.whatsappBusinessNumber}
              onChange={(e) => handleInputChange('whatsappBusinessNumber', e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="WhatsApp business number"
            />
          </div>
        </div>

        {/* Business Brochure */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Upload Business Brochure
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors duration-200">
            <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => handleFileUpload('businessBrochure', e.target.files?.[0] || null)}
              className="hidden"
              id="businessBrochure"
            />
            <label htmlFor="businessBrochure" className="cursor-pointer">
              <span className="text-sm text-gray-600">
                {formData.businessBrochure ? formData.businessBrochure.name : 'Click to upload brochure (PDF or DOC, max 5MB)'}
              </span>
            </label>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const renderStep3 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Connect Google Account */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Connect Google Account
          </label>
          <button
            type="button"
            onClick={() => handleInputChange('googleAccountConnected', !formData.googleAccountConnected)}
            className={`w-full px-4 py-3 border rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 ${
              formData.googleAccountConnected
                ? 'bg-green-50 border-green-500 text-green-700'
                : 'bg-gray-50 border-gray-300 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <ExternalLink className="w-5 h-5" />
            <span>
              {formData.googleAccountConnected ? 'Connected' : 'Connect Google Account'}
            </span>
          </button>
          <p className="text-xs text-gray-500 mt-1">
            Connect Google Search Console & Ads
          </p>
        </div>

        {/* Connect Meta Account */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Connect Meta Account
          </label>
          <button
            type="button"
            onClick={() => handleInputChange('metaAccountConnected', !formData.metaAccountConnected)}
            className={`w-full px-4 py-3 border rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 ${
              formData.metaAccountConnected
                ? 'bg-green-50 border-green-500 text-green-700'
                : 'bg-gray-50 border-gray-300 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Facebook className="w-5 h-5" />
            <span>
              {formData.metaAccountConnected ? 'Connected' : 'Connect Meta Account'}
            </span>
          </button>
          <p className="text-xs text-gray-500 mt-1">
            Connect Meta Ads & Business Manager
          </p>
        </div>

        {/* Upload Sitemap */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Upload Sitemap
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-400 transition-colors duration-200">
            <input
              type="file"
              accept=".xml"
              onChange={(e) => handleFileUpload('sitemapFile', e.target.files?.[0] || null)}
              className="hidden"
              id="sitemapFile"
            />
            <label htmlFor="sitemapFile" className="cursor-pointer">
              <span className="text-sm text-gray-600">
                {formData.sitemapFile ? formData.sitemapFile.name : 'Upload XML sitemap'}
              </span>
            </label>
          </div>
        </div>

        {/* Tracking Pixels */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Add Tracking Pixels
          </label>
          <textarea
            value={formData.trackingPixels}
            onChange={(e) => handleInputChange('trackingPixels', e.target.value)}
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            placeholder="Google Tag Manager ID, Facebook Pixel Code, etc."
          />
          <p className="text-xs text-gray-500 mt-1">
            Add your tracking codes for analytics
          </p>
        </div>
      </div>
    </motion.div>
  );

  const renderStep4 = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-8 sm:py-12"
    >
      <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-lg">
        <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 text-green-600" />
      </div>
      <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-3 sm:mb-4">
        Ready to Submit!
      </h3>
      <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 max-w-md mx-auto px-4">
        Review your business information and click submit to complete your listing. 
        You'll be redirected to your personalized dashboard with SEO tools enabled.
      </p>
      
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4 sm:p-6 max-w-md mx-auto text-left border border-blue-200/50 shadow-lg">
        <h4 className="font-medium text-gray-900 mb-3 text-center">Summary:</h4>
        <div className="space-y-2 text-xs sm:text-sm text-gray-700">
          <div className="flex justify-between items-center py-2 border-b border-blue-200/30">
            <span className="font-medium text-blue-700">Business:</span>
            <span className="text-gray-800">{formData.businessName}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-blue-200/30">
            <span className="font-medium text-blue-700">Category:</span>
            <span className="text-gray-800">{formData.businessCategory}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-blue-200/30">
            <span className="font-medium text-blue-700">Website:</span>
            <span className="text-gray-800 truncate max-w-[150px]">{formData.websiteUrl}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="font-medium text-blue-700">Contact:</span>
            <span className="text-gray-800">{formData.contactPersonName}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-4 sm:py-6 lg:py-8 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-purple-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-indigo-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-10 w-28 h-28 bg-blue-200/20 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-4xl mx-auto px-3 sm:px-4 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4 sm:mb-6 shadow-lg">
            <Building2 className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-2 sm:mb-3">
            List Your Business
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Get discovered online with our comprehensive business listing platform
          </p>
        </div>

        {/* Progress Indicator */}
        {renderStepIndicator()}

        {/* Form Container */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 p-4 sm:p-6 lg:p-8">
          <AnimatePresence mode="wait">
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
            {currentStep === 4 && renderStep4()}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 sm:mt-8 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`flex items-center space-x-2 px-4 sm:px-6 py-2 sm:py-3 rounded-lg border-2 transition-all duration-200 ${
                currentStep === 1
                  ? 'border-gray-200 text-gray-400 cursor-not-allowed bg-gray-100'
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 hover:shadow-md'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm sm:text-base">Back</span>
            </button>

            <div className="flex space-x-2 sm:space-x-3">
              {currentStep < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="flex items-center space-x-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  <span className="text-sm sm:text-base">Next</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="flex items-center space-x-2 px-6 sm:px-8 py-2 sm:py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span className="text-sm sm:text-base">Submitting...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-sm sm:text-base">Submit & Analyze</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-40 md:hidden">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-110">
          <div className="text-xs font-medium text-center">
            <div className="w-2 h-2 bg-white rounded-full mx-auto mb-1"></div>
            Step {currentStep}/4
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessListingPage;
