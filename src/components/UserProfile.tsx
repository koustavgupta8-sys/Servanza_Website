import { useState } from 'react';
import { X, Edit, MapPin, Phone, Mail, Calendar, Star, CreditCard, Camera } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';

interface UserProfileProps {
  isOpen: boolean;
  onClose: () => void;
}

interface UserData {
  name: string;
  email: string;
  phone: string;
  address: string;
  avatar?: string;
}

export function UserProfile({ isOpen, onClose }: UserProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState<UserData>({
    name: 'Rahul Sharma',
    email: 'rahul.sharma@email.com',
    phone: '+91 98765 43210',
    address: 'Shapoorji Pallonji Shukhobristi, New Town, Kolkata - 700135'
  });

  const [editData, setEditData] = useState({ ...userData });

  const bookingHistory = [
    { 
      id: '1', 
      service: 'Kitchen Deep Clean', 
      date: '2024-01-15', 
      amount: 149, 
      status: 'Completed',
      rating: 5
    },
    { 
      id: '2', 
      service: '2 BHK Shine Pack', 
      date: '2024-01-20', 
      amount: 2199, 
      status: 'Completed',
      rating: 4
    },
    { 
      id: '3', 
      service: 'Bathroom Cleaning', 
      date: '2024-01-25', 
      amount: 299, 
      status: 'Upcoming',
      rating: 0
    }
  ];

  const handleSave = () => {
    setUserData({ ...editData });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({ ...userData });
    setIsEditing(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Profile Panel */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-gradient-to-b from-gray-900 to-black shadow-2xl border-l border-green-500/20 overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">My Profile</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Profile Info */}
          <Card className="bg-gray-800/50 border-gray-700 mb-6">
            <CardContent className="p-6">
              <div className="text-center mb-6">
                <div className="relative inline-block">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={userData.avatar} />
                    <AvatarFallback className="bg-green-500 text-black text-2xl font-bold">
                      {userData.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  {isEditing && (
                    <Button
                      size="sm"
                      className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full bg-green-500 hover:bg-green-600 text-black p-0"
                    >
                      <Camera className="w-4 h-4" />
                    </Button>
                  )}
                </div>
                <div className="mt-4 flex items-center justify-center space-x-2">
                  <Badge className="bg-green-500 text-black">Premium Member</Badge>
                  <Badge className="bg-yellow-500 text-black">
                    <Star className="w-3 h-3 mr-1" />
                    4.8
                  </Badge>
                </div>
              </div>

              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <Label className="text-gray-300">Full Name</Label>
                    <Input
                      value={editData.name}
                      onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                      className="bg-gray-700 border-gray-600 text-white"
                    />
                  </div>
                  <div>
                    <Label className="text-gray-300">Email</Label>
                    <Input
                      value={editData.email}
                      onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                      className="bg-gray-700 border-gray-600 text-white"
                    />
                  </div>
                  <div>
                    <Label className="text-gray-300">Phone</Label>
                    <Input
                      value={editData.phone}
                      onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                      className="bg-gray-700 border-gray-600 text-white"
                    />
                  </div>
                  <div>
                    <Label className="text-gray-300">Address</Label>
                    <Input
                      value={editData.address}
                      onChange={(e) => setEditData({ ...editData, address: e.target.value })}
                      className="bg-gray-700 border-gray-600 text-white"
                    />
                  </div>
                  <div className="flex space-x-2 pt-4">
                    <Button onClick={handleSave} className="bg-green-500 hover:bg-green-600 text-black flex-1">
                      Save Changes
                    </Button>
                    <Button onClick={handleCancel} variant="outline" className="border-gray-600 text-gray-300 flex-1">
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-gray-300">
                    <Mail className="w-4 h-4 text-green-500" />
                    <span className="text-sm">{userData.email}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-300">
                    <Phone className="w-4 h-4 text-green-500" />
                    <span className="text-sm">{userData.phone}</span>
                  </div>
                  <div className="flex items-start space-x-3 text-gray-300">
                    <MapPin className="w-4 h-4 text-green-500 mt-0.5" />
                    <span className="text-sm">{userData.address}</span>
                  </div>
                  <Button
                    onClick={() => setIsEditing(true)}
                    variant="outline"
                    className="w-full border-green-500 text-green-500 hover:bg-green-500 hover:text-black"
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <Card className="bg-gray-800/50 border-gray-700">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-500">12</div>
                <div className="text-xs text-gray-400">Services</div>
              </CardContent>
            </Card>
            <Card className="bg-gray-800/50 border-gray-700">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-500">₹8.5K</div>
                <div className="text-xs text-gray-400">Saved</div>
              </CardContent>
            </Card>
            <Card className="bg-gray-800/50 border-gray-700">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-500">4.8★</div>
                <div className="text-xs text-gray-400">Rating</div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Bookings */}
          <Card className="bg-gray-800/50 border-gray-700 mb-6">
            <CardHeader>
              <CardTitle className="text-white flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>Recent Bookings</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-0">
                {bookingHistory.map((booking) => (
                  <div key={booking.id} className="p-4 border-b border-gray-700 last:border-b-0">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-white">{booking.service}</h4>
                      <Badge 
                        className={
                          booking.status === 'Completed' 
                            ? 'bg-green-500 text-black' 
                            : 'bg-yellow-500 text-black'
                        }
                      >
                        {booking.status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">{booking.date}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-300">₹{booking.amount}</span>
                        {booking.rating > 0 && (
                          <div className="flex items-center space-x-1">
                            <Star className="w-3 h-3 text-yellow-400 fill-current" />
                            <span className="text-yellow-400 text-xs">{booking.rating}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-700">
              <CreditCard className="w-4 h-4 mr-2" />
              Payment Methods
            </Button>
            <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-700">
              <MapPin className="w-4 h-4 mr-2" />
              Saved Addresses
            </Button>
            <Button 
              variant="outline" 
              className="w-full border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
            >
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}