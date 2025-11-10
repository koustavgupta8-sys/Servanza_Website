import { useState } from 'react';
import { X, Plus, Minus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Service } from '../data/services';

interface CartItem extends Service {
  quantity: number;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onProceedToBooking: (items: CartItem[]) => void;
}

export function Cart({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemoveItem, 
  onClearCart, 
  onProceedToBooking 
}: CartProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + tax;

  const handleQuantityChange = (id: string, change: number) => {
    const item = items.find(i => i.id === id);
    if (item) {
      const newQuantity = item.quantity + change;
      if (newQuantity > 0) {
        setIsAnimating(true);
        onUpdateQuantity(id, newQuantity);
        setTimeout(() => setIsAnimating(false), 300);
      }
    }
  };

  const handleRemoveItem = (id: string) => {
    setIsAnimating(true);
    onRemoveItem(id);
    setTimeout(() => setIsAnimating(false), 300);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Cart Panel */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-gradient-to-b from-gray-900 to-black shadow-2xl border-l border-green-500/20">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div className="flex items-center space-x-3">
              <ShoppingBag className="w-6 h-6 text-green-500" />
              <h2 className="text-xl font-bold text-white">Your Cart</h2>
              {items.length > 0 && (
                <Badge className="bg-green-500 text-black">
                  {items.reduce((sum, item) => sum + item.quantity, 0)}
                </Badge>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 text-lg mb-2">Your cart is empty</p>
                <p className="text-gray-500 text-sm">Add some services to get started!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <Card 
                    key={item.id} 
                    className={`bg-gray-800/50 border-gray-700 transition-all duration-300 ${
                      isAnimating ? 'scale-95 opacity-70' : 'scale-100 opacity-100'
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="text-xl">{item.emoji}</span>
                            <h3 className="font-medium text-white">{item.name}</h3>
                          </div>
                          <p className="text-sm text-gray-400 mb-2">{item.description}</p>
                          <div className="text-sm text-green-400">₹{item.price} × {item.quantity}</div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveItem(item.id)}
                          className="text-gray-400 hover:text-red-400 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuantityChange(item.id, -1)}
                            disabled={item.quantity <= 1}
                            className="w-8 h-8 p-0 border-gray-600 text-gray-300 hover:bg-gray-700"
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="text-white font-medium w-8 text-center">
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuantityChange(item.id, 1)}
                            className="w-8 h-8 p-0 border-gray-600 text-gray-300 hover:bg-gray-700"
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                        <div className="text-lg font-bold text-white">
                          ₹{item.price * item.quantity}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {/* Clear Cart Button */}
                {items.length > 0 && (
                  <Button
                    variant="outline"
                    onClick={onClearCart}
                    className="w-full border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Clear Cart
                  </Button>
                )}
              </div>
            )}
          </div>

          {/* Footer/Summary */}
          {items.length > 0 && (
            <div className="p-6 border-t border-white/10">
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-300">
                  <span>Subtotal:</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Tax (18% GST):</span>
                  <span>₹{tax}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-white border-t border-white/10 pt-3">
                  <span>Total:</span>
                  <span className="text-green-500">₹{total}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-xs text-gray-400 bg-gray-800/50 rounded-lg p-3">
                  <p>• Payment after service completion</p>
                  <p>• Free cancellation up to 2 hours before</p>
                  <p>• All services include professional cleaning supplies</p>
                </div>

                <Button
                  onClick={() => onProceedToBooking(items)}
                  className="w-full bg-green-500 hover:bg-green-600 text-black font-medium py-3 group"
                >
                  <span>Proceed to Booking</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}