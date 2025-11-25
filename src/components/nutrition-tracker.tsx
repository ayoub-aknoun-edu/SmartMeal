'use client';

import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LabelList, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where, Timestamp } from 'firebase/firestore';
import { useMemo } from 'react';
import { Flame, Droplets, Wheat, Protein, GlassWater, Zap } from 'lucide-react';
import { calculateBmr } from '@/lib/utils';
import { ProfileManager } from './profile-manager';
import useSWR from 'swr';
import { doc, getDoc } from 'firebase/firestore';


const fetcher = (docRef) => getDoc(docRef).then(doc => doc.data());

export function NutritionTracker() {
  const { user } = useUser();
  const firestore = useFirestore();

  const userProfileRef = useMemo(() => {
    if (!user) return null;
    return doc(firestore, 'users', user.uid, 'profile', user.uid);
  }, [user, firestore]);

  const { data: profile, isLoading: isProfileLoading } = useSWR(userProfileRef ? userProfileRef.path : null, () => fetcher(userProfileRef));


  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const foodLogsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, `users/${user.uid}/foodLogs`),
      where('logDate', '>=', Timestamp.fromDate(today)),
      where('logDate', '<', Timestamp.fromDate(tomorrow))
    );
  }, [user, firestore]);

  const { data: foodLogs, isLoading: isLogsLoading } = useCollection(foodLogsQuery);

  const {
    currentCalories,
    currentProtein,
    currentCarbs,
    currentFat
  } = useMemo(() => {
    if (!foodLogs) return { currentCalories: 0, currentProtein: 0, currentCarbs: 0, currentFat: 0 };
    return foodLogs.reduce((acc, log) => {
      // Assuming recipe details are fetched and joined separately or denormalized
      // For now, using placeholder values.
      acc.currentCalories += 200; // placeholder
      acc.currentProtein += 15; // placeholder
      acc.currentCarbs += 20; // placeholder
      acc.currentFat += 8; // placeholder
      return acc;
    }, { currentCalories: 0, currentProtein: 0, currentCarbs: 0, currentFat: 0 });
  }, [foodLogs]);


  const dailyCalorieGoal = useMemo(() => {
      if (!profile) return 2000;
      const bmr = calculateBmr(profile.gender, profile.weight, profile.height, profile.age);
      // A simple multiplier, can be more complex
      const activityMultipliers = {
        'sedentary': 1.2,
        'lightly active': 1.375,
        'moderately active': 1.55,
        'very active': 1.725,
        'extra active': 1.9
      };
      return bmr * (activityMultipliers[profile.activityLevel] || 1.2);
  }, [profile]);
  
  const macroGoals = useMemo(() => {
    // Example: 40% carbs, 30% protein, 30% fat
    const calories = dailyCalorieGoal;
    return {
        protein: Math.round((calories * 0.30) / 4), // 4 kcal per gram
        carbs: Math.round((calories * 0.40) / 4), // 4 kcal per gram
        fat: Math.round((calories * 0.30) / 9) // 9 kcal per gram
    }
  }, [dailyCalorieGoal]);


  const macroData = [
    { name: 'Protein', goal: macroGoals.protein, current: currentProtein, fill: 'var(--chart-1)'},
    { name: 'Carbs', goal: macroGoals.carbs, current: currentCarbs, fill: 'var(--chart-2)'},
    { name: 'Fat', goal: macroGoals.fat, current: macroGoals.fat, fill: 'var(--chart-3)'},
  ];

  const calorieProgress = (currentCalories / dailyCalorieGoal) * 100;

  if(isProfileLoading || isLogsLoading) {
    return <p>Loading your nutrition data...</p>
  }


  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Today's Calories</CardTitle>
          <CardDescription>Your progress towards your daily calorie goal.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-end mb-2 font-headline">
            <div>
              <span className="text-4xl font-bold">{currentCalories.toLocaleString()}</span>
              <span className="text-muted-foreground text-lg ml-1">kcal</span>
            </div>
            <div className="text-right">
                <span className="text-lg text-muted-foreground">Goal: </span>
                <span className="text-2xl font-bold">{dailyCalorieGoal.toLocaleString()}</span>
                 <span className="text-muted-foreground text-lg ml-1">kcal</span>
            </div>
          </div>
          <Progress value={calorieProgress} className="h-3" />
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Macronutrient Goals</CardTitle>
          <CardDescription>Tracking your protein, carbs, and fat intake.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[250px] -ml-4">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsBarChart data={macroData} layout="vertical" margin={{ top: 5, right: 50, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} width={80} tick={{fontSize: 14}}/>
                <Tooltip 
                    cursor={{fill: 'hsl(var(--muted))'}} 
                    contentStyle={{
                        backgroundColor: 'hsl(var(--background))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: 'var(--radius)'
                    }}
                    formatter={(value, name, props) => [`${props.payload.current}g / ${value}g`, name]}
                />
                <Bar dataKey="goal" name="Goal" stackId="a" fill="hsl(var(--muted))" radius={[0, 8, 8, 0]} />
                <Bar dataKey="current" name="Current" stackId="a" radius={[8, 0, 0, 8]}>
                    {macroData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                    <LabelList 
                        dataKey="current" 
                        position="right" 
                        formatter={(value: number) => `${value}g`} 
                        className="font-bold fill-foreground"
                    />
                </Bar>
              </RechartsBarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Water Intake</CardTitle>
            <GlassWater className="h-4 w-4 text-muted-foreground"/>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">6 / 8 glasses</p>
            <p className="text-xs text-muted-foreground">You're doing great!</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Logging Streak</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground"/>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">🔥 12 Days</p>
            <p className="text-xs text-muted-foreground">Keep up the consistency!</p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Logged Meals</CardTitle>
            <Flame className="h-4 w-4 text-muted-foreground"/>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{foodLogs?.length ?? 0}</p>
            <p className="text-xs text-muted-foreground">Meals logged today</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
