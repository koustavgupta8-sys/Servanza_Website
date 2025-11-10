import { ArrowRight, Star, Users, Clock, Shield } from 'lucide-react';
import { Button } from './ui/button';

interface HeroSectionProps {
  onNavigate: (page: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section className="relative text-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Your Home,
                <span className="text-green-500"> Our Care</span>
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed">
                Professional home services at your doorstep. From cleaning to maintenance, 
                we've got everything covered with unmatched quality and reliability.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-green-500 hover:bg-green-600 text-black px-8 py-4"
                onClick={() => onNavigate('services')}
              >
                Book Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-green-500 hover:bg-green-500 hover:text-black px-8 py-4"
                onClick={() => onNavigate('about')}
              >
                Learn More
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Star className="w-8 h-8 text-green-500" />
                </div>
                <div className="text-2xl font-bold">4.8★</div>
                <div className="text-sm text-gray-400">Rating</div>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Users className="w-8 h-8 text-green-500" />
                </div>
                <div className="text-2xl font-bold">50K+</div>
                <div className="text-sm text-gray-400">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Clock className="w-8 h-8 text-green-500" />
                </div>
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-sm text-gray-400">Support</div>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Shield className="w-8 h-8 text-green-500" />
                </div>
                <div className="text-2xl font-bold">100%</div>
                <div className="text-sm text-gray-400">Insured</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-black/80 rounded-3xl p-8 shadow-2xl border border-green-500/20">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-4">Quick Service Booking</h3>
                <div className="space-y-4">
                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="text-green-500 text-xl">Minimum Order</div>
                    <div className="text-3xl font-bold">₹399</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-800 rounded-lg p-3">
                      <div className="text-green-500 text-xl">Starting at</div>
                      <div className="text-lg text-xl font-bold">₹29</div>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-3">
                      <div className="text-green-500 text-xl">Up to</div>
                      <div className="text-lg text-xl font-bold">30% Off</div>
                    </div>
                  </div>
                  <Button 
                    className="w-full bg-green-500 hover:bg-green-600 text-black"
                    onClick={() => onNavigate('services')}
                  >
                    Explore Services
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Neon Banner - positioned at bottom of hero section only */}
      <div className="absolute bottom-0 left-0 right-0 bg-green-500 text-black py-3">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <span className="font-bold text-lg animate-pulse">
              ⚡ Service Within 24Hrs ⚡
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}