'use client';

import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { calendarEvents } from '@/lib/data';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Badge } from '@/components/ui/badge';

export default function AgendaPage() {
  const today = new Date();
  const upcomingEvents = calendarEvents
    .filter((event) => event.date >= today)
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold font-headline tracking-tight">
          Agenda Familial
        </h1>
        <p className="text-muted-foreground mt-2">
          Ne manquez aucun événement important.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex justify-center">
          <Card className="max-w-max">
            <CardContent className="p-0">
              <Calendar
                mode="single"
                selected={today}
                className="rounded-md"
                locale={fr}
                modifiers={{ events: calendarEvents.map((e) => e.date) }}
                modifiersStyles={{
                  events: {
                    color: 'hsl(var(--primary-foreground))',
                    backgroundColor: 'hsl(var(--primary))',
                  },
                }}
              />
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">
                Événements à venir
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingEvents.length > 0 ? (
                upcomingEvents.map((event, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="text-center">
                      <p className="font-bold text-lg text-primary">
                        {format(event.date, 'dd')}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {format(event.date, 'MMM', { locale: fr })}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold">{event.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {event.description}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">
                  Aucun événement à venir.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
