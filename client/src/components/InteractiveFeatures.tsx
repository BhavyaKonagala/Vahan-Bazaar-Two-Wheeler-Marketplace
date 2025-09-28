import React, { useState, useEffect } from 'react';
import { Bell, MessageCircle, X, Send, Phone, Video, Minimize2, Maximize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';

// Live Chat Component
export function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hello! How can I help you find your perfect vehicle today?',
      timestamp: new Date(),
      user: { name: 'VahanBot', avatar: '' }
    }
  ]);

  const sendMessage = () => {
    if (!message.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      type: 'user',
      content: message,
      timestamp: new Date(),
      user: { name: 'You', avatar: '' }
    };

    setMessages([...messages, newMessage]);
    setMessage('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        type: 'bot',
        content: 'Thank you for your message! Let me help you with that. Would you like to schedule a test ride or get more information about financing options?',
        timestamp: new Date(),
        user: { name: 'VahanBot', avatar: '' }
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const quickReplies = [
    'Looking for bikes under ₹1L',
    'Electric vehicle options',
    'Financing help',
    'Schedule test ride'
  ];

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 rounded-full w-14 h-14 shadow-lg z-50"
        size="icon"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    );
  }

  return (
    <Card className={`fixed bottom-4 right-4 w-80 shadow-xl z-50 transition-all ${isMinimized ? 'h-14' : 'h-96'}`}>
      <CardHeader className="p-3 bg-primary text-primary-foreground rounded-t-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Avatar className="w-8 h-8">
              <AvatarFallback>VB</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-sm">VahanBot</p>
              <p className="text-xs opacity-90">Online</p>
            </div>
          </div>
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-primary-foreground hover:bg-white/20"
              onClick={() => setIsMinimized(!isMinimized)}
            >
              {isMinimized ? <Maximize2 className="h-3 w-3" /> : <Minimize2 className="h-3 w-3" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-primary-foreground hover:bg-white/20"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardHeader>

      {!isMinimized && (
        <CardContent className="p-0 flex flex-col h-80">
          <ScrollArea className="flex-1 p-3">
            <div className="space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[70%] p-2 rounded-lg text-sm ${
                      msg.type === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Quick Replies */}
          <div className="p-2 border-t">
            <div className="flex flex-wrap gap-1 mb-2">
              {quickReplies.map((reply, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="text-xs h-6"
                  onClick={() => setMessage(reply)}
                >
                  {reply}
                </Button>
              ))}
            </div>
          </div>

          {/* Message Input */}
          <div className="p-3 border-t">
            <div className="flex space-x-2">
              <Input
                placeholder="Type your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                className="flex-1 text-sm"
              />
              <Button size="icon" onClick={sendMessage} className="h-8 w-8">
                <Send className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
}

// Notifications Panel
export function NotificationsPanel() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'price_drop',
      title: 'Price Drop Alert!',
      message: 'Honda CB350 price dropped by ₹5,000',
      time: '2 mins ago',
      read: false,
      vehicleId: '1'
    },
    {
      id: 2,
      type: 'test_ride',
      title: 'Test Ride Confirmed',
      message: 'Your test ride for Yamaha MT-15 is scheduled for today at 3 PM',
      time: '1 hour ago',
      read: false,
      vehicleId: '2'
    },
    {
      id: 3,
      type: 'review',
      title: 'New Review',
      message: 'Someone reviewed a vehicle you\'re interested in',
      time: '3 hours ago',
      read: true,
      vehicleId: '3'
    }
  ]);

  const [isOpen, setIsOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'price_drop':
        return '💰';
      case 'test_ride':
        return '🏍️';
      case 'review':
        return '⭐';
      default:
        return '📢';
    }
  };

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="icon"
        className="relative"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
            {unreadCount}
          </Badge>
        )}
      </Button>

      {isOpen && (
        <Card className="absolute right-0 top-12 w-80 shadow-xl z-50">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Notifications</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setNotifications(notifications.map(n => ({ ...n, read: true })))}
              >
                Mark all read
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-80">
              <div className="divide-y">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 hover:bg-muted/50 cursor-pointer ${
                      !notification.read ? 'bg-blue-50/50' : ''
                    }`}
                    onClick={() => markAsRead(notification.id)}
                  >
                    <div className="flex items-start space-x-3">
                      <span className="text-lg">{getNotificationIcon(notification.type)}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">{notification.title}</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {notification.message}
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {notification.time}
                        </p>
                      </div>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// Recently Viewed Vehicles
export function RecentlyViewed() {
  const [recentVehicles, setRecentVehicles] = useState([
    {
      id: '1',
      name: 'Honda CB350',
      price: 185000,
      image: '/images/honda-cb350.jpg',
      viewedAt: new Date(Date.now() - 1000 * 60 * 30) // 30 mins ago
    },
    {
      id: '2',
      name: 'Yamaha MT-15',
      price: 165000,
      image: '/images/yamaha-mt15.jpg',
      viewedAt: new Date(Date.now() - 1000 * 60 * 60 * 2) // 2 hours ago
    },
    {
      id: '3',
      name: 'TVS Apache RTR 160',
      price: 125000,
      image: '/images/tvs-apache.jpg',
      viewedAt: new Date(Date.now() - 1000 * 60 * 60 * 24) // 1 day ago
    }
  ]);

  const getTimeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return `${minutes}m ago`;
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="text-lg">Recently Viewed</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {recentVehicles.map((vehicle) => (
            <div key={vehicle.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer">
              <img
                src={vehicle.image}
                alt={vehicle.name}
                className="w-12 h-12 object-cover rounded"
                onError={(e) => {
                  e.currentTarget.src = 'https://via.placeholder.com/48x48?text=Vehicle';
                }}
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{vehicle.name}</p>
                <p className="text-sm text-primary font-medium">₹{vehicle.price.toLocaleString()}</p>
              </div>
              <p className="text-xs text-muted-foreground">{getTimeAgo(vehicle.viewedAt)}</p>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full mt-4" size="sm">
          View All History
        </Button>
      </CardContent>
    </Card>
  );
}

// Smart Recommendations
export function SmartRecommendations() {
  const [recommendations, setRecommendations] = useState([
    {
      id: '1',
      name: 'Honda Shine 125',
      price: 89000,
      image: '/images/honda-shine.jpg',
      reason: 'Based on your budget preference',
      match: 95
    },
    {
      id: '2',
      name: 'Bajaj Pulsar NS160',
      price: 125000,
      image: '/images/bajaj-pulsar.jpg',
      reason: 'Similar to your recent searches',
      match: 88
    },
    {
      id: '3',
      name: 'Hero Xtreme 160R',
      price: 115000,
      image: '/images/hero-xtreme.jpg',
      reason: 'Popular in your area',
      match: 82
    }
  ]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Recommended for You</CardTitle>
        <p className="text-sm text-muted-foreground">Based on your preferences and browsing history</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recommendations.map((vehicle) => (
            <div key={vehicle.id} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted/50 cursor-pointer">
              <img
                src={vehicle.image}
                alt={vehicle.name}
                className="w-16 h-16 object-cover rounded"
                onError={(e) => {
                  e.currentTarget.src = 'https://via.placeholder.com/64x64?text=Vehicle';
                }}
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium">{vehicle.name}</p>
                <p className="text-lg font-bold text-primary">₹{vehicle.price.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">{vehicle.reason}</p>
              </div>
              <div className="text-center">
                <Badge variant="secondary" className="mb-2">
                  {vehicle.match}% match
                </Badge>
                <Button size="sm" className="w-full">
                  View Details
                </Button>
              </div>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full mt-4">
          See More Recommendations
        </Button>
      </CardContent>
    </Card>
  );
}

// Price Alert Setup
export function PriceAlertSetup({ vehicleId, currentPrice }: { vehicleId: string, currentPrice: number }) {
  const [alertPrice, setAlertPrice] = useState(currentPrice - 10000);
  const [isActive, setIsActive] = useState(false);

  const setupAlert = () => {
    setIsActive(true);
    // Here you would typically save the alert to your backend
    console.log(`Price alert set for vehicle ${vehicleId} at ₹${alertPrice}`);
  };

  return (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle className="text-lg">Price Alert</CardTitle>
        <p className="text-sm text-muted-foreground">
          Get notified when the price drops below your target
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Target Price</label>
            <Input
              type="number"
              value={alertPrice}
              onChange={(e) => setAlertPrice(Number(e.target.value))}
              placeholder="Enter target price"
            />
          </div>
          
          <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
            <div>
              <p className="text-sm font-medium">Current Price</p>
              <p className="text-lg font-bold text-primary">₹{currentPrice.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm font-medium">Target Price</p>
              <p className="text-lg font-bold text-green-600">₹{alertPrice.toLocaleString()}</p>
            </div>
          </div>

          {alertPrice < currentPrice && (
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-700">
                You'll save ₹{(currentPrice - alertPrice).toLocaleString()} if the price drops to your target!
              </p>
            </div>
          )}

          <Button 
            onClick={setupAlert} 
            className="w-full"
            disabled={isActive}
          >
            {isActive ? 'Alert Active' : 'Set Price Alert'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default {
  LiveChat,
  NotificationsPanel,
  RecentlyViewed,
  SmartRecommendations,
  PriceAlertSetup,
};