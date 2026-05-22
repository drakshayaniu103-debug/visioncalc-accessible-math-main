import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { voiceService } from '@/services/voiceService';

interface SettingsProps {
  voiceEnabled: boolean;
  onVoiceToggle: (enabled: boolean) => void;
  fontSize: 'small' | 'medium' | 'large';
  onFontSizeChange: (size: 'small' | 'medium' | 'large') => void;
  brailleMode: boolean;
  onBrailleModeToggle: (enabled: boolean) => void;
}

export const Settings = ({
  voiceEnabled,
  onVoiceToggle,
  fontSize,
  onFontSizeChange,
  brailleMode,
  onBrailleModeToggle,
}: SettingsProps) => {
  const handleVoiceToggle = (checked: boolean) => {
    onVoiceToggle(checked);
    voiceService.setEnabled(checked);
    voiceService.speak(checked ? 'Voice enabled' : 'Voice disabled', 'high');
  };

  const handleBrailleModeToggle = (checked: boolean) => {
    onBrailleModeToggle(checked);
    voiceService.speak(checked ? 'Braille mode enabled' : 'Normal mode enabled', 'high');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Accessibility Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between">
          <Label htmlFor="voice-toggle" className="text-base">
            Voice Output
          </Label>
          <Switch
            id="voice-toggle"
            checked={voiceEnabled}
            onCheckedChange={handleVoiceToggle}
            aria-label="Toggle voice output"
          />
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="braille-toggle" className="text-base">
            Braille Keyboard
          </Label>
          <Switch
            id="braille-toggle"
            checked={brailleMode}
            onCheckedChange={handleBrailleModeToggle}
            aria-label="Toggle Braille keyboard mode"
          />
        </div>

        <div className="space-y-3">
          <Label className="text-base">Font Size</Label>
          <RadioGroup value={fontSize} onValueChange={onFontSizeChange}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="small" id="small" />
              <Label htmlFor="small" className="cursor-pointer">Small</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="medium" id="medium" />
              <Label htmlFor="medium" className="cursor-pointer">Medium</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="large" id="large" />
              <Label htmlFor="large" className="cursor-pointer">Large</Label>
            </div>
          </RadioGroup>
        </div>
      </CardContent>
    </Card>
  );
};
