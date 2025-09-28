import { useLocation } from 'wouter';
import Header from "@/components/Header";
import DealerShowroom from "@/components/DealerShowroom";

export default function DealersPage() {
  const [, navigate] = useLocation();

  const handleAuthClick = () => {
    console.log('Auth button clicked');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={handleAuthClick} />
      
      <main>
        {/* Dealers Content */}
        <DealerShowroom />
      </main>
    </div>
  );
}