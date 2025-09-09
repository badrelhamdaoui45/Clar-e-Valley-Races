import { PhotoCaptionGenerator } from '@/components/photo-caption-generator';
import { Sparkles } from 'lucide-react';

export default function GenerateCaptionPage() {
  return (
    <div className="bg-muted min-h-[calc(100vh-8rem)]">
      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <Sparkles className="mx-auto h-12 w-12 text-primary" />
            <h1 className="font-headline text-4xl md:text-5xl font-bold mt-4">AI Photo Enhancer</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Upload a photo from one of our races and let our AI generate a creative caption and relevant tags for you!
            </p>
          </div>
          <PhotoCaptionGenerator />
        </div>
      </div>
    </div>
  );
}
