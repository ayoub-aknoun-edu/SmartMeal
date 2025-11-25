
import { MealPlanGenerator } from "@/components/meal-plan-generator";

export default function MealPlanPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline">AI Meal Planner</h1>
        <p className="text-muted-foreground mt-1">
          Tell us your preferences and let our AI create a personalized weekly meal plan for you.
        </p>
      </div>
      <MealPlanGenerator />
    </div>
  );
}
