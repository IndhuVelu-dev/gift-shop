# Gift Shop Website

A modern, responsive gift shop website built with Next.js and Tailwind CSS.

## Features

### 🎁 **Home Page**
- Hero section with call-to-action
- Featured gift categories
- Special offers and promotions
- Customer testimonials preview

### 📖 **About Us Page**
- **Multiple sections**: Our Story, Mission & Vision, Core Values, Our Team, Journey
- Interactive tab navigation
- Team member profiles with images
- Company milestones timeline
- Beautiful gradient design with animations

### 📞 **Contact Us Page**
- **Map integration** (placeholder for interactive map)
- **Contact information**: Phone, email, address, business hours
- **Contact form** with validation
- **Live chat widget** with bot responses
- **Department contacts** for different business areas
- **FAQ section** with common questions
- Multiple contact methods and options

### ⭐ **Testimonials Page**
- **Customer reviews** with ratings and photos
- **Category filtering** (Birthday, Wedding, Corporate, etc.)
- **Rating filtering** (1-5 stars)
- **Review statistics** and rating distribution
- **Verified customer badges**
- **Helpful vote system**
- Customer satisfaction metrics

### 🛍️ **Gift Catalogue Page**
- **Category-based listing** with images and prices
- **Advanced filtering**: Category, price range, search
- **Sorting options**: Price, rating, reviews, featured
- **Product cards** with:
  - High-quality images
  - Pricing (including sale prices)
  - Star ratings and review counts
  - Product descriptions and tags
  - Stock status indicators
  - Add to cart and wishlist buttons
- **Search functionality** across product names, descriptions, and tags
- **Responsive grid layout** for optimal viewing

## Technology Stack

- **Frontend**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with custom theme
- **Icons**: Emoji icons and custom SVG
- **Images**: Next.js Image component for optimization
- **State Management**: React hooks (useState, useEffect)
- **Responsive Design**: Mobile-first approach

## File Structure

```
src/
├── app/
│   ├── About/page.js          # About Us page with multiple sections
│   ├── Contact/page.js        # Contact page with map, form, and chat
│   ├── testimonials/page.js   # Customer reviews and testimonials
│   ├── catalogue/page.js      # Gift catalogue with filtering
│   ├── layout.js              # Root layout
│   ├── page.js                # Home page
│   └── globals.css            # Global styles and theme
├── Components/
│   ├── Navbar.js              # Navigation component
│   └── footer.js              # Footer component
└── public/                    # Static assets and images
```

## Key Features

### 🎨 **Design System**
- Consistent orange-to-red gradient theme
- Modern card-based layouts
- Smooth hover animations and transitions
- Responsive design for all devices

### 🔍 **User Experience**
- Intuitive navigation and filtering
- Interactive elements with visual feedback
- Accessible form controls
- Fast loading with optimized images

### 📱 **Responsiveness**
- Mobile-first design approach
- Adaptive layouts for different screen sizes
- Touch-friendly interface elements

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open browser** and navigate to `http://localhost:3000`

## Customization

### Theme Colors
The color scheme can be customized in `src/app/globals.css` by modifying the CSS custom properties in the `:root` selector.

### Product Data
Product information is stored in the component state and can be easily modified or connected to a backend API.

### Images
Product images are stored in the `public/` directory and organized by category. Update the image paths in the product data to match your actual image files.

## Future Enhancements

- **Backend Integration**: Connect to a real database for dynamic product management
- **User Authentication**: Add user accounts and personalized experiences
- **Shopping Cart**: Implement full e-commerce functionality
- **Payment Processing**: Integrate payment gateways
- **Real-time Chat**: Replace bot responses with live customer support
- **Interactive Map**: Integrate Google Maps or similar service
- **Product Reviews**: Allow customers to submit reviews
- **Wishlist**: Save favorite items for later

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the [MIT License](LICENSE).
