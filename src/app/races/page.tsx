import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { races } from '@/lib/data';
import { CheckCircle, Route, TrendingUp } from 'lucide-react';

export default function RacesPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Our Races</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            From grueling sky races to fun runs for the whole family, find the perfect challenge in the Clarée Valley.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-12">
          {races.map((race) => (
            <Card key={race.id} className="overflow-hidden flex flex-col md:flex-row shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="md:w-1/3 relative min-h-[250px] md:min-h-0">
                <Image
                  src={race.mapImage}
                  alt={`Map of ${race.name}`}
                  data-ai-hint={race.mapImageHint}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="md:w-2/3 flex flex-col">
                <CardHeader>
                  <CardTitle className="font-headline text-3xl">{race.name}</CardTitle>
                  <CardDescription className="text-base">{race.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-6">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-t pt-4">
                    <div className="flex items-center gap-2">
                      <Route className="w-6 h-6 text-primary" />
                      <div>
                        <p className="font-bold">{race.distance}</p>
                        <p className="text-sm text-muted-foreground">Distance</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-6 h-6 text-primary" />
                      <div>
                        <p className="font-bold">{race.elevation}</p>
                        <p className="text-sm text-muted-foreground">Elevation</p>
                      </div>
                    </div>
                     <div className="flex items-center gap-2">
                      <CheckCircle className="w-6 h-6 text-primary" />
                      <div>
                        <p className="font-bold">{race.difficulty}</p>
                        <p className="text-sm text-muted-foreground">Difficulty</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground">
                    This race is scheduled for {new Date(race.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}.
                  </p>
                </CardContent>
                <div className="p-6 pt-0">
                   <Button size="lg" asChild>
                    <a href="https://www.example.com" target="_blank" rel="noopener noreferrer">
                      Register for {race.name}
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
