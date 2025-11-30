import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';

export function ResponsiveTabsStandard() {
  return (
    <Card className="w-full max-w-none">
      <CardHeader>
        <CardTitle>Standard Tabs</CardTitle>
        <CardDescription>Equal-width tabs with modern styling</CardDescription>
      </CardHeader>
      <CardContent className="w-full">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="space-y-3 mt-4">
            <h4 className="text-sm font-medium">Overview Dashboard</h4>
            <p className="text-sm text-muted-foreground">
              Main dashboard view with key metrics and insights using your primary brand colors.
            </p>
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground">
                This section showcases how your primary color is applied to active tab states and interactive elements.
              </p>
            </div>
          </TabsContent>
          <TabsContent value="analytics" className="space-y-3 mt-4">
            <h4 className="text-sm font-medium">Analytics</h4>
            <p className="text-sm text-muted-foreground">
              Detailed analytics and performance metrics for your application.
            </p>
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground">
                Analytics views use consistent color application across charts and data visualizations.
              </p>
            </div>
          </TabsContent>
          <TabsContent value="reports" className="space-y-3 mt-4">
            <h4 className="text-sm font-medium">Reports</h4>
            <p className="text-sm text-muted-foreground">
              Generate and view comprehensive reports with data visualizations.
            </p>
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground">
                Report interfaces maintain brand consistency through your design system tokens.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}