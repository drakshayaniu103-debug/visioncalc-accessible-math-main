import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { evaluate } from 'mathjs';
import { Button } from '@/components/ui/button';
import { Display } from '@/components/calculator/Display';
import { BrailleKeyboard } from '@/components/calculator/BrailleKeyboard';
import { NormalKeyboard } from '@/components/calculator/NormalKeyboard';
import { ScientificKeyboard } from '@/components/calculator/ScientificKeyboard';
import { Settings } from '@/components/calculator/Settings';
import { voiceService } from '@/services/voiceService';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import { History, LogOut, Trash2 } from 'lucide-react';

const Calculator = () => {
  const { user, signOut, loading } = useAuth();
  const navigate = useNavigate();
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [brailleMode, setBrailleMode] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  const handleInput = (value: string) => {
    setExpression(prev => prev + value);
  };

  const handleClear = () => {
    setExpression('');
    setResult('');
    voiceService.speak('Cleared', 'high');
  };

  const handleBackspace = () => {
    setExpression(prev => prev.slice(0, -1));
    voiceService.speak('Deleted');
  };

  const handleCalculate = async () => {
    if (!expression) return;

    try {
      const calculatedResult = evaluate(expression);
      const resultString = String(calculatedResult);
      setResult(resultString);
      voiceService.speak(`Result is ${resultString}`, 'high');

      // Save to history
      if (user) {
        await supabase.from('calculation_history').insert({
          user_id: user.id,
          expression,
          result: resultString,
        });
      }
    } catch (error) {
      voiceService.speak('Invalid expression', 'high');
      toast({
        title: "Error",
        description: "Invalid mathematical expression",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-xl">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-foreground">VisionCalc</h1>
          <div className="flex gap-2">
            <Button
              onClick={() => navigate('/history')}
              variant="outline"
              size="icon"
              aria-label="View history"
            >
              <History className="h-5 w-5" />
            </Button>
            <Button
              onClick={signOut}
              variant="outline"
              size="icon"
              aria-label="Sign out"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </header>

        <div className="grid lg:grid-cols-[1fr_300px] gap-6">
          <div className="space-y-4">
            <Display expression={expression} result={result} fontSize={fontSize} />

            <div className="flex gap-2">
              <Button
                onClick={handleCalculate}
                className="flex-1 h-16 text-xl font-semibold"
                aria-label="Calculate"
              >
                = Calculate
              </Button>
              <Button
                onClick={handleClear}
                variant="destructive"
                className="h-16 px-6"
                aria-label="Clear"
              >
                <Trash2 className="h-6 w-6" />
              </Button>
              <Button
                onClick={handleBackspace}
                variant="secondary"
                className="h-16 px-6"
                aria-label="Backspace"
              >
                ⌫
              </Button>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-semibold">
                {brailleMode ? 'Braille Keyboard' : 'Normal Keyboard'}
              </h2>
              {brailleMode ? (
                <BrailleKeyboard onInput={handleInput} />
              ) : (
                <NormalKeyboard onInput={handleInput} />
              )}

              <h2 className="text-lg font-semibold mt-6">Scientific Functions</h2>
              <ScientificKeyboard onInput={handleInput} />
            </div>
          </div>

          <div>
            <Settings
              voiceEnabled={voiceEnabled}
              onVoiceToggle={setVoiceEnabled}
              fontSize={fontSize}
              onFontSizeChange={setFontSize}
              brailleMode={brailleMode}
              onBrailleModeToggle={setBrailleMode}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
