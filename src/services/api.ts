// API service for business listing and other operations

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

export interface BusinessListingData {
  // Step 1: Business Identity & Contact Info
  businessName: string;
  businessLogo?: File;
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
  googleMyBusinessLink?: string;
  facebookPageUrl?: string;
  instagramProfile?: string;
  linkedinPage?: string;
  youtubeChannelUrl?: string;
  whatsappBusinessNumber?: string;
  businessBrochure?: File;
  
  // Step 3: API & Integration
  googleAccountConnected: boolean;
  metaAccountConnected: boolean;
  sitemapFile?: File;
  trackingPixels?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const url = `${API_BASE_URL}${endpoint}`;
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      };
    }
  }

  // Submit business listing
  async submitBusinessListing(data: BusinessListingData): Promise<ApiResponse<{ businessId: string }>> {
    // Convert FormData for file uploads
    const formData = new FormData();
    
    // Add all text fields
    Object.entries(data).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        if (value instanceof File) {
          formData.append(key, value);
        } else if (typeof value === 'boolean') {
          formData.append(key, value.toString());
        } else {
          formData.append(key, value);
        }
      }
    });

    return this.request<{ businessId: string }>('/businesses', {
      method: 'POST',
      body: formData,
      headers: {
        // Remove Content-Type for FormData
      },
    });
  }

  // Get business categories
  async getBusinessCategories(): Promise<ApiResponse<string[]>> {
    return this.request<string[]>('/businesses/categories');
  }

  // Get business by ID
  async getBusiness(businessId: string): Promise<ApiResponse<BusinessListingData>> {
    return this.request<BusinessListingData>(`/businesses/${businessId}`);
  }

  // Update business listing
  async updateBusiness(
    businessId: string,
    data: Partial<BusinessListingData>
  ): Promise<ApiResponse<{ businessId: string }>> {
    return this.request<{ businessId: string }>(`/businesses/${businessId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Delete business listing
  async deleteBusiness(businessId: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/businesses/${businessId}`, {
      method: 'DELETE',
    });
  }

  // Search businesses
  async searchBusinesses(query: string): Promise<ApiResponse<BusinessListingData[]>> {
    return this.request<BusinessListingData[]>(`/businesses/search?q=${encodeURIComponent(query)}`);
  }

  // Get user's businesses
  async getUserBusinesses(): Promise<ApiResponse<BusinessListingData[]>> {
    return this.request<BusinessListingData[]>('/user/businesses');
  }

  // Connect Google account
  async connectGoogleAccount(): Promise<ApiResponse<{ connected: boolean }>> {
    return this.request<{ connected: boolean }>('/integrations/google/connect', {
      method: 'POST',
    });
  }

  // Connect Meta account
  async connectMetaAccount(): Promise<ApiResponse<{ connected: boolean }>> {
    return this.request<{ connected: boolean }>('/integrations/meta/connect', {
      method: 'POST',
    });
  }

  // Upload file
  async uploadFile(file: File, type: 'logo' | 'brochure' | 'sitemap'): Promise<ApiResponse<{ url: string }>> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);

    return this.request<{ url: string }>('/upload', {
      method: 'POST',
      body: formData,
      headers: {
        // Remove Content-Type for FormData
      },
    });
  }
}

export const apiService = new ApiService();
export default apiService;
