import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Calendar, Clock, MapPin, User, Phone, Mail, CreditCard, Users, CheckCircle, AlertCircle, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { Service } from '../data/services';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface EnhancedBookingPageProps {
  service: Service;
  onBack: () => void;
  userProfile?: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
}

interface TimeSlot {
  time: string;
  available: boolean;
  popular?: boolean;
}

export function EnhancedBookingPage({ service, onBack, userProfile }: EnhancedBookingPageProps) {
  const [formData, setFormData] = useState({
    name: userProfile?.name || '',
    phone: userProfile?.phone || '',
    email: userProfile?.email || '',
    address: userProfile?.address || '',
    date: '',
    time: '',
    notes: '',
    bookingForSomeoneElse: false,
    alternateName: '',
    alternatePhone: '',
    selectedAddOns: [] as string[],
    urgentBooking: false
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');

  // Enhanced time slots with availability
  const timeSlots: TimeSlot[] = [
    { time: '09:00 AM', available: true, popular: true },
    { time: '10:00 AM', available: true },
    { time: '11:00 AM', available: false },
    { time: '12:00 PM', available: true, popular: true },
    { time: '01:00 PM', available: true },
    { time: '02:00 PM', available: false },
    { time: '03:00 PM', available: true },
    { time: '04:00 PM', available: true, popular: true },
    { time: '05:00 PM', available: true },
    { time: '06:00 PM', available: false }
  ];

  const addOns = [
    { id: 'eco-products', name: 'Eco-Friendly Products', price: 50, description: 'Use only organic, non-toxic cleaning products' },
    { id: 'deep-sanitization', name: 'Deep Sanitization', price: 100, description: 'Extra sanitization with UV treatment' },
    { id: 'express-service', name: 'Express Service', price: 150, description: 'Complete service in half the usual time' }
  ];

  const getCategoryImage = (category: string) => {
    const imageMap: { [key: string]: string } = {
      'Kitchen': 'https://images.unsplash.com/photo-1567767326925-e2047bf469d0?w=500',
      'Bathroom': 'https://images.unsplash.com/photo-1714479120969-436c216a3cd4?w=500',
      'Dog Walking': 'https://images.unsplash.com/photo-1631002163969-af3650ac1813?w=500'
    };
    return imageMap[category] || 'https://images.unsplash.com/photo-1581578949510-fa7315c4c350?w=500';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleInputChange = (field: string, value: string | boolean | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleAddOn = (addOnId: string) => {
    setFormData(prev => ({
      ...prev,
      selectedAddOns: prev.selectedAddOns.includes(addOnId)
        ? prev.selectedAddOns.filter(id => id !== addOnId)
        : [...prev.selectedAddOns, addOnId]
    }));
  };

  const calculateTotal = () => {
    const basePrice = service.price;
    const addOnPrice = formData.selectedAddOns.reduce((sum, addOnId) => {
      const addOn = addOns.find(a => a.id === addOnId);
      return sum + (addOn?.price || 0);
    }, 0);
    const urgentFee = formData.urgentBooking ? Math.round(basePrice * 0.2) : 0;
    const subtotal = basePrice + addOnPrice + urgentFee;
    const tax = Math.round(subtotal * 0.18);
    return { basePrice, addOnPrice, urgentFee, subtotal, tax, total: subtotal + tax };
  };

  const pricing = calculateTotal();

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-green-900 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="border-green-500 border-2 bg-gray-800/80 backdrop-blur-xl">
              <CardContent className="text-center py-12">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                  <CheckCircle className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-green-500 mb-4">Booking Confirmed!</h2>
                <p className="text-gray-300 mb-6">
                  Your booking for <strong className="text-white">{service.name}</strong> has been confirmed. 
                  Our team will contact you shortly to confirm the details.
                </p>
                <div className="bg-gray-700/50 rounded-xl p-6 mb-8 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-300">Service:</span>
                    <span className="text-white font-medium">{service.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Total Amount:</span>
                    <span className="text-green-500 font-bold text-xl">₹{pricing.total}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Date & Time:</span>
                    <span className="text-white">{formData.date} at {formData.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Booking ID:</span>
                    <span className="text-green-400 font-mono">#SRV{Date.now().toString().slice(-6)}</span>
                  </div>
                </div>
                <div className="flex space-x-4">
                  <Button onClick={onBack} className="bg-green-500 hover:bg-green-600 text-black flex-1">
                    Back to Services
                  </Button>
                  <Button variant="outline" className="border-gray-600 text-gray-300 flex-1">
                    View Receipt
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-green-900 py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center mb-8">
            <Button 
              variant="outline" 
              onClick={onBack}
              className="mr-4 border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Services
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-white">Book Your Service</h1>
              <p className="text-gray-400">Complete your booking in a few simple steps</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Service Details Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24 bg-gray-800/80 backdrop-blur-xl border-gray-700">
                <CardHeader>
                  <div className="relative">
                    <ImageWithFallback
                      src={getCategoryImage(service.category)}
                      alt={service.name}
                      className="w-full h-32 object-cover rounded-lg mb-4"
                    />
                    <Badge className="absolute top-2 right-2 bg-green-500 text-black">
                      {service.category}
                    </Badge>
                  </div>
                  <CardTitle className="flex items-center space-x-3 text-white">
                    <span className="text-2xl">{service.emoji}</span>
                    <span>{service.name}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-gray-300">4.8 (124 reviews)</span>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Base Price:</span>
                      <span className="text-white font-medium">₹{pricing.basePrice}</span>
                    </div>
                    {formData.selectedAddOns.length > 0 && (
                      <div className="flex justify-between">
                        <span className="text-gray-400">Add-ons:</span>
                        <span className="text-white font-medium">₹{pricing.addOnPrice}</span>
                      </div>
                    )}
                    {formData.urgentBooking && (
                      <div className="flex justify-between">
                        <span className="text-gray-400">Urgent Fee (20%):</span>
                        <span className="text-orange-400 font-medium">₹{pricing.urgentFee}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-gray-400">Duration:</span>
                      <span className="text-white">{service.duration}</span>
                    </div>
                    <div className="border-t border-gray-600 pt-3">
                      <div className="flex justify-between text-lg font-bold">
                        <span className="text-white">Total Amount:</span>
                        <span className="text-green-500">₹{pricing.total}</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">Including 18% GST</p>
                    </div>
                  </div>
                  
                  <div className="pt-4">
                    <p className="text-sm text-gray-300">{service.description}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Booking Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Personal Information */}
                <Card className="bg-gray-800/80 backdrop-blur-xl border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <User className="w-5 h-5 mr-2 text-green-500" />
                      Personal Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Booking for someone else toggle */}
                    <div className="flex items-center justify-between p-4 bg-gray-700/50 rounded-lg">
                      <div>
                        <Label className="text-white">Booking for someone else?</Label>
                        <p className="text-sm text-gray-400">Use different contact details</p>
                      </div>
                      <Switch
                        checked={formData.bookingForSomeoneElse}
                        onCheckedChange={(checked) => handleInputChange('bookingForSomeoneElse', checked)}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-gray-300">
                          Full Name *
                        </Label>
                        <Input
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          placeholder="Enter full name"
                          className="bg-gray-700 border-gray-600 text-white"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-gray-300">
                          Phone Number *
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          placeholder="+91 XXXXX XXXXX"
                          className="bg-gray-700 border-gray-600 text-white"
                        />
                      </div>
                    </div>

                    {formData.bookingForSomeoneElse && (
                      <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg space-y-4">
                        <h4 className="text-white font-medium flex items-center">
                          <Users className="w-4 h-4 mr-2 text-blue-400" />
                          Alternate Contact Details
                        </h4>
                        <div className="grid md:grid-cols-2 gap-4">
                          <Input
                            placeholder="Alternate contact name"
                            value={formData.alternateName}
                            onChange={(e) => handleInputChange('alternateName', e.target.value)}
                            className="bg-gray-700 border-gray-600 text-white"
                          />
                          <Input
                            placeholder="Alternate phone number"
                            value={formData.alternatePhone}
                            onChange={(e) => handleInputChange('alternatePhone', e.target.value)}
                            className="bg-gray-700 border-gray-600 text-white"
                          />
                        </div>
                      </div>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-gray-300">
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="your.email@example.com"
                        className="bg-gray-700 border-gray-600 text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address" className="text-gray-300">
                        Service Address *
                      </Label>
                      <Textarea
                        id="address"
                        required
                        value={formData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        placeholder="Enter complete address where service is required"
                        rows={3}
                        className="bg-gray-700 border-gray-600 text-white"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Date and Time Selection */}
                <Card className="bg-gray-800/80 backdrop-blur-xl border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Calendar className="w-5 h-5 mr-2 text-green-500" />
                      Schedule Your Service
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="date" className="text-gray-300">
                          Preferred Date *
                        </Label>
                        <Input
                          id="date"
                          type="date"
                          required
                          value={formData.date}
                          onChange={(e) => handleInputChange('date', e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                          className="bg-gray-700 border-gray-600 text-white"
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gray-700/50 rounded-lg">
                        <div>
                          <Label className="text-white">Urgent Booking</Label>
                          <p className="text-sm text-orange-400">+20% fee for same-day service</p>
                        </div>
                        <Switch
                          checked={formData.urgentBooking}
                          onCheckedChange={(checked) => handleInputChange('urgentBooking', checked)}
                        />
                      </div>
                    </div>

                    {/* Enhanced Time Slots */}
                    <div className="space-y-3">
                      <Label className="text-gray-300 flex items-center">
                        <Clock className="w-4 h-4 mr-2" />
                        Select Time Slot *
                      </Label>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                        {timeSlots.map((slot) => (
                          <Button
                            key={slot.time}
                            type="button"
                            variant={selectedTimeSlot === slot.time ? "default" : "outline"}
                            disabled={!slot.available}
                            onClick={() => {
                              setSelectedTimeSlot(slot.time);
                              handleInputChange('time', slot.time);
                            }}
                            className={`relative p-3 h-auto flex flex-col items-center space-y-1 ${
                              selectedTimeSlot === slot.time 
                                ? 'bg-green-500 text-black border-green-500' 
                                : slot.available 
                                  ? 'border-gray-600 text-gray-300 hover:border-green-500 hover:text-white' 
                                  : 'border-gray-700 text-gray-500 cursor-not-allowed'
                            }`}
                          >
                            <span className="font-medium">{slot.time}</span>
                            {slot.popular && slot.available && (
                              <Badge className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs px-1 py-0">
                                Popular
                              </Badge>
                            )}
                            {!slot.available && (
                              <span className="text-xs text-red-400">Booked</span>
                            )}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Add-ons */}
                <Card className="bg-gray-800/80 backdrop-blur-xl border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Additional Services</CardTitle>
                    <p className="text-gray-400">Enhance your service experience</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {addOns.map((addOn) => (
                      <div 
                        key={addOn.id}
                        className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                          formData.selectedAddOns.includes(addOn.id)
                            ? 'border-green-500 bg-green-500/10'
                            : 'border-gray-600 hover:border-gray-500'
                        }`}
                        onClick={() => toggleAddOn(addOn.id)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <div className={`w-5 h-5 border-2 rounded flex items-center justify-center ${
                                formData.selectedAddOns.includes(addOn.id)
                                  ? 'border-green-500 bg-green-500'
                                  : 'border-gray-500'
                              }`}>
                                {formData.selectedAddOns.includes(addOn.id) && (
                                  <CheckCircle className="w-3 h-3 text-white" />
                                )}
                              </div>
                              <h4 className="text-white font-medium">{addOn.name}</h4>
                            </div>
                            <p className="text-sm text-gray-400 ml-8">{addOn.description}</p>
                          </div>
                          <div className="text-green-500 font-bold">+₹{addOn.price}</div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Additional Notes */}
                <Card className="bg-gray-800/80 backdrop-blur-xl border-gray-700">
                  <CardContent className="pt-6">
                    <div className="space-y-2">
                      <Label htmlFor="notes" className="text-gray-300">Additional Instructions</Label>
                      <Textarea
                        id="notes"
                        value={formData.notes}
                        onChange={(e) => handleInputChange('notes', e.target.value)}
                        placeholder="Any special instructions, access codes, or requirements..."
                        rows={3}
                        className="bg-gray-700 border-gray-600 text-white"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Payment Info & Submit */}
                <Card className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20">
                  <CardContent className="pt-6">
                    <div className="flex items-start space-x-4 mb-6">
                      <AlertCircle className="w-6 h-6 text-yellow-400 mt-1" />
                      <div>
                        <h4 className="font-bold text-white mb-2">Payment Terms</h4>
                        <ul className="text-sm text-gray-300 space-y-1">
                          <li>• Payment collected after service completion</li>
                          <li>• We accept Cash, UPI, and Card payments</li>
                          <li>• Free cancellation up to 2 hours before appointment</li>
                          <li>• 100% satisfaction guarantee or full refund</li>
                        </ul>
                      </div>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-green-500 hover:bg-green-600 text-black py-6 text-lg font-bold group"
                      disabled={!formData.name || !formData.phone || !formData.address || !formData.date || !formData.time}
                    >
                      <div className="flex items-center justify-center space-x-3">
                        <CreditCard className="w-5 h-5" />
                        <span>Confirm Booking - ₹{pricing.total}</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Button>
                  </CardContent>
                </Card>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}