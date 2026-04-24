'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { suggestConversationTopics, type FormState } from './actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Lightbulb, Loader2, Sparkles } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { familyMembers } from '@/lib/data';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Génération en cours...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Générer des idées
        </>
      )}
    </Button>
  );
}

const defaultFamilyMembers = familyMembers.map((m) => m.name).join(', ');

export function ConversationForm() {
  const initialState: FormState = { message: null, errors: {} };
  const [state, dispatch] = useFormState(suggestConversationTopics, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message && state.message !== 'success') {
      toast({
        variant: 'destructive',
        title: 'Erreur',
        description: state.message,
      });
    }
    if (state.message === 'success') {
      formRef.current?.reset();
    }
  }, [state, toast]);

  return (
    <div className="space-y-6">
      <form ref={formRef} action={dispatch}>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">
              Dites-nous en plus sur votre famille
            </CardTitle>
            <CardDescription>
              Plus vous donnerez de détails, plus les suggestions seront
              pertinentes.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="familyMembers">Membres de la famille</Label>
              <Input
                id="familyMembers"
                name="familyMembers"
                placeholder="Ex: Jean, Marie, Thomas..."
                defaultValue={defaultFamilyMembers}
                aria-invalid={!!state.errors?.familyMembers}
                aria-describedby="familyMembers-error"
              />
              {state.errors?.familyMembers && (
                <p id="familyMembers-error" className="text-sm text-destructive">
                  {state.errors.familyMembers[0]}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="familyHistorySummary">
                Résumé de l'histoire familiale
              </Label>
              <Textarea
                id="familyHistorySummary"
                name="familyHistorySummary"
                placeholder="Ex: Origines, professions, passions communes, lieux de vie importants..."
                aria-invalid={!!state.errors?.familyHistorySummary}
                aria-describedby="familyHistorySummary-error"
                rows={4}
              />
              {state.errors?.familyHistorySummary && (
                <p
                  id="familyHistorySummary-error"
                  className="text-sm text-destructive"
                >
                  {state.errors.familyHistorySummary[0]}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="recentMemories">Souvenirs récents</Label>
              <Textarea
                id="recentMemories"
                name="recentMemories"
                placeholder="Ex: Le dernier voyage en Italie, l'anniversaire de grand-mère, le déménagement de Léa..."
                aria-invalid={!!state.errors?.recentMemories}
                aria-describedby="recentMemories-error"
                rows={4}
              />
              {state.errors?.recentMemories && (
                <p id="recentMemories-error" className="text-sm text-destructive">
                  {state.errors.recentMemories[0]}
                </p>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </Card>
      </form>

      {state.topics && state.topics.length > 0 && (
        <div className="space-y-4 pt-4">
          <h2 className="text-2xl font-bold font-headline text-center">
            Vos sujets de conversation
          </h2>
          <ul className="space-y-3">
            {state.topics.map((topic, index) => (
              <li
                key={index}
                className="flex items-start gap-3 rounded-lg border bg-card p-4"
              >
                <span className="flex-shrink-0 text-primary">
                  <Lightbulb className="h-5 w-5 mt-0.5" />
                </span>
                <p className="text-card-foreground">{topic}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
