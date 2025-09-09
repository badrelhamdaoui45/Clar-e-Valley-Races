'use client';

import { useState } from 'react';
import type { ChangeEvent } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { generatePhotoCaptions } from '@/ai/flows/generate-photo-captions';
import type { GeneratePhotoCaptionsOutput } from '@/ai/flows/generate-photo-captions';
import { Upload, Sparkles, Wand2, Clipboard, ClipboardCheck } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';

export function PhotoCaptionGenerator() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GeneratePhotoCaptionsOutput | null>(null);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 4 * 1024 * 1024) { // 4MB limit
        toast({
          title: 'File too large',
          description: 'Please select a file smaller than 4MB.',
          variant: 'destructive',
        });
        return;
      }
      setFile(selectedFile);
      setResult(null);

      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async () => {
    if (!preview) {
      toast({
        title: 'No photo selected',
        description: 'Please select a photo to generate captions.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);
    setCopied(false);

    try {
      const output = await generatePhotoCaptions({ photoDataUri: preview });
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        title: 'An error occurred',
        description: 'Failed to generate captions. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result?.caption) {
      navigator.clipboard.writeText(result.caption);
      setCopied(true);
      toast({
        title: 'Copied!',
        description: 'Caption copied to clipboard.',
      });
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="relative border-2 border-dashed border-muted-foreground/50 rounded-lg p-4 text-center cursor-pointer hover:bg-muted/50 transition-colors">
          <Input
            id="picture"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          {preview ? (
            <div className="relative mx-auto max-h-[400px] aspect-video">
              <Image
                src={preview}
                alt="Photo preview"
                fill
                className="rounded-md object-contain"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground py-10">
              <Upload className="w-10 h-10" />
              <p className="font-semibold">Click to upload or drag & drop</p>
              <p className="text-sm">PNG, JPG, WEBP (Max 4MB)</p>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="text-center">
        <Button onClick={handleSubmit} disabled={!file || isLoading} size="lg">
          {isLoading ? (
            <>
              <Sparkles className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Wand2 className="mr-2 h-4 w-4" />
              Generate Caption & Tags
            </>
          )}
        </Button>
      </CardContent>

      {(isLoading || result) && (
        <CardFooter className="flex flex-col items-start gap-4">
          <h3 className="font-headline text-2xl font-semibold">Generated Content</h3>
          {isLoading && (
             <div className="w-full space-y-4">
                <Skeleton className="h-6 w-3/4" />
                <div className="flex gap-2">
                    <Skeleton className="h-6 w-20" />
                    <Skeleton className="h-6 w-24" />
                    <Skeleton className="h-6 w-16" />
                </div>
            </div>
          )}
          {result && (
            <div className="w-full space-y-4 p-4 border rounded-lg bg-muted">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-foreground">Caption</h4>
                   <Button variant="ghost" size="sm" onClick={copyToClipboard}>
                    {copied ? <ClipboardCheck className="w-4 h-4 mr-2" /> : <Clipboard className="w-4 h-4 mr-2" />}
                    {copied ? 'Copied' : 'Copy'}
                  </Button>
                </div>
                <p className="text-muted-foreground italic">"{result.caption}"</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {result.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
        </CardFooter>
      )}
    </Card>
  );
}
