'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { galleryPhotos } from '@/lib/data';
import { Filter, Search, Sparkles } from 'lucide-react';

const allCategories = ['all', ...Array.from(new Set(galleryPhotos.map(p => p.category)))];

export default function GalleryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['all']);

  const filteredPhotos = galleryPhotos.filter(photo => {
    const categoryMatch = selectedCategories.includes('all') || selectedCategories.includes(photo.category);
    const searchMatch = photo.alt.toLowerCase().includes(searchTerm.toLowerCase());
    return categoryMatch && searchMatch;
  });

  const handleCategoryChange = (category: string) => {
    if (category === 'all') {
      setSelectedCategories(selectedCategories.includes('all') ? [] : ['all']);
    } else {
      let newCategories = selectedCategories.filter(c => c !== 'all');
      if (newCategories.includes(category)) {
        newCategories = newCategories.filter(c => c !== category);
      } else {
        newCategories.push(category);
      }
      if (newCategories.length === 0 || newCategories.length === allCategories.length -1) {
          setSelectedCategories(['all'])
      } else {
        setSelectedCategories(newCategories);
      }
    }
  };


  return (
    <div className="bg-muted/40 min-h-screen">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Photo Gallery</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore moments of triumph and breathtaking scenery from past events.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  <span>Filter & Search</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="Search photos..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="space-y-4">
                  <h3 className="font-semibold">Categories</h3>
                  <div className="space-y-2">
                    {allCategories.map(category => (
                      <div key={category} className="flex items-center space-x-2">
                        <Checkbox
                          id={category}
                          checked={selectedCategories.includes(category)}
                          onCheckedChange={() => handleCategoryChange(category)}
                        />
                        <label
                          htmlFor={category}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 capitalize"
                        >
                          {category}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredPhotos.map((photo) => (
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
              {filteredPhotos.length === 0 && (
                 <div className="sm:col-span-2 xl:col-span-3 text-center py-12">
                    <p className="text-muted-foreground">No photos match your criteria.</p>
                 </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
