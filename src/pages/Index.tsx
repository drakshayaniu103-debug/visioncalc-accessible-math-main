import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calculator } from 'lucide-react';

const Index = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      navigate('/calculator');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-xl">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl text-center">
        <CardHeader className="space-y-4">
          <div className="flex justify-center">
            <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
              <Calculator className="h-10 w-10 text-primary" />
            </div>
          </div>
          <CardTitle className="text-4xl font-bold">VisionCalc</CardTitle>
          <CardDescription className="text-xl">
            A basic scientific calculator for visually impaired people, equipped with Braille language keyboard
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4 text-left bg-secondary/30 p-6 rounded-lg">
            <h3 className="font-semibold text-lg">Accessibility Features:</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Braille-style virtual keyboard with tactile dots</li>
              <li>• Voice output for all interactions (Text-to-Speech)</li>
              <li>• High contrast design for better visibility</li>
              <li>• Adjustable font sizes</li>
              <li>• Scientific calculator functions</li>
              <li>• Calculation history saved to your account</li>
            </ul>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => navigate('/signup')}
              size="lg"
              className="text-lg h-14"
            >
              Get Started
            </Button>
            <Button
              onClick={() => navigate('/login')}
              variant="outline"
              size="lg"
              className="text-lg h-14"
            >
              Sign In
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Index;
