import Link from 'next/link';
import Image from 'next/image';
import { Clock, BarChart, ChefHat } from 'lucide-react';
import { type Recipe } from '@/lib/recipes';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  const image = PlaceHolderImages.find((img) => img.id === recipe.imageId);

  return (
    <Link href={`/recipes/${recipe.id}`} className="group">
      <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full">
            {image && (
              <Image
                src={image.imageUrl}
                alt={recipe.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={image.imageHint}
              />
            )}
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <Badge variant="secondary" className="mb-2">{recipe.cuisine}</Badge>
          <h3 className="text-lg font-bold font-headline leading-tight">{recipe.title}</h3>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{recipe.description}</p>
          <div className="mt-4 flex justify-between items-center text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>{recipe.cookingTime} min</span>
            </div>
            <div className="flex items-center gap-1.5">
              <BarChart className="w-4 h-4" />
              <span>{recipe.difficulty}</span>
            </div>
             <div className="flex items-center gap-1.5">
              <ChefHat className="w-4 h-4" />
              <span>{recipe.servings} servings</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
