import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';

export function ResponsiveTabsPills() {
  return (
    <Card className="w-full max-w-none">
      <CardHeader>
        <CardTitle>Pills Tabs</CardTitle>
        <CardDescription>Rounded pill-style navigation tabs</CardDescription>
      </CardHeader>
      <CardContent className="w-full">
        <Tabs defaultValue="design" className="w-full">
          <TabsList variant="pills" className="grid w-full grid-cols-3">
            <TabsTrigger value="design" variant="pills">Design</TabsTrigger>
            <TabsTrigger value="develop" variant="pills">Develop</TabsTrigger>
            <TabsTrigger value="deploy" variant="pills">Deploy</TabsTrigger>
          </TabsList>
          <TabsContent value="design" className="space-y-3 mt-4">
            <h4 className="text-sm font-medium">Design Phase</h4>
            <p className="text-sm text-muted-foreground">
              Design system planning and component creation with proper color schemes.
            </p>
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground">
                Pills tabs provide a modern, friendly interface style popular in contemporary web applications.
              </p>
            </div>
          </TabsContent>
          <TabsContent value="develop" className="space-y-3 mt-4">
            <h4 className="text-sm font-medium">Development & Testing</h4>
            <p className="text-sm text-muted-foreground">
              Implementation and testing of components using your brand colors and typography standards.
            </p>
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground">
                Development workflows include testing phases that benefit from clear visual hierarchy, accessibility validation, and consistent interactive states across all components.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="deploy" className="space-y-3 mt-4">
            <h4 className="text-sm font-medium">Deployment Phase</h4>
            <p className="text-sm text-muted-foreground">
              Production deployment and design system distribution to teams.
            </p>
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground">
                Deployment tools use consistent theming and testing validation to maintain brand identity across all environments.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}