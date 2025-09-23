'use client';

import { Lock, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';

interface PaywallProps {
  onUnlock: () => void;
}

export default function Paywall({ onUnlock }: PaywallProps) {
  return (
    <div 
      className="absolute inset-0 z-20 flex items-center justify-center bg-background/70 backdrop-blur-md"
      onClick={(e) => e.stopPropagation()} // Prevent clicks from toggling play/pause on the underlying video
    >
      <Card className="w-[350px] bg-accent/30 border-primary shadow-2xl shadow-primary/20">
        <CardHeader className="items-center text-center">
          <div className="rounded-full bg-primary/20 p-4 mb-4 border border-primary/50">
            <Lock className="h-10 w-10 text-primary" />
          </div>
          <CardTitle className="text-2xl font-headline text-primary-foreground">Premium Content</CardTitle>
          <CardDescription className="text-muted-foreground">
            This video is part of our exclusive collection. Unlock it now for lifetime access.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <Button
            className="w-full text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform hover:scale-105"
            size="lg"
            onClick={onUnlock}
          >
            <Zap className="mr-2 h-5 w-5" />
            Unlock Now
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
