import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// BMR (Mifflin-St Jeor Equation)
export function calculateBmr(gender: 'male' | 'female', weight: number, height: number, age: number): number {
  if (!gender || !weight || !height || !age) return 0;
  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
}

// BMI
export function calculateBmi(weight: number, height: number): number {
  if (!weight || !height || height <= 0) return 0;
  const heightInMeters = height / 100;
  return weight / (heightInMeters * heightInMeters);
}

export function getBmiCategory(bmi: number): string {
  if (bmi <= 0) return 'N/A';
  if (bmi < 18.5) return 'Underweight';
  if (bmi >= 18.5 && bmi < 24.9) return 'Normal weight';
  if (bmi >= 25 && bmi < 29.9) return 'Overweight';
  return 'Obese';
}
