import { Button } from '@/components/ui/button';
import { voiceService } from '@/services/voiceService';

interface ScientificKeyboardProps {
  onInput: (value: string) => void;
}

const scientificKeys = [
  { label: 'sin', value: 'sin(' },
  { label: 'cos', value: 'cos(' },
  { label: 'tan', value: 'tan(' },
  { label: ')', value: ')' },
  { label: 'log', value: 'log(' },
  { label: 'ln', value: 'ln(' },
  { label: '√', value: 'sqrt(' },
  { label: 'π', value: 'pi' },
  { label: 'x²', value: '^2' },
  { label: 'xʸ', value: '^' },
  { label: '%', value: '%' },
  { label: 'e', value: 'e' },
];

export const ScientificKeyboard = ({ onInput }: ScientificKeyboardProps) => {
  const handleKeyPress = (label: string, value: string) => {
    const voiceLabel = label === '√' ? 'square root' : 
                       label === 'π' ? 'pi' : 
                       label === 'x²' ? 'x squared' : 
                       label === 'xʸ' ? 'x to the power of y' : label;
    voiceService.speak(voiceLabel);
    onInput(value);
  };

  return (
    <div className="grid grid-cols-4 gap-3">
      {scientificKeys.map((key, index) => (
        <Button
          key={index}
          onClick={() => handleKeyPress(key.label, key.value)}
          className="h-16 text-lg font-semibold bg-accent/10 hover:bg-accent/20 border border-accent/30"
          variant="outline"
          aria-label={key.label}
        >
          {key.label}
        </Button>
      ))}
    </div>
  );
};
