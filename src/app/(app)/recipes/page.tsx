
import { RecipeList } from '@/components/recipe-list';
import { recipes } from '@/lib/recipes';

export default function RecipesPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline">Recipe Database</h1>
        <p className="text-muted-foreground mt-1">
          Find your next favorite meal.
        </p>
      </div>
      <RecipeList recipes={recipes} />
    </div>
  );
}
