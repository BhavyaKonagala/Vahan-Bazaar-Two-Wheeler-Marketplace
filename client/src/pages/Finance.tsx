import { useLocation } from 'wouter';
import Header from "@/components/Header";
import FinancialTools from "@/components/FinancialTools";

export default function FinancePage() {
  const [, navigate] = useLocation();

  const handleAuthClick = () => {
    console.log('Auth button clicked');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onAuthClick={handleAuthClick} />
      
      <main>
        {/* Financial Tools Content */}
        <FinancialTools />
      </main>
    </div>
  );
}