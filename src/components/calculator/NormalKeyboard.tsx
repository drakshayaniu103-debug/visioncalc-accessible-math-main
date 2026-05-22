import { Button } from '@/components/ui/button';
import { voiceService } from '@/services/voiceService';

interface NormalKeyboardProps {
  onInput: (value: string) => void;
}

const calculatorKeys = [
  { label: '7', value: '7', variant: 'default' as const },
  { label: '8', value: '8', variant: 'default' as const },
  { label: '9', value: '9', variant: 'default' as const },
  { label: '÷', value: '/', variant: 'secondary' as const },
  { label: '4', value: '4', variant: 'default' as const },
  { label: '5', value: '5', variant: 'default' as const },
  { label: '6', value: '6', variant: 'default' as const },
  { label: '×', value: '*', variant: 'secondary' as const },
  { label: '1', value: '1', variant: 'default' as const },
  { label: '2', value: '2', variant: 'default' as const },
  { label: '3', value: '3', variant: 'default' as const },
  { label: '−', value: '-', variant: 'secondary' as const },
  { label: '0', value: '0', variant: 'default' as const },
  { label: '.', value: '.', variant: 'default' as const },
  { label: '(', value: '(', variant: 'default' as const },
  { label: '+', value: '+', variant: 'secondary' as const },
];

export const NormalKeyboard = ({ onInput }: NormalKeyboardProps) => {
  const handleKeyPress = (label: string, value: string) => {
    voiceService.speak(label === '÷' ? 'divide' : label === '×' ? 'multiply' : label === '−' ? 'minus' : label);
    onInput(value);
  };

  return (
    <div className="grid grid-cols-4 gap-3">
      {calculatorKeys.map((key, index) => (
        <Button
          key={index}
          onClick={() => handleKeyPress(key.label, key.value)}
          className="h-20 text-2xl font-semibold"
          variant={key.variant}
          aria-label={key.label}
        >
          {key.label}
        </Button>
      ))}
    </div>
  );
};
