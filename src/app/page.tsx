
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Bot, ChefHat, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-image');

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex items-center justify-between p-4 md:p-6">
        <Link href="/" className="flex items-center gap-2">
          <ChefHat className="w-8 h-8 text-primary" />
          <h1 className="text-2xl font-bold font-headline">SmartPlate</h1>
        </Link>
        <Button asChild>
          <Link href="/login">Get Started</Link>
        </Button>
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

        <section className="py-12 md:py-20 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center font-headline mb-10">How It Works</h2>
            <div className="grid gap-10 md:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
                  <Bot className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">AI Meal Planner</h3>
                <p className="text-muted-foreground">Get personalized weekly meal plans based on your goals and preferences.</p>
              </div>
              <div className="text-center">
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
                  <ChefHat className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Smart Recipe Database</h3>
                <p className="text-muted-foreground">Explore thousands of recipes with detailed nutritional information.</p>
              </div>
              <div className="text-center">
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
                  <ShoppingCart className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Automated Shopping Lists</h3>
                <p className="text-muted-foreground">Generate shopping lists from your meal plan with a single click.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="p-4 text-center text-sm text-muted-foreground border-t">
        <p>&copy; {new Date().getFullYear()} SmartPlate. All rights reserved.</p>
      </footer>
    </div>
  );
}
