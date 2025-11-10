import { useState } from 'react';
import { X, Download, Printer, Share2, Calendar, Clock, MapPin, User, CreditCard, Star, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import servanzaLogo from "figma:asset/a81da55105a16fb1cdc2181e39aca29919ac25d3.png";

interface InvoiceProps {
  isOpen: boolean;
  onClose: () => void;
  invoiceData?: {
    invoiceNumber: string;
    bookingId: string;
    service: {
      name: string;
      emoji: string;
      category: string;
      description: string;
    };
    customer: {
      name: string;
      email: string;
      phone: string;
      address: string;
    };
    serviceDetails: {
      date: string;
      time: string;
      duration: string;
      status: 'completed' | 'upcoming' | 'cancelled';
    };
    pricing: {
      basePrice: number;
      addOns: Array<{ name: string; price: number }>;
      urgentFee: number;
      discount: number;
      subtotal: number;
      tax: number;
      total: number;
    };
    payment: {
      method: string;
      status: 'paid' | 'pending';
      transactionId?: string;
    };
    professional: {
      name: string;
      rating: number;
      phone: string;
    };
  };
}

export function Invoice({ isOpen, onClose, invoiceData }: InvoiceProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  // Default invoice data for demo
  const defaultData = {
    invoiceNumber: 'INV-2024-001234',
    bookingId: 'SRV789456',
    service: {
      name: 'Kitchen Deep Clean',
      emoji: '🍳',
      category: 'Kitchen',
      description: 'Complete kitchen cleaning with appliances'
    },
    customer: {
      name: 'Rahul Sharma',
      email: 'rahul.sharma@email.com',
      phone: '+91 98765 43210',
      address: 'Shapoorji Pallonji Shukhobristi, New Town, Kolkata - 700135'
    },
    serviceDetails: {
      date: '2024-01-15',
      time: '10:00 AM',
      duration: '2 hours',
      status: 'completed' as const
    },
    pricing: {
      basePrice: 149,
      addOns: [
        { name: 'Eco-Friendly Products', price: 50 },
        { name: 'Deep Sanitization', price: 100 }
      ],
      urgentFee: 0,
      discount: 30,
      subtotal: 269,
      tax: 48,
      total: 317
    },
    payment: {
      method: 'UPI',
      status: 'paid' as const,
      transactionId: 'UPI123456789'
    },
    professional: {
      name: 'Priya Singh',
      rating: 4.9,
      phone: '+91 87654 32109'
    }
  };

  const data = invoiceData || defaultData;

  const handleDownload = async () => {
    setIsDownloading(true);
    // Simulate download process
    setTimeout(() => {
      setIsDownloading(false);
      // In a real app, this would generate and download a PDF
    }, 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Servanza Invoice - ${data.invoiceNumber}`,
        text: `Service completed successfully. Total: ₹${data.pricing.total}`,
        url: window.location.href
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Invoice Panel */}
      <div className="absolute right-0 top-0 h-full w-full max-w-2xl bg-white shadow-2xl overflow-y-auto">
        <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Invoice</h2>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownload}
              disabled={isDownloading}
              className="text-gray-700 border-gray-300"
            >
              <Download className="w-4 h-4 mr-2" />
              {isDownloading ? 'Downloading...' : 'Download'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrint}
              className="text-gray-700 border-gray-300"
            >
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleShare}
              className="text-gray-700 border-gray-300"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-gray-500"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="p-8">
          {/* Header */}
          <div className="flex items-start justify-between mb-8">
            <div className="flex items-center space-x-3">
              <img
                src={servanzaLogo}
                alt="Servanza Logo"
                className="h-12 w-auto"
              />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Servanza</h1>
                <p className="text-gray-600">Professional Home Services</p>
              </div>
            </div>
            <div className="text-right">
              <h2 className="text-2xl font-bold text-gray-900">INVOICE</h2>
              <p className="text-gray-600">{data.invoiceNumber}</p>
              <Badge className={`mt-2 ${
                data.payment.status === 'paid' 
                  ? 'bg-green-500 text-white' 
                  : 'bg-yellow-500 text-black'
              }`}>
                {data.payment.status === 'paid' ? 'PAID' : 'PENDING'}
              </Badge>
            </div>
          </div>

          {/* Company & Customer Info */}
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-gray-900 mb-3">From:</h3>
              <div className="space-y-1 text-gray-700">
                <p className="font-medium">Servanza Services Pvt. Ltd.</p>
                <p>Shapoorji Pallonji Shukhobristi</p>
                <p>New Town, Kolkata - 700135</p>
                <p>Phone: +91 98765 43210</p>
                <p>Email: support@servanza.com</p>
                <p>GSTIN: 19ABCDE1234F1Z5</p>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-3">Bill To:</h3>
              <div className="space-y-1 text-gray-700">
                <p className="font-medium">{data.customer.name}</p>
                <p>{data.customer.address}</p>
                <p>Phone: {data.customer.phone}</p>
                <p>Email: {data.customer.email}</p>
              </div>
            </div>
          </div>

          {/* Service Details */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <span className="text-2xl">{data.service.emoji}</span>
                <span>{data.service.name}</span>
                {data.serviceDetails.status === 'completed' && (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center space-x-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{data.serviceDetails.date}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>{data.serviceDetails.time}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <User className="w-4 h-4" />
                  <span>{data.professional.name}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span>{data.professional.rating}</span>
                </div>
              </div>
              <p className="text-gray-700">{data.service.description}</p>
              <div className="flex items-center space-x-4 pt-4 border-t border-gray-200">
                <Badge variant="outline">
                  Booking ID: {data.bookingId}
                </Badge>
                <Badge variant="outline">
                  Duration: {data.serviceDetails.duration}
                </Badge>
                <Badge variant="outline">
                  Category: {data.service.category}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Pricing Breakdown */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard className="w-5 h-5" />
                <span>Pricing Breakdown</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-700">Base Service</span>
                  <span className="font-medium">₹{data.pricing.basePrice}</span>
                </div>
                
                {data.pricing.addOns.map((addOn, index) => (
                  <div key={index} className="flex justify-between">
                    <span className="text-gray-700">{addOn.name}</span>
                    <span className="font-medium">₹{addOn.price}</span>
                  </div>
                ))}

                {data.pricing.urgentFee > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-700">Urgent Service Fee</span>
                    <span className="font-medium">₹{data.pricing.urgentFee}</span>
                  </div>
                )}

                <Separator />
                
                <div className="flex justify-between">
                  <span className="text-gray-700">Subtotal</span>
                  <span className="font-medium">₹{data.pricing.subtotal}</span>
                </div>

                {data.pricing.discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount Applied</span>
                    <span className="font-medium">-₹{data.pricing.discount}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-gray-700">Tax (18% GST)</span>
                  <span className="font-medium">₹{data.pricing.tax}</span>
                </div>

                <Separator />
                
                <div className="flex justify-between text-xl font-bold">
                  <span>Total Amount</span>
                  <span className="text-green-600">₹{data.pricing.total}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Information */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Payment Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-700">Payment Method</span>
                <span className="font-medium">{data.payment.method}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Payment Status</span>
                <Badge className={
                  data.payment.status === 'paid' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-yellow-500 text-black'
                }>
                  {data.payment.status.toUpperCase()}
                </Badge>
              </div>
              {data.payment.transactionId && (
                <div className="flex justify-between">
                  <span className="text-gray-700">Transaction ID</span>
                  <span className="font-medium font-mono">{data.payment.transactionId}</span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="border-t border-gray-200 pt-6">
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center space-x-4">
                <CheckCircle className="w-6 h-6 text-green-500" />
                <span className="text-green-600 font-medium">
                  Service completed successfully!
                </span>
              </div>
              <p className="text-gray-600 text-sm">
                Thank you for choosing Servanza. We appreciate your business and hope to serve you again.
              </p>
              <div className="space-y-2 text-xs text-gray-500">
                <p>Questions about this invoice? Contact us at support@servanza.com or +91 98765 43210</p>
                <p>Generated on {new Date().toLocaleDateString()} | Valid for 30 days from service date</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}