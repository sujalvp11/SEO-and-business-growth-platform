# Business Listing Feature

## Overview
The Business Listing feature is a comprehensive multi-step form that allows businesses to list themselves on the platform. It includes detailed business information collection, online presence management, and API integrations.

## Features

### 🔹 Step 1: Business Identity & Contact Info
- **Business Name** (Required)
- **Business Logo** (PNG, JPG, max 2MB)
- **Business Category/Type** (Dropdown with predefined options)
- **Description/About** (Max 300 characters)
- **Established Year** (1980 to current year)
- **Number of Employees** (Predefined ranges)
- **Contact Person Name** (Required)
- **Business Email** (Required, with validation)
- **Contact Number** (Required)
- **Business Address** (Required)

### 🌐 Step 2: Online Presence
- **Website URL** (Required, with URL validation)
- **Google My Business Link** (Optional)
- **Facebook Page URL** (Optional)
- **Instagram Profile** (Optional)
- **LinkedIn Page** (Optional)
- **YouTube Channel URL** (Optional)
- **WhatsApp Business Number** (Optional)
- **Business Brochure** (PDF or DOC, max 5MB)

### 🔐 Step 3: API & Integration (Optional)
- **Connect Google Account** (OAuth-based for Google Search Console & Ads)
- **Connect Meta Account** (OAuth-based for Meta Ads)
- **Upload Sitemap** (XML file)
- **Add Tracking Pixels** (Google Tag Manager ID, Facebook Pixel Code)

### ✅ Final Step: Submission & Feedback
- Multi-step progress bar
- Form validation
- Success message
- Auto-redirect to dashboard

## Technical Implementation

### Files Created/Modified
1. **`src/pages/BusinessListingPage.tsx`** - Main business listing form component
2. **`src/services/api.ts`** - API service for form submission and data management
3. **`src/App.tsx`** - Added routing for `/list-business`
4. **`src/components/Layout/Header.tsx`** - Updated "Get Started" buttons to navigate to business listing
5. **`src/pages/HomePage.tsx`** - Updated CTA button to "List Your Business"
6. **`src/components/Auth/AuthModal.tsx`** - Auto-redirect to business listing after signup

### Routing
- **`/list-business`** - Business listing form page
- **`/`** - Home page with updated CTA buttons

### Navigation Flow
1. User clicks "Get Started" or "List Your Business" button
2. If authenticated → Redirected to `/list-business`
3. If not authenticated → Auth modal opens
4. After successful signup → Auto-redirect to `/list-business`
5. Complete form → Success message → Redirect to dashboard (future implementation)

## Design Features

### UI/UX
- **Clean Layout**: Card-based design with proper spacing
- **Progress Tracking**: Visual step indicator with icons
- **Responsive Design**: Mobile-first approach with responsive grid
- **Form Validation**: Real-time validation with error messages
- **Smooth Animations**: Framer Motion transitions between steps

### Color Scheme
- **Primary**: Blue accents (`from-primary-600 to-purple-600`)
- **Background**: White with light gray inputs
- **Success**: Green for completed steps
- **Error**: Red for validation errors

### Typography
- Modern, clean fonts
- Proper hierarchy with headings and labels
- Accessible text sizes and contrast

## API Integration

### Endpoints (Future Implementation)
- `POST /api/businesses` - Submit business listing
- `GET /api/businesses/categories` - Get business categories
- `POST /api/integrations/google/connect` - Connect Google account
- `POST /api/integrations/meta/connect` - Connect Meta account
- `POST /api/upload` - File uploads

### Data Structure
```typescript
interface BusinessListingData {
  // Step 1 fields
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
  
  // Step 2 fields
  websiteUrl: string;
  googleMyBusinessLink?: string;
  facebookPageUrl?: string;
  instagramProfile?: string;
  linkedinPage?: string;
  youtubeChannelUrl?: string;
  whatsappBusinessNumber?: string;
  businessBrochure?: File;
  
  // Step 3 fields
  googleAccountConnected: boolean;
  metaAccountConnected: boolean;
  sitemapFile?: File;
  trackingPixels?: string;
}
```

## Usage Instructions

### For Users
1. Click "Get Started" or "List Your Business" button
2. Sign up or sign in if not authenticated
3. Fill out the multi-step form:
   - Step 1: Basic business information
   - Step 2: Online presence and social media
   - Step 3: Optional integrations
4. Review and submit
5. Get redirected to personalized dashboard

### For Developers
1. The form is fully functional with client-side validation
2. API service is ready for backend integration
3. All form data is properly typed with TypeScript
4. Responsive design works on all screen sizes
5. Accessibility features included (ARIA labels, proper form structure)

## Future Enhancements

### Planned Features
- **Dashboard Integration**: Personalized dashboard with SEO tools
- **Analytics**: Business performance tracking
- **SEO Tools**: Auto-enable SEO features after listing
- **Review System**: Customer feedback and ratings
- **Business Directory**: Public listing of all businesses
- **Advanced Integrations**: More third-party service connections

### Technical Improvements
- **Real-time Validation**: Server-side validation
- **File Upload Progress**: Progress bars for file uploads
- **Auto-save**: Form auto-save functionality
- **Offline Support**: PWA capabilities
- **Multi-language**: Internationalization support

## Dependencies

### Required Packages
- `react-router-dom` - Routing
- `framer-motion` - Animations
- `lucide-react` - Icons
- `tailwindcss` - Styling

### Development Dependencies
- `typescript` - Type safety
- `@types/react` - React types

## Testing

### Manual Testing Checklist
- [ ] Form validation on all required fields
- [ ] File upload size and type restrictions
- [ ] Step navigation (next/previous)
- [ ] Responsive design on mobile/tablet/desktop
- [ ] Authentication flow
- [ ] Error handling
- [ ] Success flow and redirects

### Automated Testing (Future)
- Unit tests for form validation
- Integration tests for API calls
- E2E tests for complete user flow
- Accessibility testing

## Deployment

### Environment Variables
```bash
REACT_APP_API_URL=http://localhost:3001/api
```

### Build Commands
```bash
npm run build
npm run preview
```

## Support

For technical issues or feature requests, please refer to the main project documentation or create an issue in the project repository.

---

**Note**: This feature is currently in development. The form UI is complete and functional, but backend API integration needs to be implemented for production use.
