import { useState } from "react";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ServicesSection } from "./components/ServicesSection";
import { AboutSection } from "./components/AboutSection";
import { SupportSection } from "./components/SupportSection";
import { Footer } from "./components/Footer";
import { EnhancedBookingPage } from "./components/EnhancedBookingPage";
import { Cart } from "./components/Cart";
import { LiveChat } from "./components/LiveChat";
import { UserProfile } from "./components/UserProfile";
import { Invoice } from "./components/Invoice";
import { Service } from "./data/services";

type PageType =
  | "home"
  | "services"
  | "about"
  | "support"
  | "booking";

interface CartItem extends Service {
  quantity: number;
}

export default function App() {
  const [currentPage, setCurrentPage] =
    useState<PageType>("home");
  const [selectedService, setSelectedService] =
    useState<Service | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);

  // Mock user profile data
  const userProfile = {
    name: "Rayan Bhattacharjee",
    email: "rb23hello@gmail.com",
    phone: "+91 98765 43210",
    address:
      "Shapoorji Pallonji Shukhobristi, New Town, Kolkata - 700135",
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page as PageType);
    // Scroll to top when navigating
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBookService = (service: Service) => {
    setSelectedService(service);
    setCurrentPage("booking");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToServices = () => {
    setCurrentPage("home");
    setSelectedService(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddToCart = (service: Service) => {
    setCartItems((prev) => {
      const existingItem = prev.find(
        (item) => item.id === service.id,
      );
      if (existingItem) {
        return prev.map((item) =>
          item.id === service.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        return [...prev, { ...service, quantity: 1 }];
      }
    });
  };

  const handleUpdateCartQuantity = (
    id: string,
    quantity: number,
  ) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity } : item,
      ),
    );
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems((prev) =>
      prev.filter((item) => item.id !== id),
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleProceedToBooking = (items: CartItem[]) => {
    if (items.length > 0) {
      // For demo purposes, book the first item
      handleBookService(items[0]);
      setIsCartOpen(false);
    }
  };

  const cartItemIds = cartItems.map((item) => item.id);
  const totalCartItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );

  // Render booking page if service is selected
  if (currentPage === "booking" && selectedService) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-green-900">
        <Header
          onNavigate={handleNavigate}
          currentPage={currentPage}
          cartCount={totalCartItems}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenProfile={() => setIsProfileOpen(true)}
          onOpenChat={() => setIsChatOpen(true)}
        />
        <EnhancedBookingPage
          service={selectedService}
          onBack={handleBackToServices}
          userProfile={userProfile}
        />

        {/* Global Modals */}
        <Cart
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onUpdateQuantity={handleUpdateCartQuantity}
          onRemoveItem={handleRemoveFromCart}
          onClearCart={handleClearCart}
          onProceedToBooking={handleProceedToBooking}
        />
        <LiveChat
          isOpen={isChatOpen}
          onClose={() => setIsChatOpen(false)}
        />
        <UserProfile
          isOpen={isProfileOpen}
          onClose={() => setIsProfileOpen(false)}
        />
        <Invoice
          isOpen={isInvoiceOpen}
          onClose={() => setIsInvoiceOpen(false)}
        />
      </div>
    );
  }

  // Render main application pages with consistent gradient theme
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-green-900">
      <Header
        onNavigate={handleNavigate}
        currentPage={currentPage}
        cartCount={totalCartItems}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenChat={() => setIsChatOpen(true)}
      />

      {(currentPage === "home" ||
        currentPage === "services") && (
        <>
          <HeroSection onNavigate={handleNavigate} />
          <ServicesSection
            onBookService={handleBookService}
            onAddToCart={handleAddToCart}
            cartItems={cartItemIds}
          />
        </>
      )}

      {(currentPage === "home" || currentPage === "about") && (
        <AboutSection />
      )}

      {(currentPage === "home" ||
        currentPage === "support") && <SupportSection />}

      <Footer />

      {/* Global Modals and Components */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onProceedToBooking={handleProceedToBooking}
      />

      <LiveChat
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />

      <UserProfile
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />

      <Invoice
        isOpen={isInvoiceOpen}
        onClose={() => setIsInvoiceOpen(false)}
      />
    </div>
  );
}