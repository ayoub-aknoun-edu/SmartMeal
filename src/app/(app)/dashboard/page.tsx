
import { RecommendationGenerator } from '@/components/recommendation-generator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, ChefHat, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'AI Meal Planner',
    description: 'Get personalized weekly meal plans based on your goals and preferences.',
    link: '/meal-plan'
  },
  {
    icon: <ChefHat className="h-8 w-8 text-primary" />,
    title: 'Smart Recipe Database',
    description: 'Explore thousands of recipes with detailed nutritional information.',
    link: '/recipes'
  },
  {
    icon: <ShoppingCart className="h-8 w-8 text-primary" />,
    title: 'Automated Shopping Lists',
    description: 'Generate shopping lists from your meal plan with a single click.',
    link: '#'
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-12 md:space-y-16">
      <section>
        <h2 className="text-3xl font-bold font-headline">Welcome Back!</h2>
        <p className="text-muted-foreground mt-1">Here's a quick overview of what you can do.</p>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <Link href={feature.link} key={feature.title} className="block">
              <Card 
                className="text-center h-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                >
                  <CardHeader>
                      <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
                      {feature.icon}
                      </div>
                      <CardTitle className="mt-4">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                      <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <RecommendationGenerator />
      </section>
    </div>
  );
}
