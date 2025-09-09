'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { galleryPhotos } from '@/lib/data';
import { Camera, PlusCircle } from 'lucide-react';
import Link from 'next/link';

export default function GalleryPage() {
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedRace, setSelectedRace] = useState<string>('all');

  const years = useMemo(() => ['all', ...Array.from(new Set(galleryPhotos.map(p => p.year.toString()))).sort((a,b) => Number(b) - Number(a))], []);
  const raceTypes = useMemo(() => ['all', ...Array.from(new Set(galleryPhotos.map(p => p.raceType)))], []);

  const filteredPhotos = useMemo(() => {
    return galleryPhotos.filter(photo => 
      (selectedYear === 'all' || photo.year.toString() === selectedYear) &&
      (selectedRace === 'all' || photo.raceType === selectedRace)
    );
  }, [selectedYear, selectedRace]);

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Photo Gallery</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Relive the moments. A collection of photos capturing the spirit of the Clarée Valley races.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8 p-4 border rounded-lg bg-card justify-between items-center">
          <div className="flex flex-col md:flex-row gap-4">
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Filter by Year" />
              </SelectTrigger>
              <SelectContent>
                {years.map(year => (
                  <SelectItem key={year} value={year}>{year === 'all' ? 'All Years' : year}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedRace} onValueChange={setSelectedRace}>
              <SelectTrigger className="w-full md:w-[240px]">
                <SelectValue placeholder="Filter by Race" />
              </SelectTrigger>
              <SelectContent>
                {raceTypes.map(race => (
                  <SelectItem key={race} value={race}>{race === 'all' ? 'All Races' : race}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
           <Button asChild>
            <Link href="/gallery/generate">
              <PlusCircle className="mr-2 h-4 w-4" />
              Generate with AI
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredPhotos.map((photo) => (
            <div key={photo.id} className="group relative aspect-w-1 aspect-h-1">
              <div className="w-full h-full overflow-hidden rounded-lg">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  data-ai-hint={photo.hint}
                  fill
                  className="object-cover w-full h-full transition-transform duration-300 ease-in-out group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="p-4 absolute bottom-0 left-0 text-white">
                  <p className="font-bold">{photo.raceType}</p>
                  <p className="text-sm">{photo.year}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPhotos.length === 0 && (
          <div className="text-center col-span-full py-24">
            <Camera className="mx-auto h-12 w-12 text-muted-foreground" />
            <p className="mt-4 text-muted-foreground">No photos found for the selected filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
