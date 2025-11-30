import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';

interface TokenStatsProps {
  getVariableCount: () => number;
  designTokens: any;
}

export function TokenStats({ getVariableCount, designTokens }: TokenStatsProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm">Generated Tokens</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Brand Colors</span>
            <span className="font-mono">{Object.keys(designTokens.colors.brand).length * 11}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Feedback Colors</span>
            <span className="font-mono">{Object.keys(designTokens.colors.feedback).length * 11}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Neutral Colors</span>
            <span className="font-mono">11</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Typography</span>
            <span className="font-mono">{Object.keys(designTokens.typography.fontSizes).length + Object.keys(designTokens.typography.fontWeights).length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Spacing</span>
            <span className="font-mono">{Object.keys(designTokens.spacing).length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Border Radius</span>
            <span className="font-mono">{Object.keys(designTokens.borderRadius).length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Breakpoints</span>
            <span className="font-mono">{Object.keys(designTokens.breakpoints).length}</span>
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between font-medium">
            <span>Total Variables</span>
            <span className="font-mono">{getVariableCount()}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}