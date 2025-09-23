import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Bot } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-6 font-headline">Admin Dashboard</h1>
      <p className="text-muted-foreground mb-8">
        Welcome to the SwipeStream admin panel. Manage your content and tools here.
      </p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-4">
              <Bot className="h-8 w-8 text-primary" />
              <CardTitle className="text-xl">AI Video Categorization</CardTitle>
            </div>
            <CardDescription className="pt-2">Use AI to automatically suggest if a video should be free or paid based on its title and description.</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-sm text-muted-foreground">This tool helps streamline content monetization strategy by providing instant, AI-driven recommendations.</p>
          </CardContent>
          <CardFooter>
            <Link href="/admin/categorize" className="w-full">
              <Button className="w-full">
                Go to Tool <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
