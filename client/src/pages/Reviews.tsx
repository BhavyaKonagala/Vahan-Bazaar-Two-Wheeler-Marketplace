import { useLocation } from 'wouter';
import Header from "@/components/Header";
import ReviewsRatingSystem from "@/components/ReviewsRatingSystem";

export default function ReviewsPage() {
  const [, navigate] = useLocation();

  const handleAuthClick = () => {
    console.log('Auth button clicked');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={handleAuthClick} />
      
      <main>
        {/* Reviews Content */}
        <ReviewsRatingSystem />
      </main>
    </div>
  );
}