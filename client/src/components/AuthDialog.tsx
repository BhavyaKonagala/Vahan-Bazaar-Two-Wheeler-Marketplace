import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import SignIn from './SignIn';
import SignUp from './SignUp';

type AuthMode = 'signin' | 'signup';

interface SignInData {
  email: string;
  password: string;
}

interface SignUpData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface AuthDialogProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: AuthMode;
  onSignIn?: (data: SignInData) => void;
  onSignUp?: (data: SignUpData) => void;
}

export default function AuthDialog({ 
  isOpen, 
  onClose, 
  initialMode = 'signin',
  onSignIn = () => {},
  onSignUp = () => {}
}: AuthDialogProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async (data: SignInData) => {
    setIsLoading(true);
    try {
      await onSignIn(data);
      console.log('Sign in successful');
      onClose();
    } catch (error) {
      console.error('Sign in failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async (data: SignUpData) => {
    setIsLoading(true);
    try {
      await onSignUp(data);
      console.log('Sign up successful');
      onClose();
    } catch (error) {
      console.error('Sign up failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const switchToSignUp = () => {
    setMode('signup');
  };

  const switchToSignIn = () => {
    setMode('signin');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md p-0 gap-0">
        <DialogHeader className="sr-only">
          <DialogTitle>
            {mode === 'signin' ? 'Sign In' : 'Sign Up'}
          </DialogTitle>
        </DialogHeader>
        
        <div className="p-6">
          {mode === 'signin' ? (
            <SignIn
              onSubmit={handleSignIn}
              onSwitchToSignUp={switchToSignUp}
              isLoading={isLoading}
            />
          ) : (
            <SignUp
              onSubmit={handleSignUp}
              onSwitchToSignIn={switchToSignIn}
              isLoading={isLoading}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}