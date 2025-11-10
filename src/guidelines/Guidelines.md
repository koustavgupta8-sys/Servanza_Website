# Servanza Development Guidelines

## Project Overview

Servanza is a home cleaning and maintenance service booking platform inspired by UrbanClap, featuring a modern black, green, and white design system. The application provides a complete user journey from service discovery to booking confirmation.

## Design Requirements

### Color Scheme
- **Primary**: Black (#000000)
- **Accent**: Green (#22c55e)
- **Background**: White (#ffffff)
- **Gradients**: Black to green for backgrounds

### Brand Identity
- Logo: Green water drop/flame design
- Typography: Clean, modern fonts
- Style: Professional yet approachable

### Service Categories & Pricing
1. **Dining Place**: ₹29-₹99
2. **Kitchen**: ₹49-₹149
3. **Bathroom**: ₹39-₹129
4. **Balcony**: ₹29-₹89
5. **Rooms**: ₹59-₹199
6. **Dog Walking**: ₹99-₹349
7. **Combo Packages**: ₹1559-₹2999

**Minimum Order**: ₹399 (displayed in neon banner)

## Technical Requirements

### Framework & Libraries
- React 18+ with TypeScript
- Tailwind v4 for styling
- shadcn/ui component library
- Lucide React for icons
- Motion/React for animations

### Architecture
- Component-based architecture
- Single page application (SPA)
- Responsive design (mobile-first)
- State management with React hooks

### Code Standards
- TypeScript for type safety
- Functional components with hooks
- Clean, readable code structure
- Consistent naming conventions

## Component Guidelines

### Core Components
1. **Header**: Navigation, cart, profile, chat access
2. **HeroSection**: Landing page with call-to-action
3. **ServicesSection**: Service grid with pricing cards
4. **BookingPage**: Service booking and form handling
5. **Cart**: Shopping cart with quantity management
6. **LiveChat**: Customer support interface

### UI Components (shadcn/ui)
- Use existing components from `/components/ui`
- Maintain consistent styling
- Follow accessibility guidelines
- Implement proper error handling

### State Management
- Local state with useState
- Props drilling for component communication
- Context API for global state (future)
- Mock data for development

## Styling Guidelines

### Tailwind Usage
- Use design tokens from globals.css
- No font utility classes (uses base typography)
- Responsive classes for all breakpoints
- Dark mode support via CSS variables

### Animation & Interactions
- Smooth transitions (ease-in-out)
- Hover effects for interactive elements
- Loading states for async operations
- Scroll animations where appropriate

### Typography
- Base font size: 14px
- Responsive scaling
- Consistent line heights (1.5)
- Medium weight for headings (500)
- Normal weight for body text (400)

## Feature Requirements

### Booking System
- Service selection and cart management
- User information collection
- Time slot selection
- Location services integration
- Payment simulation (mock)

### User Experience
- Intuitive navigation
- Quick service booking
- Real-time chat support
- Professional invoice generation
- Mobile-responsive design

### Business Logic
- Minimum order validation
- Service pricing calculations
- Availability checking
- Booking confirmation flow

## Development Workflow

### File Structure
- Keep components modular and reusable
- Separate data from presentation logic
- Use TypeScript interfaces for data types
- Organize imports consistently

### Testing Strategy
- Manual testing for UI/UX
- Cross-browser compatibility
- Mobile responsiveness testing
- Performance optimization

### Code Quality
- Use meaningful variable names
- Add comments for complex logic
- Keep functions small and focused
- Follow React best practices

## Future Considerations

### Backend Integration
- Supabase for data persistence
- User authentication system
- Real payment processing
- Service provider management

### Scalability
- Component library expansion
- Multi-language support
- Advanced booking features
- Analytics integration

### Performance
- Code splitting
- Image optimization
- Caching strategies
- Bundle size optimization

## Deployment

### Production Requirements
- Environment configuration
- Build optimization
- Error monitoring
- Performance tracking

### Hosting
- Static site hosting (Vercel, Netlify)
- CDN for assets
- SSL certificate
- Custom domain setup

---

**Note**: This is a development-focused project showcasing modern React patterns and UI/UX design principles. All payment processing and sensitive data handling are simulated for demonstration purposes.