'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Bot, ChefHat, ShoppingCart, BarChart, Utensils, TargetIcon, User } from 'lucide-react';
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

const howItWorksSteps = [
    {
        icon: <User className="w-10 h-10 text-primary" />,
        title: '1. Set Up Your Profile',
        description: 'Enter your age, weight, height, activity level, and dietary goals so we can customize your plan.',
    },
    {
        icon: <Utensils className="w-10 h-10 text-primary" />,
        title: '2. Generate Your Plan',
        description: 'Our AI generates a personalized weekly meal plan, complete with recipes that fit your nutritional targets.',
    },
    {
        icon: <BarChart className="w-10 h-10 text-primary" />,
        title: '3. Track Your Progress',
        description: 'Log your meals to track your daily calorie and macronutrient intake, helping you stay on target.',
    },
     {
        icon: <TargetIcon className="w-10 h-10 text-primary" />,
        title: '4. Reach Your Goals',
        description: 'Consistently follow your plan, get healthier alternatives, and achieve your long-term health goals.',
    },
]


export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex items-center justify-between h-16 px-4 md:px-6">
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
        </div>
      </header>
      <main className="flex-grow">
        <section className="relative h-[600px] md:h-[700px] w-full flex items-center justify-center text-center">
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
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20" />
          <div className="relative z-10 text-white p-4 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold font-headline drop-shadow-lg animate-fade-in-down">
              Your Personal AI Nutritionist
            </h1>
            <p className="mt-4 max-w-2xl text-lg md:text-xl drop-shadow-md animate-fade-in-up animation-delay-300">
              Create healthy meal plans, track your nutrition, and discover delicious recipes with the power of AI.
            </p>
            <Button size="lg" className="mt-8 animate-fade-in-up animation-delay-600" asChild>
              <Link href="/login">
                Create Your Plan <ArrowRight />
              </Link>
            </Button>
          </div>
        </section>

        <section id="features" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center font-headline mb-4">A smarter way to eat healthy.</h2>
             <p className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto">SmartPlate combines cutting-edge AI with nutritional science to create a plan that is uniquely yours.</p>
            <div className="grid gap-8 md:grid-cols-3">
              {features.map((feature, index) => (
                <Card 
                  key={feature.title} 
                  className="text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-transparent hover:border-primary bg-card/50"
                  style={{ animation: `fade-in-zoom 0.5s ${index * 150}ms ease-out forwards`, opacity: 0 }}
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

        <section id="how-it-works" className="py-16 md:py-24 bg-secondary/50">
            <div className="container mx-auto px-4">
                 <h2 className="text-3xl md:text-4xl font-bold text-center font-headline mb-12">Get Started in 4 Easy Steps</h2>
                 <div className="grid gap-10 md:grid-cols-4">
                    {howItWorksSteps.map((step, index) => (
                        <div key={step.title} className="text-center">
                            <div className="flex items-center justify-center mb-4">
                                <div className="bg-background rounded-full p-4 border shadow-sm">
                                    {step.icon}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                            <p className="text-muted-foreground">{step.description}</p>
                        </div>
                    ))}
                 </div>
            </div>
        </section>

      </main>
      <footer className="p-6 text-center text-sm text-muted-foreground border-t">
        <p>&copy; {new Date().getFullYear()} SmartPlate. All rights reserved.</p>
      </footer>
        <style jsx global>{`
        .animation-delay-300 { animation-delay: 300ms; }
        .animation-delay-600 { animation-delay: 600ms; }
        
        @keyframes fade-in-down {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-zoom {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in-down {
            animation: fade-in-down 0.8s ease-out forwards;
            opacity: 0;
        }
        .animate-fade-in-up {
            animation: fade-in-up 0.8s ease-out forwards;
            opacity: 0;
        }
        `}</style>
    </div>
  );
}
