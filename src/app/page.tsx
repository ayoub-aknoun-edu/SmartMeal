import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Bot, ChefHat, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { RecommendationGenerator } from '@/components/recommendation-generator';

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

export default function Home() {
  return (
    <div className="space-y-12 md:space-y-16">
      <section className="relative rounded-lg overflow-hidden -m-4 sm:-m-6">
        <div className="relative h-[400px] md:h-[500px] w-full">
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
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 p-6 md:p-10 text-white">
          <h1 className="text-4xl md:text-6xl font-bold font-headline drop-shadow-md">
            Your Personal AI Nutritionist
          </h1>
          <p className="mt-2 md:mt-4 max-w-2xl text-lg md:text-xl drop-shadow">
            Create healthy meal plans, track your nutrition, and discover delicious recipes with the power of AI.
          </p>
          <div className="mt-6 flex gap-4">
            <Button size="lg" asChild>
              <Link href="/meal-plan">
                Create My Plan <ArrowRight />
              </Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/recipes">Browse Recipes</Link>
            </Button>
          </div>
        </div>
      </section>
      
      <section>
        <h2 className="text-3xl font-bold text-center font-headline">How It Works</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center">
              <CardHeader>
                <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
                  {feature.icon}
                </div>
                <CardTitle className="mt-4">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <RecommendationGenerator />
      </section>
    </div>
  );
}
