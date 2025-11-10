# 🏠 Servanza - Home Services Booking Platform

A modern, comprehensive home cleaning and maintenance service booking application built with React, TypeScript, and Tailwind CSS.

## 🌟 Features

### Core Functionality

- **Service Booking**: Browse and book 7 service categories with detailed pricing
- **Shopping Cart**: Add multiple services, manage quantities, and proceed to checkout
- **Enhanced Booking**: Time slot selection, location services, and payment integration
- **User Profile**: Account management and personal information
- **Live Chat**: Real-time customer support system
- **Invoice System**: Professional invoice generation with printing capabilities

### Service Categories

- **Dining Place** (₹29-₹99)
- **Kitchen** (₹49-₹149)
- **Bathroom** (₹39-₹129)
- **Balcony** (₹29-₹89)
- **Rooms** (₹59-₹199)
- **Dog Walking** (₹99-₹349)
- **Combo Packages** (₹1559-₹2999)

### Technical Features

- Responsive design (mobile and desktop)
- Dark/light mode support
- Smooth animations and transitions
- GPS location services
- Time slot management
- State management for cart and bookings
- Modern UI with shadcn/ui components

## 🚀 Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd servanza

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Setup

No environment variables required for the demo version. The app uses mock data and simulated APIs.

## 📁 Project Structure

```
├── App.tsx                 # Main application component
├── components/             # React components
│   ├── Header.tsx         # Navigation header
│   ├── HeroSection.tsx    # Landing page hero
│   ├── ServicesSection.tsx # Service listings
│   ├── BookingPage.tsx    # Basic booking form
│   ├── EnhancedBookingPage.tsx # Advanced booking
│   ├── Cart.tsx           # Shopping cart modal
│   ├── LiveChat.tsx       # Customer support chat
│   ├── UserProfile.tsx    # User account management
│   ├── Invoice.tsx        # Invoice generation
│   └── ui/                # shadcn/ui components
├── data/
│   └── services.ts        # Service definitions and pricing
├── styles/
│   └── globals.css        # Tailwind configuration
└── guidelines/
    └── Guidelines.md      # Development guidelines
```

## 🎨 Design System

### Color Palette

- **Primary**: Black (#000000)
- **Accent**: Green (#22c55e)
- **Background**: White (#ffffff)
- **Dark Theme**: Full dark mode support

### Typography

- **Headings**: Medium weight (500)
- **Body**: Normal weight (400)
- **Responsive**: 14px base size with fluid scaling

### Components

Built with shadcn/ui for consistency and accessibility:

- Buttons, Cards, Dialogs
- Forms, Inputs, Navigation
- Tables, Charts, Tooltips
- 40+ pre-built components

## 🔧 Development

### Key Components

#### App.tsx

Main application orchestrator handling:

- Page routing and navigation
- Cart state management
- Modal state (chat, profile, cart)
- Service booking flow

#### Services Data Structure

```typescript
interface Service {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  description: string;
  features: string[];
  duration: string;
  image?: string;
}
```

#### Cart Management

- Add/remove services
- Quantity management
- Minimum order validation (₹399)
- Checkout integration

### State Management

- React useState for local state
- Props drilling for component communication
- Mock data for development/demo

### Styling Guidelines

- Tailwind v4 with custom design tokens
- No font utility classes (uses base typography)
- Responsive-first approach
- Dark mode support via CSS custom properties

## 📱 User Experience

### Booking Flow

1. Browse services on home page
2. Add services to cart or book directly
3. Fill booking form with personal details
4. Select time slot and location
5. Confirm booking and generate invoice

### Navigation

- Header navigation for all pages
- Smooth scroll behavior
- Mobile-responsive menu
- Quick access to cart and profile

### Interactive Features

- Live chat support
- Real-time cart updates
- Location detection
- Time slot availability
- Professional invoice printing

## 🛠 Future Enhancements

### Backend Integration

- User authentication system
- Real booking database
- Payment gateway integration
- Service provider dashboard

### Additional Features

- Push notifications
- Booking history
- Reviews and ratings
- Service tracking
- Multi-language support

## 📄 License

This project uses components from:

- [shadcn/ui](https://ui.shadcn.com/) - MIT License
- [Unsplash](https://unsplash.com) photos - Unsplash License

## 🤝 Contributing

1. Fork the project
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📞 Support

For support and questions:

- Live chat in the application
- Email: support@servanza.com
- Phone: +91 98765 43210

---

**Servanza** - Making home services accessible and convenient for everyone. 🏠✨