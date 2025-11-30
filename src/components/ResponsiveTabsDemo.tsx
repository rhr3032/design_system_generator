import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

export function ResponsiveTabsDemo() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Responsive Tabs Demo</CardTitle>
          <CardDescription>
            Modern, responsive tabs that work beautifully on all screen sizes
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Default Scrollable Tabs */}
          <div>
            <h4 className="text-sm font-medium mb-4">Scrollable Navigation (Try on mobile)</h4>
            <Tabs defaultValue="dashboard" className="w-full">
              <TabsList scrollable className="w-full justify-start">
                <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="reports">Reports</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
                <TabsTrigger value="team">Team</TabsTrigger>
                <TabsTrigger value="billing">Billing</TabsTrigger>
                <TabsTrigger value="support">Support</TabsTrigger>
                <TabsTrigger value="integrations">Integrations</TabsTrigger>
              </TabsList>
              <TabsContent value="dashboard">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Dashboard Overview</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Main dashboard with key metrics and insights.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="analytics">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Analytics</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Detailed analytics and performance data.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="reports">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Reports</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Generate and view comprehensive reports.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="settings">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Settings</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Configure your application preferences.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="team">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Team Management</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Manage team members and permissions.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="billing">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Billing</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Manage subscription and payment details.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="support">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Support</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Get help and contact customer support.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="integrations">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Integrations</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Connect with third-party services and APIs.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Pills Style */}
          <div>
            <h4 className="text-sm font-medium mb-4">Pills Style</h4>
            <Tabs defaultValue="home" className="w-full">
              <TabsList variant="pills" scrollable className="w-full justify-start">
                <TabsTrigger value="home" variant="pills">Home</TabsTrigger>
                <TabsTrigger value="products" variant="pills">Products</TabsTrigger>
                <TabsTrigger value="services" variant="pills">Services</TabsTrigger>
                <TabsTrigger value="about" variant="pills">About</TabsTrigger>
                <TabsTrigger value="contact" variant="pills">Contact</TabsTrigger>
              </TabsList>
              <TabsContent value="home">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Home Page</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Welcome to our homepage with featured content.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="products">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Products</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Browse our product catalog and offerings.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="services">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Services</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Learn about our professional services.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="about">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">About Us</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Our company story and mission.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="contact">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Contact</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Get in touch with our team.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Underline Style */}
          <div>
            <h4 className="text-sm font-medium mb-4">Underline Style</h4>
            <Tabs defaultValue="overview" className="w-full">
              <TabsList variant="underline" scrollable className="w-full justify-start">
                <TabsTrigger value="overview" variant="underline">Overview</TabsTrigger>
                <TabsTrigger value="code" variant="underline">Code</TabsTrigger>
                <TabsTrigger value="issues" variant="underline">Issues</TabsTrigger>
                <TabsTrigger value="pull-requests" variant="underline">Pull Requests</TabsTrigger>
                <TabsTrigger value="actions" variant="underline">Actions</TabsTrigger>
                <TabsTrigger value="projects" variant="underline">Projects</TabsTrigger>
                <TabsTrigger value="wiki" variant="underline">Wiki</TabsTrigger>
                <TabsTrigger value="security" variant="underline">Security</TabsTrigger>
                <TabsTrigger value="insights" variant="underline">Insights</TabsTrigger>
                <TabsTrigger value="settings" variant="underline">Settings</TabsTrigger>
              </TabsList>
              <TabsContent value="overview">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Project Overview</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Repository overview with README and key information.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="code">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Source Code</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Browse the repository's source code and files.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="issues">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Issues</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Track bugs, feature requests, and tasks.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="pull-requests">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Pull Requests</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Review and merge code contributions.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="actions">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">GitHub Actions</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Automated workflows and CI/CD pipelines.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="projects">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Projects</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Organize work with project boards and milestones.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="wiki">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Wiki</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Collaborative documentation and guides.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="security">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Security</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Security policies and vulnerability reports.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="insights">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Insights</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Repository analytics and contribution graphs.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="settings">
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium">Repository Settings</h5>
                  <p className="text-sm text-muted-foreground mt-1">
                    Configure repository options and permissions.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}