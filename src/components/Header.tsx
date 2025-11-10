import { useState } from 'react';
import { MessageCircle, ShoppingCart, User, Menu, X, MapPin, Bell } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import servanzaLogo from "figma:asset/a81da55105a16fb1cdc2181e39aca29919ac25d3.png";

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  cartCount?: number;
  onOpenCart?: () => void;
  onOpenProfile?: () => void;
  onOpenChat?: () => void;
}

export function Header({ 
  onNavigate, 
  currentPage, 
  cartCount = 0, 
  onOpenCart, 
  onOpenProfile, 
  onOpenChat 
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'support', label: 'Support' }
  ];

  const isActive = (page: string) => currentPage === page;

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-black via-gray-900 to-green-900 backdrop-blur-xl border-b border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('home')}>
            <img
              src={servanzaLogo}
              alt="Servanza Logo"
              className="h-8 w-auto"
            />
            <span className="text-2xl font-bold text-white">Servanza</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-4 py-2 rounded-full transition-all duration-300 ${
                  isActive(item.id)
                    ? 'bg-green-500 text-black font-medium'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Location */}
            <div className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors cursor-pointer">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">Kolkata</span>
            </div>

            {/* Notifications */}
            <Button 
              variant="ghost" 
              size="sm" 
              className="relative text-gray-300 hover:text-white hover:bg-white/10"
            >
              <Bell className="w-5 h-5" />
              <Badge className="absolute -top-1 -right-1 bg-green-500 text-black text-xs h-5 w-5 p-0 flex items-center justify-center">
                3
              </Badge>
            </Button>

            {/* Live Chat */}
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onOpenChat}
              className="text-gray-300 hover:text-white hover:bg-white/10"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              <span className="hidden lg:inline">Chat</span>
            </Button>

            {/* Cart */}
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onOpenCart}
              className="relative text-gray-300 hover:text-white hover:bg-white/10"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <Badge className="absolute -top-1 -right-1 bg-green-500 text-black text-xs h-5 w-5 p-0 flex items-center justify-center">
                  {cartCount}
                </Badge>
              )}
            </Button>

            {/* Profile */}
            <Button 
              variant="ghost" 
              onClick={onOpenProfile}
              className="p-1 rounded-full hover:bg-white/10"
            >
              <Avatar className="h-8 w-8">
                <AvatarImage src="" />
                <AvatarFallback className="bg-green-500 text-black text-sm font-medium">
                  U
                </AvatarFallback>
              </Avatar>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-white/10">
            <div className="py-4 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    isActive(item.id)
                      ? 'bg-green-500 text-black font-medium'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="flex items-center justify-between px-4">
                  <span className="text-gray-300">Actions</span>
                </div>
                <div className="flex justify-around">
                  <Button variant="ghost" size="sm" onClick={onOpenChat} className="text-gray-300">
                    <MessageCircle className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={onOpenCart} className="text-gray-300 relative">
                    <ShoppingCart className="w-5 h-5" />
                    {cartCount > 0 && (
                      <Badge className="absolute -top-1 -right-1 bg-green-500 text-black text-xs h-4 w-4 p-0 flex items-center justify-center">
                        {cartCount}
                      </Badge>
                    )}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={onOpenProfile} className="text-gray-300">
                    <User className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}