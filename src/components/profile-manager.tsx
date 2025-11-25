'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { calculateBmi, getBmiCategory, calculateBmr } from '@/lib/utils';
import { LineChart, User, TrendingUp } from 'lucide-react';

type UserProfile = {
  age: number;
  gender: 'male' | 'female' | '';
  weight: number;
  height: number;
  activityLevel: string;
};

export function ProfileManager() {
  const [profile, setProfile] = useState<UserProfile>({
    age: 30,
    gender: 'female',
    weight: 65,
    height: 165,
    activityLevel: 'lightly active',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value === '' ? 0 : parseFloat(value) }));
  };

  const handleSelectChange = (name: keyof UserProfile) => (value: string) => {
    setProfile(prev => ({ ...prev, [name]: value }));
  };
  
  const { bmi, bmiCategory, bmr } = useMemo(() => {
    const bmi = calculateBmi(profile.weight, profile.height);
    const bmiCategory = getBmiCategory(bmi);
    const bmr = calculateBmr(profile.gender as 'male'|'female', profile.weight, profile.height, profile.age);
    return { bmi, bmiCategory, bmr };
  }, [profile]);

  const metrics = [
      {
          icon: <User className="w-6 h-6 text-accent"/>,
          label: "BMI",
          value: bmi.toFixed(1),
          description: bmiCategory,
      },
      {
          icon: <LineChart className="w-6 h-6 text-accent"/>,
          label: "BMR",
          value: bmr.toFixed(0),
          description: "calories/day",
      },
      {
          icon: <TrendingUp className="w-6 h-6 text-accent"/>,
          label: "Weight Goal",
          value: "Maintain",
          description: "Goal: 65kg",
      }
  ]

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>This information helps us personalize your meal plans.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="space-y-2">
                <Label>Gender</Label>
                <RadioGroup name="gender" value={profile.gender} onValueChange={handleSelectChange('gender')} className="flex gap-4">
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="male" id="male" />
                        <Label htmlFor="male">Male</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="female" id="female" />
                        <Label htmlFor="female">Female</Label>
                    </div>
                </RadioGroup>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input id="age" name="age" type="number" value={profile.age || ''} onChange={handleInputChange} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <Input id="weight" name="weight" type="number" value={profile.weight || ''} onChange={handleInputChange} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="height">Height (cm)</Label>
                    <Input id="height" name="height" type="number" value={profile.height || ''} onChange={handleInputChange} />
                </div>
            </div>
             <div className="space-y-2">
                <Label htmlFor="activityLevel">Activity Level</Label>
                <Select name="activityLevel" value={profile.activityLevel} onValueChange={handleSelectChange('activityLevel')}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                    <SelectItem value="sedentary">Sedentary</SelectItem>
                    <SelectItem value="lightly active">Lightly Active</SelectItem>
                    <SelectItem value="moderately active">Moderately Active</SelectItem>
                    <SelectItem value="very active">Very Active</SelectItem>
                    <SelectItem value="extra active">Extra Active</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </CardContent>
      </Card>
      
      <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Your Health Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {metrics.map(metric => (
                    <div key={metric.label} className="flex items-start gap-4">
                        <div className="bg-accent/10 p-3 rounded-lg">{metric.icon}</div>
                        <div>
                            <p className="text-sm text-muted-foreground">{metric.label}</p>
                            <p className="text-2xl font-bold">{metric.value}</p>
                            <p className="text-sm text-muted-foreground">{metric.description}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
