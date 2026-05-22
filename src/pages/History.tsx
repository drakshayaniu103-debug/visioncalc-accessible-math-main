import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { voiceService } from '@/services/voiceService';

interface CalculationRecord {
  id: string;
  expression: string;
  result: string;
  created_at: string;
}

const History = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [history, setHistory] = useState<CalculationRecord[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      fetchHistory();
    }
  }, [user]);

  const fetchHistory = async () => {
    if (!user) return;

    setLoadingHistory(true);
    const { data, error } = await supabase
      .from('calculation_history')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to load calculation history",
        variant: "destructive",
      });
    } else {
      setHistory(data || []);
    }
    setLoadingHistory(false);
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase
      .from('calculation_history')
      .delete()
      .eq('id', id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to delete calculation",
        variant: "destructive",
      });
    } else {
      setHistory(prev => prev.filter(item => item.id !== id));
      voiceService.speak('Calculation deleted', 'high');
      toast({
        title: "Success",
        description: "Calculation deleted successfully",
      });
    }
  };

  const handleClearAll = async () => {
    if (!user) return;

    const { error } = await supabase
      .from('calculation_history')
      .delete()
      .eq('user_id', user.id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to clear history",
        variant: "destructive",
      });
    } else {
      setHistory([]);
      voiceService.speak('History cleared', 'high');
      toast({
        title: "Success",
        description: "History cleared successfully",
      });
    }
  };

  if (loading || loadingHistory) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-xl">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <Button
            onClick={() => navigate('/calculator')}
            variant="outline"
            size="icon"
            aria-label="Back to calculator"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-3xl font-bold text-foreground">Calculation History</h1>
          <Button
            onClick={handleClearAll}
            variant="destructive"
            aria-label="Clear all history"
            disabled={history.length === 0}
          >
            Clear All
          </Button>
        </header>

        {history.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-xl text-muted-foreground">No calculations yet</p>
              <p className="text-sm text-muted-foreground mt-2">
                Your calculation history will appear here
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {history.map((item) => (
              <Card key={item.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg font-mono text-muted-foreground">
                        {item.expression}
                      </CardTitle>
                      <p className="text-2xl font-bold mt-2">{item.result}</p>
                      <p className="text-sm text-muted-foreground mt-2">
                        {new Date(item.created_at).toLocaleString()}
                      </p>
                    </div>
                    <Button
                      onClick={() => handleDelete(item.id)}
                      variant="ghost"
                      size="icon"
                      aria-label="Delete calculation"
                    >
                      <Trash2 className="h-5 w-5" />
                    </Button>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
