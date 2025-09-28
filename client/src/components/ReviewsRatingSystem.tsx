import { useState, useEffect } from 'react';
import { 
  Star, 
  ThumbsUp, 
  ThumbsDown, 
  MessageSquare, 
  Filter, 
  ArrowUpDown, 
  Image as ImageIcon,
  Plus,
  Search,
  Camera,
  User,
  Calendar,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

interface Review {
  id: string;
  userId: string;
  vehicleId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  content: string;
  pros: string[];
  cons: string[];
  images: string[];
  helpfulCount: number;
  notHelpfulCount: number;
  verified: boolean;
  ownershipDuration: string;
  mileageDriven: number;
  date: string;
  category: 'user' | 'expert';
  replies: ReviewReply[];
}

interface ReviewReply {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  date: string;
  isDealer: boolean;
}

interface ExpertReview {
  id: string;
  expertId: string;
  expertName: string;
  expertAvatar?: string;
  vehicleId: string;
  title: string;
  content: string;
  rating: number;
  categories: {
    performance: number;
    comfort: number;
    fuelEconomy: number;
    design: number;
    features: number;
    valueForMoney: number;
  };
  pros: string[];
  cons: string[];
  verdict: string;
  images: string[];
  videoUrl?: string;
  date: string;
  readTime: number;
}

interface ReviewStats {
  totalReviews: number;
  averageRating: number;
  ratingDistribution: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  recommendationPercentage: number;
}

export default function ReviewsRatingSystem() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [expertReviews, setExpertReviews] = useState<ExpertReview[]>([]);
  const [reviewStats, setReviewStats] = useState<ReviewStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [filterRating, setFilterRating] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [searchTerm, setSearchTerm] = useState('');
  const [showWriteReview, setShowWriteReview] = useState(false);
  const [reviewType, setReviewType] = useState('user');

  // New review form
  const [newReview, setNewReview] = useState({
    rating: 5,
    title: '',
    content: '',
    pros: [''],
    cons: [''],
    ownershipDuration: '',
    mileageDriven: 0
  });

  useEffect(() => {
    fetchReviews();
    fetchExpertReviews();
    fetchReviewStats();
  }, []);

  const fetchReviews = async () => {
    try {
      const mockReviews: Review[] = [
        {
          id: 'review-1',
          userId: 'user-1',
          vehicleId: 'vehicle-1',
          userName: 'Rajesh Kumar',
          userAvatar: '/api/placeholder/40/40',
          rating: 5,
          title: 'Excellent bike for long rides',
          content: 'I have been using this bike for over 6 months now and it has been an amazing experience. The comfort, performance, and fuel efficiency are all top-notch.',
          pros: ['Excellent fuel efficiency', 'Comfortable seating', 'Smooth engine', 'Great build quality'],
          cons: ['Slightly expensive maintenance', 'Limited service centers'],
          images: ['/api/placeholder/400/300', '/api/placeholder/400/300'],
          helpfulCount: 24,
          notHelpfulCount: 2,
          verified: true,
          ownershipDuration: '6 months',
          mileageDriven: 8500,
          date: '2024-01-20',
          category: 'user',
          replies: [
            {
              id: 'reply-1',
              userId: 'dealer-1',
              userName: 'Royal Enfield Delhi',
              content: 'Thank you for your positive feedback! We are glad you are enjoying your Continental GT 650.',
              date: '2024-01-21',
              isDealer: true
            }
          ]
        },
        {
          id: 'review-2',
          userId: 'user-2',
          vehicleId: 'vehicle-1',
          userName: 'Priya Sharma',
          rating: 4,
          title: 'Good bike with minor issues',
          content: 'Overall a decent bike but had some initial issues with the gear shifting which was resolved after the first service.',
          pros: ['Good performance', 'Stylish design', 'Good mileage'],
          cons: ['Initial gear issues', 'Heavy for city riding'],
          images: [],
          helpfulCount: 12,
          notHelpfulCount: 1,
          verified: true,
          ownershipDuration: '3 months',
          mileageDriven: 4200,
          date: '2024-01-18',
          category: 'user',
          replies: []
        }
      ];
      setReviews(mockReviews);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const fetchExpertReviews = async () => {
    try {
      const mockExpertReviews: ExpertReview[] = [
        {
          id: 'expert-1',
          expertId: 'expert-1',
          expertName: 'Automotive Expert - CarGuru',
          expertAvatar: '/api/placeholder/40/40',
          vehicleId: 'vehicle-1',
          title: 'Royal Enfield Continental GT 650 - Comprehensive Review',
          content: 'The Continental GT 650 is Royal Enfield\'s flagship offering that combines classic styling with modern engineering...',
          rating: 4.5,
          categories: {
            performance: 8.5,
            comfort: 7.5,
            fuelEconomy: 8.0,
            design: 9.0,
            features: 7.0,
            valueForMoney: 8.0
          },
          pros: [
            'Excellent twin-cylinder engine',
            'Classic café racer styling',
            'Good build quality',
            'Competitive pricing'
          ],
          cons: [
            'Limited storage options',
            'Firm suspension setup',
            'Wind protection could be better'
          ],
          verdict: 'The Continental GT 650 is an excellent choice for enthusiasts who want a modern classic with genuine performance credentials.',
          images: ['/api/placeholder/600/400', '/api/placeholder/600/400'],
          videoUrl: 'https://example.com/review-video',
          date: '2024-01-15',
          readTime: 8
        }
      ];
      setExpertReviews(mockExpertReviews);
    } catch (error) {
      console.error('Error fetching expert reviews:', error);
    }
  };

  const fetchReviewStats = async () => {
    try {
      const mockStats: ReviewStats = {
        totalReviews: 156,
        averageRating: 4.3,
        ratingDistribution: {
          5: 68,
          4: 45,
          3: 28,
          2: 10,
          1: 5
        },
        recommendationPercentage: 85
      };
      setReviewStats(mockStats);
    } catch (error) {
      console.error('Error fetching review stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVoteHelpful = (reviewId: string, helpful: boolean) => {
    setReviews(prev => prev.map(review => {
      if (review.id === reviewId) {
        return {
          ...review,
          helpfulCount: helpful ? review.helpfulCount + 1 : review.helpfulCount,
          notHelpfulCount: !helpful ? review.notHelpfulCount + 1 : review.notHelpfulCount
        };
      }
      return review;
    }));
  };

  const handleSubmitReview = () => {
    // Submit review logic here
    console.log('Submitting review:', newReview);
    setShowWriteReview(false);
    // Reset form
    setNewReview({
      rating: 5,
      title: '',
      content: '',
      pros: [''],
      cons: [''],
      ownershipDuration: '',
      mileageDriven: 0
    });
  };

  const addProsCons = (type: 'pros' | 'cons') => {
    setNewReview(prev => ({
      ...prev,
      [type]: [...prev[type], '']
    }));
  };

  const updateProsCons = (type: 'pros' | 'cons', index: number, value: string) => {
    setNewReview(prev => ({
      ...prev,
      [type]: prev[type].map((item, i) => i === index ? value : item)
    }));
  };

  const removeProsCons = (type: 'pros' | 'cons', index: number) => {
    setNewReview(prev => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index)
    }));
  };

  const filteredReviews = reviews.filter(review => {
    const matchesRating = filterRating === 'all' || review.rating.toString() === filterRating;
    const matchesSearch = review.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.userName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesRating && matchesSearch;
  });

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      case 'oldest':
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      case 'rating-high':
        return b.rating - a.rating;
      case 'rating-low':
        return a.rating - b.rating;
      case 'helpful':
        return b.helpfulCount - a.helpfulCount;
      default:
        return 0;
    }
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Reviews & Ratings</h1>
          <p className="text-muted-foreground">Real user experiences and expert opinions</p>
        </div>
        <Dialog open={showWriteReview} onOpenChange={setShowWriteReview}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Write Review
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Write a Review</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Overall Rating</Label>
                <div className="flex items-center gap-2 mt-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-6 w-6 cursor-pointer ${
                        star <= newReview.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                      }`}
                      onClick={() => setNewReview(prev => ({ ...prev, rating: star }))}
                    />
                  ))}
                  <span className="ml-2 font-medium">{newReview.rating}/5</span>
                </div>
              </div>

              <div>
                <Label>Review Title</Label>
                <Input
                  value={newReview.title}
                  onChange={(e) => setNewReview(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Brief title for your review"
                />
              </div>

              <div>
                <Label>Detailed Review</Label>
                <Textarea
                  value={newReview.content}
                  onChange={(e) => setNewReview(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Share your detailed experience..."
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Ownership Duration</Label>
                  <Select
                    value={newReview.ownershipDuration}
                    onValueChange={(value) => setNewReview(prev => ({ ...prev, ownershipDuration: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="less-than-1-month">Less than 1 month</SelectItem>
                      <SelectItem value="1-3-months">1-3 months</SelectItem>
                      <SelectItem value="3-6-months">3-6 months</SelectItem>
                      <SelectItem value="6-12-months">6-12 months</SelectItem>
                      <SelectItem value="1-2-years">1-2 years</SelectItem>
                      <SelectItem value="more-than-2-years">More than 2 years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Mileage Driven (km)</Label>
                  <Input
                    type="number"
                    value={newReview.mileageDriven}
                    onChange={(e) => setNewReview(prev => ({ ...prev, mileageDriven: Number(e.target.value) }))}
                    placeholder="Total km driven"
                  />
                </div>
              </div>

              <div>
                <Label>Pros</Label>
                <div className="space-y-2">
                  {newReview.pros.map((pro, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={pro}
                        onChange={(e) => updateProsCons('pros', index, e.target.value)}
                        placeholder="What did you like?"
                      />
                      {newReview.pros.length > 1 && (
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => removeProsCons('pros', index)}
                        >
                          ×
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => addProsCons('pros')}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add Pro
                  </Button>
                </div>
              </div>

              <div>
                <Label>Cons</Label>
                <div className="space-y-2">
                  {newReview.cons.map((con, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={con}
                        onChange={(e) => updateProsCons('cons', index, e.target.value)}
                        placeholder="What could be improved?"
                      />
                      {newReview.cons.length > 1 && (
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => removeProsCons('cons', index)}
                        >
                          ×
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => addProsCons('cons')}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add Con
                  </Button>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowWriteReview(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSubmitReview}>
                  Submit Review
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Review Stats */}
      {reviewStats && (
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {reviewStats.averageRating}
                </div>
                <div className="flex justify-center mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-5 w-5 ${
                        star <= Math.round(reviewStats.averageRating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  Based on {reviewStats.totalReviews} reviews
                </p>
              </div>

              <div className="space-y-2">
                {[5, 4, 3, 2, 1].map((rating) => (
                  <div key={rating} className="flex items-center gap-2">
                    <span className="text-sm w-4">{rating}</span>
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <Progress
                      value={(reviewStats.ratingDistribution[rating as keyof typeof reviewStats.ratingDistribution] / reviewStats.totalReviews) * 100}
                      className="flex-1 h-2"
                    />
                    <span className="text-sm w-8">
                      {reviewStats.ratingDistribution[rating as keyof typeof reviewStats.ratingDistribution]}
                    </span>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {reviewStats.recommendationPercentage}%
                </div>
                <p className="text-sm text-muted-foreground">
                  Users recommend this vehicle
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Expert Reviews */}
      {expertReviews.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Expert Reviews</h2>
          {expertReviews.map((expertReview) => (
            <Card key={expertReview.id} className="border-l-4 border-l-blue-500">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={expertReview.expertAvatar} />
                    <AvatarFallback>
                      <User className="h-6 w-6" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-lg">{expertReview.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          By {expertReview.expertName} • {expertReview.readTime} min read
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600">
                          {expertReview.rating}
                        </div>
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-4 w-4 ${
                                star <= Math.round(expertReview.rating)
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4">{expertReview.content}</p>

                    {/* Category Ratings */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                      {Object.entries(expertReview.categories).map(([category, score]) => (
                        <div key={category} className="text-center">
                          <div className="text-lg font-bold text-blue-600">
                            {score}/10
                          </div>
                          <div className="text-sm text-muted-foreground capitalize">
                            {category.replace(/([A-Z])/g, ' $1').trim()}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <h4 className="font-semibold text-green-600 mb-2">Pros</h4>
                        <ul className="space-y-1">
                          {expertReview.pros.map((pro, index) => (
                            <li key={index} className="flex items-center gap-2 text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              {pro}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-red-600 mb-2">Cons</h4>
                        <ul className="space-y-1">
                          {expertReview.cons.map((con, index) => (
                            <li key={index} className="flex items-center gap-2 text-sm">
                              <AlertCircle className="h-4 w-4 text-red-500" />
                              {con}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">Expert Verdict</h4>
                      <p className="text-sm">{expertReview.verdict}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Filters and Search */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search reviews..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={filterRating} onValueChange={setFilterRating}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Ratings</SelectItem>
            <SelectItem value="5">5 Stars</SelectItem>
            <SelectItem value="4">4 Stars</SelectItem>
            <SelectItem value="3">3 Stars</SelectItem>
            <SelectItem value="2">2 Stars</SelectItem>
            <SelectItem value="1">1 Star</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest First</SelectItem>
            <SelectItem value="oldest">Oldest First</SelectItem>
            <SelectItem value="rating-high">Highest Rated</SelectItem>
            <SelectItem value="rating-low">Lowest Rated</SelectItem>
            <SelectItem value="helpful">Most Helpful</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* User Reviews */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">User Reviews</h2>
        {sortedReviews.map((review) => (
          <Card key={review.id}>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <Avatar>
                  <AvatarImage src={review.userAvatar} />
                  <AvatarFallback>
                    {review.userName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">{review.userName}</h4>
                        {review.verified && (
                          <Badge variant="default" className="text-xs">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Verified
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(review.date).toLocaleDateString()}</span>
                        <span>•</span>
                        <span>{review.ownershipDuration} ownership</span>
                        <span>•</span>
                        <span>{review.mileageDriven.toLocaleString()} km driven</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${
                              star <= review.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {review.rating}/5
                      </div>
                    </div>
                  </div>

                  <h3 className="font-semibold mb-2">{review.title}</h3>
                  <p className="text-gray-600 mb-4">{review.content}</p>

                  {(review.pros.length > 0 || review.cons.length > 0) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      {review.pros.length > 0 && (
                        <div>
                          <h4 className="font-semibold text-green-600 mb-2">Pros</h4>
                          <ul className="space-y-1">
                            {review.pros.map((pro, index) => (
                              <li key={index} className="flex items-center gap-2 text-sm">
                                <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                                {pro}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {review.cons.length > 0 && (
                        <div>
                          <h4 className="font-semibold text-red-600 mb-2">Cons</h4>
                          <ul className="space-y-1">
                            {review.cons.map((con, index) => (
                              <li key={index} className="flex items-center gap-2 text-sm">
                                <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
                                {con}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}

                  {review.images.length > 0 && (
                    <div className="flex gap-2 mb-4">
                      {review.images.map((image, index) => (
                        <div key={index} className="w-20 h-20 bg-gray-200 rounded overflow-hidden">
                          <img
                            src={image}
                            alt={`Review image ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleVoteHelpful(review.id, true)}
                      >
                        <ThumbsUp className="h-4 w-4 mr-1" />
                        Helpful ({review.helpfulCount})
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleVoteHelpful(review.id, false)}
                      >
                        <ThumbsDown className="h-4 w-4 mr-1" />
                        Not Helpful ({review.notHelpfulCount})
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MessageSquare className="h-4 w-4 mr-1" />
                        Reply
                      </Button>
                    </div>
                  </div>

                  {review.replies.length > 0 && (
                    <div className="mt-4 pl-4 border-l-2 border-gray-200">
                      {review.replies.map((reply) => (
                        <div key={reply.id} className="flex items-start gap-3 mt-3">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={reply.userAvatar} />
                            <AvatarFallback className="text-xs">
                              {reply.userName.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-sm">{reply.userName}</span>
                              {reply.isDealer && (
                                <Badge variant="outline" className="text-xs">
                                  Dealer
                                </Badge>
                              )}
                              <span className="text-xs text-muted-foreground">
                                {new Date(reply.date).toLocaleDateString()}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{reply.content}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}