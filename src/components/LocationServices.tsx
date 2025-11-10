import { useState, useEffect } from 'react';
import { MapPin, Navigation, Search, Plus, Edit, Trash2, Home, Briefcase, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';

interface SavedAddress {
  id: string;
  label: string;
  address: string;
  type: 'home' | 'work' | 'other';
  coordinates?: { lat: number; lng: number };
  isDefault: boolean;
}

interface LocationServicesProps {
  onAddressSelect?: (address: string) => void;
  onClose?: () => void;
}

export function LocationServices({ onAddressSelect, onClose }: LocationServicesProps) {
  const [currentLocation, setCurrentLocation] = useState<string>('');
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>([
    {
      id: '1',
      label: 'Home',
      address: 'Shapoorji Pallonji Shukhobristi, New Town, Kolkata - 700135',
      type: 'home',
      isDefault: true
    },
    {
      id: '2',
      label: 'Office',
      address: 'Salt Lake Sector V, Kolkata - 700091',
      type: 'work',
      isDefault: false
    },
    {
      id: '3',
      label: 'Mom\'s Place',
      address: 'Park Street, Kolkata - 700016',
      type: 'other',
      isDefault: false
    }
  ]);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newAddress, setNewAddress] = useState({
    label: '',
    address: '',
    type: 'other' as const
  });

  const detectLocation = () => {
    setIsGettingLocation(true);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          // In a real app, you would reverse geocode these coordinates
          // For demo, we'll use a mock address
          const mockAddress = 'Current Location: Salt Lake, Kolkata - 700064';
          setCurrentLocation(mockAddress);
          setIsGettingLocation(false);
        },
        (error) => {
          console.error('Location error:', error);
          setCurrentLocation('Unable to detect location');
          setIsGettingLocation(false);
        }
      );
    } else {
      setCurrentLocation('Geolocation not supported');
      setIsGettingLocation(false);
    }
  };

  const getAddressIcon = (type: string) => {
    switch (type) {
      case 'home': return Home;
      case 'work': return Briefcase;
      default: return Heart;
    }
  };

  const getAddressColor = (type: string) => {
    switch (type) {
      case 'home': return 'text-green-500';
      case 'work': return 'text-blue-500';
      default: return 'text-purple-500';
    }
  };

  const handleSaveAddress = () => {
    if (newAddress.label && newAddress.address) {
      const address: SavedAddress = {
        id: Date.now().toString(),
        ...newAddress,
        isDefault: savedAddresses.length === 0
      };
      setSavedAddresses(prev => [...prev, address]);
      setNewAddress({ label: '', address: '', type: 'other' });
      setIsAddingNew(false);
    }
  };

  const handleDeleteAddress = (id: string) => {
    setSavedAddresses(prev => prev.filter(addr => addr.id !== id));
  };

  const handleSetDefault = (id: string) => {
    setSavedAddresses(prev =>
      prev.map(addr => ({
        ...addr,
        isDefault: addr.id === id
      }))
    );
  };

  const handleSelectAddress = (address: string) => {
    if (onAddressSelect) {
      onAddressSelect(address);
    }
  };

  useEffect(() => {
    detectLocation();
  }, []);

  return (
    <div className="space-y-6">
      {/* Current Location Detection */}
      <Card className="bg-gray-800/80 backdrop-blur-xl border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center space-x-2">
            <Navigation className="w-5 h-5 text-green-500" />
            <span>Current Location</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="flex-1">
              {currentLocation ? (
                <p className="text-gray-300">{currentLocation}</p>
              ) : (
                <p className="text-gray-500">Location not detected</p>
              )}
            </div>
            <Button
              onClick={detectLocation}
              disabled={isGettingLocation}
              className="bg-green-500 hover:bg-green-600 text-black"
            >
              {isGettingLocation ? 'Detecting...' : 'Detect'}
            </Button>
          </div>
          {currentLocation && (
            <Button
              onClick={() => handleSelectAddress(currentLocation)}
              variant="outline"
              className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              Use Current Location
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Search Addresses */}
      <Card className="bg-gray-800/80 backdrop-blur-xl border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center space-x-2">
            <Search className="w-5 h-5 text-green-500" />
            <span>Search Address</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-2">
            <Input
              placeholder="Enter area, landmark, or full address..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-gray-700 border-gray-600 text-white flex-1"
            />
            <Button className="bg-green-500 hover:bg-green-600 text-black">
              <Search className="w-4 h-4" />
            </Button>
          </div>
          {searchQuery && (
            <div className="mt-3 space-y-2">
              {/* Mock search results */}
              {[
                'Shapoorji Pallonji Shukhobristi, New Town, Kolkata',
                'Salt Lake Stadium, Bidhannagar, Kolkata',
                'City Centre Mall, Salt Lake, Kolkata'
              ]
                .filter(result => 
                  result.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((result, index) => (
                  <div 
                    key={index}
                    className="p-3 bg-gray-700/50 rounded-lg cursor-pointer hover:bg-gray-700 transition-colors"
                    onClick={() => handleSelectAddress(result)}
                  >
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-300">{result}</span>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Saved Addresses */}
      <Card className="bg-gray-800/80 backdrop-blur-xl border-gray-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-white flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-green-500" />
              <span>Saved Addresses</span>
            </CardTitle>
            <Button
              onClick={() => setIsAddingNew(true)}
              size="sm"
              className="bg-green-500 hover:bg-green-600 text-black"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add New
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Add New Address Form */}
          {isAddingNew && (
            <Card className="border-green-500/20 bg-green-500/5">
              <CardContent className="pt-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-gray-300">Address Label</Label>
                    <Input
                      placeholder="e.g., Home, Office"
                      value={newAddress.label}
                      onChange={(e) => setNewAddress(prev => ({ ...prev, label: e.target.value }))}
                      className="bg-gray-700 border-gray-600 text-white"
                    />
                  </div>
                  <div>
                    <Label className="text-gray-300">Type</Label>
                    <select
                      value={newAddress.type}
                      onChange={(e) => setNewAddress(prev => ({ ...prev, type: e.target.value as any }))}
                      className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md text-white"
                    >
                      <option value="home">Home</option>
                      <option value="work">Work</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <Label className="text-gray-300">Full Address</Label>
                  <Input
                    placeholder="Enter complete address"
                    value={newAddress.address}
                    onChange={(e) => setNewAddress(prev => ({ ...prev, address: e.target.value }))}
                    className="bg-gray-700 border-gray-600 text-white"
                  />
                </div>
                <div className="flex space-x-2">
                  <Button 
                    onClick={handleSaveAddress}
                    className="bg-green-500 hover:bg-green-600 text-black flex-1"
                  >
                    Save Address
                  </Button>
                  <Button 
                    onClick={() => setIsAddingNew(false)}
                    variant="outline"
                    className="border-gray-600 text-gray-300 flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Address List */}
          <div className="space-y-3">
            {savedAddresses.map((address) => {
              const IconComponent = getAddressIcon(address.type);
              return (
                <div 
                  key={address.id}
                  className="p-4 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors group"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <IconComponent className={`w-5 h-5 ${getAddressColor(address.type)}`} />
                        <h4 className="text-white font-medium">{address.label}</h4>
                        {address.isDefault && (
                          <Badge className="bg-green-500 text-black text-xs">
                            Default
                          </Badge>
                        )}
                      </div>
                      <p className="text-gray-300 text-sm">{address.address}</p>
                    </div>
                    <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleSetDefault(address.id)}
                        disabled={address.isDefault}
                        className="text-gray-400 hover:text-green-400 p-1"
                      >
                        <Home className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-gray-400 hover:text-blue-400 p-1"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDeleteAddress(address.id)}
                        className="text-gray-400 hover:text-red-400 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <Button
                    onClick={() => handleSelectAddress(address.address)}
                    variant="outline"
                    size="sm"
                    className="w-full mt-3 border-gray-600 text-gray-300 hover:bg-gray-600"
                  >
                    Use This Address
                  </Button>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Popular Areas */}
      <Card className="bg-gray-800/80 backdrop-blur-xl border-gray-700">
        <CardHeader>
          <CardTitle className="text-white">Popular Areas in Kolkata</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {[
              'Salt Lake City',
              'Park Street',
              'New Town',
              'Ballygunge',
              'Alipore',
              'Garia',
              'Howrah',
              'Dum Dum'
            ].map((area) => (
              <Button
                key={area}
                variant="outline"
                size="sm"
                onClick={() => handleSelectAddress(`${area}, Kolkata`)}
                className="border-gray-600 text-gray-300 hover:bg-gray-700 text-left justify-start"
              >
                {area}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}