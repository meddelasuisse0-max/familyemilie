import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { familyMembers } from '@/lib/data';

export default function ProfilsPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold font-headline tracking-tight">
          Famille EMILIE
        </h1>
        <p className="text-muted-foreground mt-2">
          Découvrez les profils des membres de la famille EMILIE.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {familyMembers.map((member) => (
          <Card key={member.name} className="text-center">
            <CardHeader className="items-center">
              <Avatar className="h-24 w-24">
                <AvatarImage
                  src={`https://picsum.photos/seed/${member.avatarSeed}/200/200`}
                  alt={member.name}
                  data-ai-hint="person portrait"
                />
                <AvatarFallback>
                  {member.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-xl font-headline">
                {member.name}
              </CardTitle>
              <p className="text-muted-foreground">{member.role}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
