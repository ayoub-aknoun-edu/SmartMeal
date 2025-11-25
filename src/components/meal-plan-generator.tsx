'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { generateMealPlanAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, RefreshCw, CalendarDays, Utensils, Zap } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { doc, onSnapshot } from 'firebase/firestore';

type UserProfile = {
  age?: number;
  weight?: number;
  height?: number;
  activityLevel?: string;
};

const initialState = {
  message: '',
  errors: null,
  data: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="animate-spin" /> : 'Generate Meal Plan'}
    </Button>
  );
}

export function MealPlanGenerator() {
  const [state, formAction] = useActionState(generateMealPlanAction, initialState);
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();
  const [profile, setProfile] = useState<UserProfile>({});

  const userProfileRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'users', user.uid, 'profile', user.uid);
  }, [user, firestore]);

  useEffect(() => {
    if (!userProfileRef) return;
    const unsubscribe = onSnapshot(userProfileRef, (docSnap) => {
      if (docSnap.exists()) {
        setProfile(docSnap.data() as UserProfile);
      }
    });
    return () => unsubscribe();
  }, [userProfileRef]);

  useEffect(() => {
    if (state.message !== 'success' && state.message !== '') {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <div className="grid md:grid-cols-3 gap-8 items-start">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Your Preferences</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="age">Age</Label>
                  <Input id="age" name="age" type="number" placeholder="e.g., 30" defaultValue={profile.age} required />
                  {state.errors?.age && <p className="text-destructive text-xs mt-1">{state.errors.age[0]}</p>}
                </div>
                <div>
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input id="weight" name="weight" type="number" placeholder="e.g., 70" defaultValue={profile.weight} required />
                   {state.errors?.weight && <p className="text-destructive text-xs mt-1">{state.errors.weight[0]}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input id="height" name="height" type="number" placeholder="e.g., 175" defaultValue={profile.height} required />
                   {state.errors?.height && <p className="text-destructive text-xs mt-1">{state.errors.height[0]}</p>}
                </div>
                <div>
                  <Label htmlFor="activityLevel">Activity Level</Label>
                  <Select name="activityLevel" defaultValue={profile.activityLevel} required>
                    <SelectTrigger><SelectValue placeholder="Select level" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedentary">Sedentary</SelectItem>
                      <SelectItem value="lightly active">Lightly Active</SelectItem>
                      <SelectItem value="moderately active">Moderately Active</SelectItem>
                      <SelectItem value="very active">Very Active</SelectItem>
                      <SelectItem value="extra active">Extra Active</SelectItem>
                    </SelectContent>
                  </Select>
                   {state.errors?.activityLevel && <p className="text-destructive text-xs mt-1">{state.errors.activityLevel[0]}</p>}
                </div>
              </div>
              
               <div>
                  <Label htmlFor="dietaryRestrictions">Dietary Restrictions</Label>
                  <Textarea id="dietaryRestrictions" name="dietaryRestrictions" placeholder="e.g., vegetarian, gluten-free" />
              </div>
              
              <div>
                  <Label htmlFor="cuisinePreferences">Cuisine Preferences</Label>
                  <Input id="cuisinePreferences" name="cuisinePreferences" placeholder="e.g., Italian, Mexican" />
              </div>

              <div>
                  <Label htmlFor="avoidIngredients">Ingredients to Avoid</Label>
                  <Input id="avoidIngredients" name="avoidIngredients" placeholder="e.g., nuts, dairy" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="calorieGoal">Daily Calorie Goal</Label>
                  <Input id="calorieGoal" name="calorieGoal" type="number" placeholder="e.g., 2000" required/>
                  {state.errors?.calorieGoal && <p className="text-destructive text-xs mt-1">{state.errors.calorieGoal[0]}</p>}
                </div>
                <div>
                  <Label htmlFor="mealCount">Meals per Day</Label>
                  <Input id="mealCount" name="mealCount" type="number" placeholder="e.g., 3" defaultValue="3" required/>
                  {state.errors?.mealCount && <p className="text-destructive text-xs mt-1">{state.errors.mealCount[0]}</p>}
                </div>
              </div>

              <SubmitButton />
            </form>
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-2">
        <Card className="min-h-full">
           <CardHeader className="flex flex-row items-center justify-between">
             <div>
                <CardTitle>Your Weekly Plan</CardTitle>
                <CardDescription>A summary of your generated meal plan.</CardDescription>
             </div>
            <Button variant="ghost" size="icon" onClick={() => document.querySelector<HTMLFormElement>('form')?.requestSubmit()}>
                <RefreshCw className="h-4 w-4" />
                <span className="sr-only">Regenerate</span>
            </Button>
          </CardHeader>
          <CardContent>
            {state.data ? (
                <div className="space-y-6">
                    <Alert className="bg-primary/5 border-primary/20">
                        <Zap className="h-4 w-4 !text-primary" />
                        <AlertTitle className="text-primary">Plan Overview</AlertTitle>
                        <AlertDescription className="text-primary/80">
                            Your plan is generated with a weekly total of <strong>{state.data.totalCalories.toLocaleString()} calories</strong>, averaging <strong>{~~(state.data.totalCalories / 7).toLocaleString()} calories</strong> per day.
                        </AlertDescription>
                    </Alert>
                    <Accordion type="single" collapsible defaultValue="Day-0" className="space-y-2">
                        {state.data.weeklyMealPlan.map((dayPlan, index) => (
                            <AccordionItem value={`Day-${index}`} key={dayPlan.day} className="border-b-0 rounded-lg bg-secondary/30 px-4">
                                <AccordionTrigger className="font-bold text-lg hover:no-underline">{dayPlan.day}</AccordionTrigger>
                                <AccordionContent>
                                  <ul className="space-y-3 pt-2">
                                      {dayPlan.meals.map((meal, mealIndex) => (
                                          <li key={mealIndex} className="flex items-start gap-3 p-3 rounded-md bg-background/50">
                                            <Utensils className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                            <span className="text-muted-foreground">{meal}</span>
                                          </li>
                                      ))}
                                  </ul>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-96 text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg">
                    <CalendarDays className="h-16 w-16 mb-4 text-primary/50" />
                    <h3 className="text-xl font-semibold">Your Meal Plan Awaits</h3>
                    <p className="max-w-xs mt-2">Fill out your preferences, and your personalized weekly meal plan will appear here.</p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
