
import { NutritionTracker } from "@/components/nutrition-tracker";

export default function TrackPage() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline">Nutrition Tracker</h1>
        <p className="text-muted-foreground mt-1">
          Monitor your daily intake and stay on top of your goals.
        </p>
      </div>
      <NutritionTracker />
    </div>
  );
}
