import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';

export function ResponsiveTabsUnderline() {
  return (
    <Card className="w-full max-w-none">
      <CardHeader>
        <CardTitle>Underline Tabs</CardTitle>
        <CardDescription>GitHub-style underline navigation tabs</CardDescription>
      </CardHeader>
      <CardContent className="w-full">
        <Tabs defaultValue="code" className="w-full">
          <TabsList variant="underline" className="grid w-full grid-cols-3">
            <TabsTrigger value="code" variant="underline">Code</TabsTrigger>
            <TabsTrigger value="issues" variant="underline">Issues</TabsTrigger>
            <TabsTrigger value="insights" variant="underline">Insights</TabsTrigger>
          </TabsList>
          <TabsContent value="code" className="space-y-3 mt-4">
            <h4 className="text-sm font-medium">Source Code</h4>
            <p className="text-sm text-muted-foreground">
              Browse repository files and source code with syntax highlighting.
            </p>
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground">
                Code browsing interfaces use your primary color for active states and focus indicators.
              </p>
            </div>
          </TabsContent>
          <TabsContent value="issues" className="space-y-3 mt-4">
            <h4 className="text-sm font-medium">Issues & Pull Requests</h4>
            <p className="text-sm text-muted-foreground">
              Track bugs, feature requests, tasks, and code review workflows in your project.
            </p>
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground">
                Issue tracking and code review interfaces use semantic colors alongside your brand colors for status indicators, workflow states, and review progress.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-3 mt-4">
            <h4 className="text-sm font-medium">Repository Insights</h4>
            <p className="text-sm text-muted-foreground">
              Analytics, contribution graphs, pull request reviews, and repository statistics.
            </p>
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground">
                Analytics dashboards leverage your color palette for data visualization, workflow status, and comprehensive development metrics.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}