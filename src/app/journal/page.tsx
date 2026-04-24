import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { journalEntries } from '@/lib/data';

export default function JournalPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold font-headline tracking-tight">
          Journal des Souvenirs
        </h1>
        <p className="text-muted-foreground mt-2">
          Les petites et grandes histoires de notre famille.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
        {journalEntries.map((entry) => (
          <Card key={entry.id} className="flex flex-col h-full">
            <CardHeader>
              <div className="aspect-w-16 aspect-h-9 mb-4">
                <Image
                  src={`https://picsum.photos/seed/${entry.imageSeed}/600/400`}
                  alt={entry.title}
                  width={600}
                  height={400}
                  className="rounded-lg object-cover w-full h-full"
                  data-ai-hint="family memory"
                />
              </div>
              <CardTitle className="font-headline text-2xl">
                {entry.title}
              </CardTitle>
              <CardDescription>
                Par {entry.author} &middot; {entry.date}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground">{entry.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
