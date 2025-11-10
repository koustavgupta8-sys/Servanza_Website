import { useState } from 'react';
import { Clock, Star, ArrowRight, Plus, Check, Heart, Share2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { services, categories, Service } from '../data/services';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ServicesSectionProps {
  onBookService: (service: Service) => void;
  onAddToCart: (service: Service) => void;
  cartItems: string[];
}

export function ServicesSection({ onBookService, onAddToCart, cartItems }: ServicesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const filteredServices = selectedCategory === 'All' 
    ? services 
    : services.filter(service => service.category === selectedCategory);

  const getPriceColor = (price: number) => {
    if (price <= 49) return 'text-green-500';
    if (price <= 99) return 'text-yellow-500';
    if (price <= 199) return 'text-orange-500';
    return 'text-red-500';
  };

  const getPriceBadgeColor = (price: number) => {
    if (price <= 49) return 'bg-green-500';
    if (price <= 99) return 'bg-yellow-500';
    if (price <= 199) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getCategoryImage = (category: string) => {
    const imageMap: { [key: string]: string } = {
      'Kitchen': 'https://images.unsplash.com/photo-1567767326925-e2047bf469d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwY2xlYW5pbmd8ZW58MXx8fHwxNzU1NzE4MDY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'Bathroom': 'https://images.unsplash.com/photo-1714479120969-436c216a3cd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXRocm9vbSUyMGNsZWFuaW5nfGVufDF8fHx8MTc1NTcxODA3MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'Dog Walking': 'https://images.unsplash.com/photo-1631002163969-af3650ac1813?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjB3YWxraW5nJTIwc2VydmljZXxlbnwxfHx8fDE3NTU3MDA2MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'All': 'https://images.unsplash.com/photo-1581578949510-fa7315c4c350?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3VzZSUyMGNsZWFuaW5nJTIwc2VydmljZXxlbnwxfHx8fDE3NTU2ODgyMzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    };
    return imageMap[category] || imageMap['All'];
  };

  const getCategoryIcon = (category: string) => {
    const iconMap: { [key: string]: string } = {
      'All': '🏠',
      'Dining Place': '🍽️',
      'Kitchen': '🍳',
      'Bathroom': '🚿',
      'Balcony': '🌿',
      'Rooms': '🛏️',
      'Dog Walking': '🐶',
      'Combos': '🎁'
    };
    return iconMap[category] || '🏠';
  };

  const toggleFavorite = (serviceId: string) => {
    setFavorites(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const isInCart = (serviceId: string) => cartItems.includes(serviceId);

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-green-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-40 right-20 w-40 h-40 bg-blue-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Our Premium
            <span className="text-green-500"> Services</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Professional home services tailored to your needs. Choose from our wide range of 
            cleaning and maintenance solutions with transparent pricing and guaranteed satisfaction.
          </p>
        </div>

        {/* Enhanced Category Filter */}
        <div className="mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((category) => (
              <div
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`group cursor-pointer transition-all duration-300 ${
                  selectedCategory === category ? 'scale-105' : 'hover:scale-105'
                }`}
              >
                <div className={`relative overflow-hidden rounded-2xl p-6 text-center ${
                  selectedCategory === category 
                    ? 'bg-gradient-to-br from-green-500 to-green-600 text-black shadow-lg shadow-green-500/25' 
                    : 'bg-gray-800/60 backdrop-blur-sm border border-gray-700 hover:border-green-500/50'
                }`}>
                  {/* Background image overlay */}
                  <div className="absolute inset-0 opacity-20">
                    <ImageWithFallback
                      src={getCategoryImage(category)}
                      alt={category}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="relative z-10">
                    <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
                      {getCategoryIcon(category)}
                    </div>
                    <div className={`font-medium text-sm ${
                      selectedCategory === category ? 'text-black' : 'text-white'
                    }`}>
                      {category}
                    </div>
                  </div>
                  
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Pricing Highlight Banner */}
        <div className="relative mb-12 overflow-hidden rounded-3xl bg-gradient-to-r from-green-500/20 via-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/10">
          <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-blue-500/10"></div>
          <div className="relative z-10 p-8 text-center">
            <h3 className="text-2xl font-bold mb-6 text-white">
              Transparent Pricing - No Hidden Charges
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { price: '₹29', label: 'Basic Services', color: 'from-green-400 to-green-600' },
                { price: '₹39', label: 'Standard Services', color: 'from-yellow-400 to-yellow-600' },
                { price: '₹49', label: 'Premium Services', color: 'from-orange-400 to-orange-600' },
                { price: '₹69', label: 'Specialized Services', color: 'from-red-400 to-red-600' },
                { price: '₹99+', label: 'Complete Packages', color: 'from-purple-400 to-purple-600' }
              ].map((item, index) => (
                <div key={index} className="group">
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105">
                    <div className={`text-3xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-2`}>
                      {item.price}
                    </div>
                    <div className="text-sm text-gray-300">{item.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredServices.map((service) => (
            <div 
              key={service.id}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredCard(service.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <Card className={`relative h-full bg-gray-800/60 backdrop-blur-xl border border-gray-700/50 overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/20 ${
                hoveredCard === service.id ? 'border-green-500/50' : ''
              }`}>
                {/* Gradient overlay background */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Service image background */}
                <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                  <ImageWithFallback
                    src={getCategoryImage(service.category)}
                    alt={service.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <CardHeader className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="text-4xl group-hover:scale-110 transition-transform duration-300">
                        {service.emoji}
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(service.id);
                          }}
                          className={`p-1 h-8 w-8 ${
                            favorites.includes(service.id) 
                              ? 'text-red-500 hover:text-red-400' 
                              : 'text-gray-400 hover:text-red-500'
                          }`}
                        >
                          <Heart className={`w-4 h-4 ${favorites.includes(service.id) ? 'fill-current' : ''}`} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-1 h-8 w-8 text-gray-400 hover:text-blue-400"
                        >
                          <Share2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <Badge className={`${getPriceBadgeColor(service.price)} text-white font-bold px-3 py-1 group-hover:scale-110 transition-transform duration-300`}>
                      ₹{service.price}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-green-400 transition-colors duration-300">
                      {service.name}
                    </h3>
                    <p className="text-sm text-gray-300 leading-relaxed line-clamp-2">
                      {service.description}
                    </p>
                  </div>
                </CardHeader>
                
                <CardContent className="relative z-10 pt-0">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                      <div className="w-4 h-4 bg-green-500/20 rounded-full flex items-center justify-center">
                        <Clock className="w-3 h-3 text-green-500" />
                      </div>
                      <span>{service.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-gray-300">4.8 (124)</span>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="space-y-3">
                    {/* Add to Cart Button */}
                    <Button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(service);
                      }}
                      className={`w-full transition-all duration-300 ${
                        isInCart(service.id)
                          ? 'bg-green-600 hover:bg-green-700 text-white'
                          : 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black'
                      } font-medium py-2.5 group/btn`}
                      disabled={isInCart(service.id)}
                    >
                      <div className="flex items-center justify-center space-x-2">
                        {isInCart(service.id) ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Added to Cart</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </div>
                    </Button>

                    {/* Book Now Button */}
                    <Button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onBookService(service);
                      }}
                      variant="outline"
                      className="w-full border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 py-2.5 group/book"
                    >
                      <div className="flex items-center justify-center space-x-2">
                        <span>Book Now</span>
                        <ArrowRight className="w-4 h-4 group-hover/book:translate-x-1 transition-transform duration-300" />
                      </div>
                    </Button>
                  </div>
                </CardContent>

                {/* Hover effect particles */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute top-4 left-4 w-1 h-1 bg-green-500 rounded-full animate-ping"></div>
                  <div className="absolute top-8 right-8 w-0.5 h-0.5 bg-blue-500 rounded-full animate-pulse"></div>
                  <div className="absolute bottom-6 left-8 w-1.5 h-1.5 bg-green-400 rounded-full animate-bounce"></div>
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* No services message */}
        {filteredServices.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-6">🔍</div>
            <h3 className="text-2xl font-bold text-white mb-4">No Services Found</h3>
            <p className="text-gray-400 text-lg mb-8">
              We couldn't find any services in the "{selectedCategory}" category.
            </p>
            <Button 
              onClick={() => setSelectedCategory('All')}
              className="bg-green-500 hover:bg-green-600 text-black px-8 py-3"
            >
              View All Services
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}