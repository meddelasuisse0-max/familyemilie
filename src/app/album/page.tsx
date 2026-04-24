import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AlbumPage() {
  const photos = PlaceHolderImages.filter((p) => p.id.startsWith('album_'));

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold font-headline tracking-tight">
          Album Photo Partagé
        </h1>
        <p className="text-muted-foreground mt-2">
          Revivez les moments précieux de la famille.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {photos.map((photo) => (
          <Card key={photo.id} className="overflow-hidden">
            <CardContent className="p-0">
              <Image
                src={photo.imageUrl}
                alt={photo.description}
                width={600}
                height={400}
                className="w-full h-48 object-cover"
                data-ai-hint={photo.imageHint}
              />
            </CardContent>
            <CardFooter className="p-4">
              <p className="text-sm text-muted-foreground">
                {photo.description}
              </p>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
