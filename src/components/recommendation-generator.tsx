'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { getHealthierAlternativeAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { AlertCircle, Bot, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogAction } from '@/components/ui/alert-dialog';

const initialState = {
  message: '',
  errors: null,
  data: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="animate-spin" /> : <>Get Suggestions <Bot className="ml-2" /></>}
    </Button>
  );
}

export function RecommendationGenerator() {
  const [state, formAction] = useActionState(getHealthierAlternativeAction, initialState);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    if (state.message === 'success' && state.data) {
      setIsDialogOpen(true);
    } else if (state.message && state.message !== 'success') {
      // Could show a toast for errors here
    }
  }, [state]);

  return (
    <>
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-2xl">Get a Healthier Alternative</CardTitle>
          <CardDescription>Describe a meal, and our AI will suggest a healthier version.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <Textarea
              name="eatingPatterns"
              placeholder="e.g., 'A large pepperoni pizza with a side of cheesy garlic bread and a soda.'"
              rows={4}
              required
            />
            {state.errors?.eatingPatterns && (
                <p className="text-sm font-medium text-destructive flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" /> {state.errors.eatingPatterns[0]}
                </p>
            )}
            <div className="flex justify-center">
              <SubmitButton />
            </div>
          </form>
        </CardContent>
      </Card>
      
      <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2"><Bot /> AI Recommendation</AlertDialogTitle>
            <AlertDialogDescription>
              Here are some healthier alternatives to your meal:
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="py-4 text-sm text-foreground whitespace-pre-wrap font-medium">
            {state.data?.healthierAlternatives}
          </div>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setIsDialogOpen(false)}>Got it!</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
