'use client';

import Image from 'next/image';
import { galleryPhotos } from '@/lib/data';

export default function GalleryPage() {
  return (
    <div className="bg-muted/40 min-h-screen">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Photo Gallery</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore moments of triumph and breathtaking scenery from past events.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {galleryPhotos.map((photo) => (
            <div key={photo.id} className="group relative aspect-w-1 aspect-h-1">
              <div className="w-full h-full overflow-hidden rounded-lg">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  data-ai-hint={photo.hint}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                <p className="text-white text-center text-sm">{photo.alt}</p>
              </div>
            </div>
          ))}
          {galleryPhotos.length === 0 && (
             <div className="sm:col-span-2 xl:col-span-4 text-center py-12">
                <p className="text-muted-foreground">No photos found.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}
