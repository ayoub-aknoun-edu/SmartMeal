'use client';

import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LabelList } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const dailyCalorieGoal = 2200;
const currentCalories = 1650;

const macroData = [
  { name: 'Protein', goal: 150, current: 110, fill: 'hsl(var(--primary))' },
  { name: 'Carbs', goal: 250, current: 210, fill: 'hsl(var(--accent))' },
  { name: 'Fat', goal: 70, current: 50, fill: 'hsl(var(--secondary-foreground))' },
];

const calorieProgress = (currentCalories / dailyCalorieGoal) * 100;

export function NutritionTracker() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Today's Calories</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-end mb-2">
            <span className="text-4xl font-bold">{currentCalories.toLocaleString()}</span>
            <span className="text-lg text-muted-foreground">/ {dailyCalorieGoal.toLocaleString()} kcal</span>
          </div>
          <Progress value={calorieProgress} className="h-4" />
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Macronutrient Goals</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsBarChart data={macroData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: 'hsl(var(--muted))'}} contentStyle={{backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))'}}/>
                <Bar dataKey="current" name="Current" stackId="a" radius={[0, 4, 4, 0]}>
                   <LabelList dataKey="current" position="right" formatter={(value: number) => `${value}g`} />
                </Bar>
                <Bar dataKey="goal" name="Goal" stackId="a" fill="hsl(var(--muted))" radius={[0, 4, 4, 0]} formatter={(value: number, name: string, props: any) => [`${props.payload.current}/${value}g`, name]}>
                    <LabelList dataKey="goal" position="insideRight" formatter={(value: number) => ` / ${value}g`} className="fill-muted-foreground" />
                </Bar>
              </RechartsBarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Water Intake</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">6 / 8 glasses</p>
            <p className="text-muted-foreground">You're doing great!</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Logging Streak</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">🔥 12 Days</p>
            <p className="text-muted-foreground">Keep up the consistency!</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
