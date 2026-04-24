import { Separator } from '@/components/ui/separator';
import { ConversationForm } from './conversation-form';

export default function ConversationPage() {
  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <header className="text-center">
        <h1 className="text-4xl font-bold font-headline tracking-tight">
          Lanceur de Conversations
        </h1>
        <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
          Besoin d'inspiration ? Laissez notre assistant IA vous suggérer des
          sujets pour lancer des conversations mémorables en famille.
        </p>
      </header>
      <Separator />
      <ConversationForm />
    </div>
  );
}
