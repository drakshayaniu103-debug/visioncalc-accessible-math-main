import { Card } from '@/components/ui/card';

interface DisplayProps {
  expression: string;
  result: string;
  fontSize: 'small' | 'medium' | 'large';
}

const fontSizeMap = {
  small: 'text-3xl',
  medium: 'text-4xl',
  large: 'text-5xl',
};

export const Display = ({ expression, result, fontSize }: DisplayProps) => {
  return (
    <Card className="p-6 bg-card border-2 border-border">
      <div className="space-y-2">
        <div 
          className={`${fontSizeMap[fontSize]} font-mono text-muted-foreground text-right break-all min-h-[1.5em]`}
          aria-label="Current expression"
        >
          {expression || '0'}
        </div>
        <div 
          className={`${fontSizeMap[fontSize]} font-bold text-foreground text-right break-all min-h-[1.5em]`}
          aria-label="Result"
        >
          {result}
        </div>
      </div>
    </Card>
  );
};
