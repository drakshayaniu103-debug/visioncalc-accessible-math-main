import { Button } from '@/components/ui/button';
import { voiceService } from '@/services/voiceService';

interface BrailleKeyboardProps {
  onInput: (value: string) => void;
}

const BrailleDot = ({ active }: { active: boolean }) => (
  <div 
    className={`w-3 h-3 rounded-full transition-all duration-200 ${
      active ? 'bg-braille-dot-active shadow-lg' : 'bg-braille-dot/30'
    }`}
  />
);

const brailleKeys = [
  { label: '7', dots: [1, 1, 1, 0, 0, 0], value: '7' },
  { label: '8', dots: [1, 1, 0, 1, 0, 0], value: '8' },
  { label: '9', dots: [0, 1, 1, 0, 0, 1], value: '9' },
  { label: '÷', dots: [1, 0, 1, 1, 0, 0], value: '/' },
  { label: '4', dots: [0, 1, 0, 1, 1, 0], value: '4' },
  { label: '5', dots: [0, 1, 0, 1, 0, 0], value: '5' },
  { label: '6', dots: [1, 1, 0, 1, 1, 0], value: '6' },
  { label: '×', dots: [1, 0, 1, 0, 1, 0], value: '*' },
  { label: '1', dots: [1, 0, 0, 0, 0, 0], value: '1' },
  { label: '2', dots: [1, 1, 0, 0, 0, 0], value: '2' },
  { label: '3', dots: [1, 0, 0, 1, 0, 0], value: '3' },
  { label: '−', dots: [0, 0, 1, 1, 0, 1], value: '-' },
  { label: '0', dots: [0, 1, 0, 1, 1, 1], value: '0' },
  { label: '.', dots: [0, 1, 0, 0, 1, 1], value: '.' },
  { label: '(', dots: [1, 1, 1, 0, 0, 1], value: '(' },
  { label: '+', dots: [0, 1, 1, 1, 1, 0], value: '+' },
];

export const BrailleKeyboard = ({ onInput }: BrailleKeyboardProps) => {
  const handleKeyPress = (label: string, value: string) => {
    voiceService.speak(label);
    onInput(value);
  };

  return (
    <div className="grid grid-cols-4 gap-3">
      {brailleKeys.map((key, index) => (
        <Button
          key={index}
          onClick={() => handleKeyPress(key.label, key.value)}
          className="h-24 flex flex-col items-center justify-center gap-2 bg-card hover:bg-secondary transition-all duration-200 border-2 border-border hover:border-primary group"
          variant="outline"
          aria-label={`Braille ${key.label}`}
        >
          <div className="grid grid-cols-2 gap-1.5">
            {key.dots.map((active, i) => (
              <BrailleDot key={i} active={Boolean(active)} />
            ))}
          </div>
          <span className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {key.label}
          </span>
        </Button>
      ))}
    </div>
  );
};
