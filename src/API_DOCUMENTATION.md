# Servanza API Documentation

## Overview

This document outlines the data structures, component APIs, and future backend integration plans for the Servanza platform.

## Data Models

### Service Interface
```typescript
interface Service {
  id: string;                 // Unique identifier
  name: string;              // Service name
  category: string;          // Service category
  price: number;             // Current price in INR
  originalPrice?: number;    // Original price (for discounts)
  description: string;       // Service description
  features: string[];        // List of service features
  duration: string;          // Service duration
  image?: string;           // Service image URL
}
```

### Cart Item Interface
```typescript
interface CartItem extends Service {
  quantity: number;          // Quantity in cart
}
```

### User Profile Interface
```typescript
interface UserProfile {
  name: string;              // User full name
  email: string;             // User email address
  phone: string;             // User phone number
  address: string;           // User address
}
```

### Booking Interface
```typescript
interface Booking {
  id: string;                // Booking ID
  service: Service;          // Booked service
  user: UserProfile;         // User information
  dateTime: Date;           // Booking date and time
  address: string;          // Service address
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  totalAmount: number;      // Total booking amount
  paymentStatus: 'pending' | 'completed' | 'failed';
}
```

## Component APIs

### Header Component
```typescript
interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  cartCount: number;
  onOpenCart: () => void;
  onOpenProfile: () => void;
  onOpenChat: () => void;
}
```

### Services Section Component
```typescript
interface ServicesSectionProps {
  onBookService: (service: Service) => void;
  onAddToCart: (service: Service) => void;
  cartItems: string[];      // Array of service IDs in cart
}
```

### Enhanced Booking Page Component
```typescript
interface EnhancedBookingPageProps {
  service: Service;
  onBack: () => void;
  userProfile: UserProfile;
}
```

### Cart Component
```typescript
interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onProceedToBooking: (items: CartItem[]) => void;
}
```

## Service Categories & Pricing

### Service Categories
```typescript
const SERVICE_CATEGORIES = {
  DINING: 'Dining Place',
  KITCHEN: 'Kitchen',
  BATHROOM: 'Bathroom',
  BALCONY: 'Balcony',
  ROOMS: 'Rooms',
  DOG_WALKING: 'Dog Walking',
  COMBOS: 'Combos'
} as const;
```

### Pricing Structure
```typescript
interface PricingTier {
  basic: number;
  standard: number;
  premium: number;
}

const CATEGORY_PRICING: Record<string, PricingTier> = {
  'Dining Place': { basic: 29, standard: 59, premium: 99 },
  'Kitchen': { basic: 49, standard: 99, premium: 149 },
  'Bathroom': { basic: 39, standard: 79, premium: 129 },
  'Balcony': { basic: 29, standard: 59, premium: 89 },
  'Rooms': { basic: 59, standard: 129, premium: 199 },
  'Dog Walking': { basic: 99, standard: 199, premium: 349 },
  'Combos': { basic: 1559, standard: 2199, premium: 2999 }
};
```

## Business Logic

### Cart Operations
```typescript
// Add service to cart
const addToCart = (service: Service, cartItems: CartItem[]): CartItem[] => {
  const existingItem = cartItems.find(item => item.id === service.id);
  if (existingItem) {
    return cartItems.map(item =>
      item.id === service.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
  }
  return [...cartItems, { ...service, quantity: 1 }];
};

// Calculate cart total
const calculateCartTotal = (items: CartItem[]): number => {
  return items.reduce((total, item) => total + (item.price * item.quantity), 0);
};

// Validate minimum order
const MINIMUM_ORDER_VALUE = 399;
const isValidOrder = (total: number): boolean => total >= MINIMUM_ORDER_VALUE;
```

### Time Slot Management
```typescript
interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
  date: Date;
}

const generateTimeSlots = (date: Date): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  for (let hour = 9; hour <= 18; hour++) {
    slots.push({
      id: `${date.toISOString()}-${hour}`,
      time: `${hour}:00`,
      available: Math.random() > 0.3, // 70% availability
      date
    });
  }
  return slots;
};
```

## Future Backend Integration

### Authentication Endpoints
```typescript
// User authentication
POST /api/auth/login
POST /api/auth/register
POST /api/auth/logout
GET /api/auth/profile
```

### Service Management
```typescript
// Service operations
GET /api/services                    // Get all services
GET /api/services/:id               // Get service by ID
GET /api/services/category/:category // Get services by category
```

### Booking Operations
```typescript
// Booking management
POST /api/bookings                  // Create new booking
GET /api/bookings/user/:userId      // Get user bookings
GET /api/bookings/:id              // Get booking details
PUT /api/bookings/:id/status       // Update booking status
DELETE /api/bookings/:id           // Cancel booking
```

### Payment Integration
```typescript
// Payment processing
POST /api/payments/initiate         // Initialize payment
POST /api/payments/confirm         // Confirm payment
GET /api/payments/:id/status       // Check payment status
```

## Error Handling

### Error Response Format
```typescript
interface ApiError {
  error: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp: string;
}
```

### Common Error Codes
```typescript
const ERROR_CODES = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  SERVICE_NOT_FOUND: 'SERVICE_NOT_FOUND',
  INSUFFICIENT_FUNDS: 'INSUFFICIENT_FUNDS',
  BOOKING_CONFLICT: 'BOOKING_CONFLICT',
  MINIMUM_ORDER_NOT_MET: 'MINIMUM_ORDER_NOT_MET',
  PAYMENT_FAILED: 'PAYMENT_FAILED'
} as const;
```

## Real-time Features

### Live Chat Protocol
```typescript
interface ChatMessage {
  id: string;
  sender: 'user' | 'support';
  message: string;
  timestamp: Date;
  read: boolean;
}

// WebSocket events
const CHAT_EVENTS = {
  MESSAGE_SENT: 'message_sent',
  MESSAGE_RECEIVED: 'message_received',
  TYPING_START: 'typing_start',
  TYPING_END: 'typing_end',
  AGENT_CONNECTED: 'agent_connected'
} as const;
```

### Location Services
```typescript
interface LocationData {
  latitude: number;
  longitude: number;
  address: string;
  city: string;
  pincode: string;
  landmark?: string;
}

// Geolocation API integration
const getCurrentLocation = (): Promise<LocationData> => {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      position => {
        // Convert coordinates to address
        resolve(convertCoordsToAddress(position.coords));
      },
      error => reject(error)
    );
  });
};
```

## Testing & Validation

### Data Validation Schemas
```typescript
// Service validation
const serviceSchema = {
  id: { type: 'string', required: true },
  name: { type: 'string', required: true, minLength: 1 },
  price: { type: 'number', required: true, min: 0 },
  category: { type: 'string', required: true }
};

// Booking validation
const bookingSchema = {
  serviceId: { type: 'string', required: true },
  userId: { type: 'string', required: true },
  dateTime: { type: 'date', required: true },
  address: { type: 'string', required: true, minLength: 10 }
};
```

---

**Note**: This API documentation represents the current data structures and planned backend integration. All endpoints are currently mocked for development purposes.