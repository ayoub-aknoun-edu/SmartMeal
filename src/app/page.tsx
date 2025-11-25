
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Bot, ChefHat, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-image');

const features = [
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'AI Meal Planner',
    description: 'Get personalized weekly meal plans based on your goals and preferences.',
  },
  {
    icon: <ChefHat className="h-8 w-8 text-primary" />,
    title: 'Smart Recipe Database',
    description: 'Explore thousands of recipes with detailed nutritional information.',
  },
  {
    icon: <ShoppingCart className="h-8 w-8 text-primary" />,
    title: 'Automated Shopping Lists',
    description: 'Generate shopping lists from your meal plan with a single click.',
  },
];


export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex items-center justify-between p-4 md:p-6">
        <Link href="/" className="flex items-center gap-2">
          <ChefHat className="w-8 h-8 text-primary" />
          <h1 className="text-2xl font-bold font-headline">SmartPlate</h1>
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="/login">Sign In</Link>
          </Button>
          <Button asChild>
            <Link href="/login">Get Started</Link>
          </Button>
        </div>
      </header>
      <main className="flex-grow">
        <section className="relative h-[500px] md:h-[600px] w-full flex items-center justify-center text-center">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 text-white p-4">
            <h1 className="text-4xl md:text-6xl font-bold font-headline drop-shadow-md">
              Your Personal AI Nutritionist
            </h1>
            <p className="mt-4 max-w-2xl text-lg md:text-xl drop-shadow">
              Create healthy meal plans, track your nutrition, and discover delicious recipes with the power of AI.
            </p>
            <Button size="lg" className="mt-8" asChild>
              <Link href="/login">
                Create Your Plan <ArrowRight />
              </Link>
            </Button>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center font-headline mb-12">How It Works</h2>
            <div className="grid gap-8 md:grid-cols-3">
              {features.map((feature, index) => (
                <Card 
                  key={feature.title} 
                  className="text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
                  style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'both' }}
                >
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
                      {feature.icon}
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="p-6 text-center text-sm text-muted-foreground border-t">
        <p>&copy; {new Date().getFullYear()} SmartPlate. All rights reserved.</p>
      </footer>
    </div>
  );
}
