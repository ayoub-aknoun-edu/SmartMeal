

import Image from 'next/image';
import { notFound } from 'next/navigation';
import { recipes } from '@/lib/recipes';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, BarChart, Users, Flame, Beef, Wheat, Droplets } from 'lucide-react';

export default async function RecipeDetailPage({ params }: { params: { id: string } }) {
  const resolvedParams = await params;
  const recipe = recipes.find((r) => r.id === resolvedParams.id);

  if (!recipe) {
    notFound();
  }

  const image = PlaceHolderImages.find((img) => img.id === recipe.imageId);

  const stats = [
    { icon: <Clock className="w-5 h-5 text-primary" />, label: 'Time', value: `${recipe.cookingTime} min` },
    { icon: <BarChart className="w-5 h-5 text-primary" />, label: 'Difficulty', value: recipe.difficulty },
    { icon: <Users className="w-5 h-5 text-primary" />, label: 'Servings', value: recipe.servings },
  ];

  const nutritionStats = [
      { icon: <Flame className="w-5 h-5 text-red-500" />, label: 'Calories', value: recipe.nutrition.calories },
      { icon: <Beef className="w-5 h-5 text-blue-500" />, label: 'Protein', value: `${recipe.nutrition.protein}g` },
      { icon: <Wheat className="w-5 h-5 text-yellow-500" />, label: 'Carbs', value: `${recipe.nutrition.carbs}g` },
      { icon: <Droplets className="w-5 h-5 text-orange-500" />, label: 'Fat', value: `${recipe.nutrition.fat}g` },
  ]

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-4">
        <Badge variant="secondary">{recipe.cuisine}</Badge>
        <h1 className="mt-2 text-4xl font-bold font-headline">{recipe.title}</h1>
        <p className="mt-2 text-lg text-muted-foreground">{recipe.description}</p>
      </div>

      <Card className="overflow-hidden mb-8 shadow-lg">
        <div className="relative h-64 md:h-96 w-full">
          {image && (
            <Image
              src={image.imageUrl}
              alt={recipe.title}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
              priority
            />
          )}
        </div>
      </Card>
      
      <Card className="mb-8">
        <CardContent className="p-6 grid grid-cols-3 divide-x">
          {stats.map(stat => (
            <div key={stat.label} className="flex flex-col items-center justify-center text-center gap-2">
                {stat.icon}
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <p className="text-lg font-bold">{stat.value}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-8">
            <Card>
                <CardContent className="p-6">
                    <h2 className="text-xl font-bold mb-4 font-headline">Ingredients</h2>
                    <ul className="space-y-3 text-muted-foreground">
                        {recipe.ingredients.map((ing, i) => (
                        <li key={i} className="flex justify-between items-center border-b pb-2">
                            <span>{ing.item}</span>
                            <span className="font-medium text-foreground">{ing.amount}</span>
                        </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
             <Card>
                <CardContent className="p-6">
                    <h2 className="text-xl font-bold mb-4 font-headline">Nutrition Facts</h2>
                    <div className="grid grid-cols-2 gap-4">
                        {nutritionStats.map(stat => (
                            <div key={stat.label} className="flex items-center gap-3">
                                {stat.icon}
                                <div>
                                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                                    <p className="font-bold">{stat.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>

        <div className="md:col-span-2">
          <Card>
            <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4 font-headline">Instructions</h2>
                <div className="space-y-6">
                    {recipe.instructions.map((step, i) => (
                    <div key={i} className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        {i + 1}
                        </div>
                        <p className="pt-1 text-muted-foreground leading-relaxed">{step}</p>
                    </div>
                    ))}
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
