import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, TrendingUp, Sprout, Rabbit, ArrowRight, Camera } from 'lucide-react';
import { races, galleryPhotos } from '@/lib/data';

const iconMap: { [key: string]: React.ReactNode } = {
  TrendingUp: <TrendingUp className="w-8 h-8 text-accent" />,
  Sprout: <Sprout className="w-8 h-8 text-accent" />,
  Rabbit: <Rabbit className="w-8 h-8 text-accent" />,
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center">
        <Image
          src="/MARA4.png"
          alt="Scenic view of the Clarée Valley"
          data-ai-hint="mountain valley"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative text-center text-white px-4">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold drop-shadow-lg">
            Marathon de la Clarée
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl">
            Experience the heart of the Alps. Unforgettable races in a breathtaking valley.
          </p>
          <div className="mt-8 flex justify-center">
            <Button size="lg" asChild>
              <a href="https://www.example.com" target="_blank" rel="noopener noreferrer">
                Register for an Event
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section id="races" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Upcoming Races</h2>
            <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
              Choose your challenge and join us for an incredible weekend of trail running.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {races.map((race) => (
              <Card key={race.id} className="bg-card hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <div className="p-3 rounded-md bg-accent/10">
                    {iconMap[race.icon]}
                  </div>
                  <CardTitle className="font-headline text-2xl">{race.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <Calendar className="w-5 h-5" />
                    <span>{new Date(race.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <div className="flex justify-around pt-2">
                    <div className="text-center">
                      <p className="font-bold text-lg text-foreground">{race.distance}</p>
                      <p className="text-sm text-muted-foreground">Distance</p>
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-lg text-foreground">{race.elevation}</p>
                      <p className="text-sm text-muted-foreground">Elevation</p>
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-lg text-foreground">{race.difficulty}</p>
                      <p className="text-sm text-muted-foreground">Difficulty</p>
                    </div>
                  </div>
                   <Button variant="outline" className="w-full mt-4" asChild>
                    <Link href="/races">
                      Learn More <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery-preview" className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Glimpses of Glory</h2>
            <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
              Explore moments of triumph and breathtaking scenery from past events.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryPhotos.map((photo) => (
              <Link href="/gallery" key={photo.id} className="block relative aspect-square overflow-hidden rounded-lg group">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  data-ai-hint={photo.hint}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white font-semibold text-center px-2">{photo.alt}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/gallery">
                <Camera className="mr-2" />
                View Full Gallery
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
