import { Mountain, Facebook, Twitter, Instagram } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground py-8">
      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col items-start gap-4">
          <Link href="/" className="flex items-center gap-2" prefetch={false}>
            <Mountain className="h-8 w-8 text-primary" />
            <span className="font-headline text-2xl font-bold text-foreground">Marathon de la Clarée</span>
          </Link>
          <p className="text-sm">Promoting popular races in the beautiful Clarée Valley.</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="font-headline font-semibold text-foreground mb-3">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/races" className="hover:text-primary transition-colors">Races</Link></li>
              <li><Link href="/results" className="hover:text-primary transition-colors">Results</Link></li>
              <li><Link href="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline font-semibold text-foreground mb-3">Legal</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-start md:items-end gap-4">
          <h4 className="font-headline font-semibold text-foreground">Follow Us</h4>
          <div className="flex gap-4">
            <Link href="#" aria-label="Facebook"><Facebook className="h-6 w-6 hover:text-primary transition-colors" /></Link>
            <Link href="#" aria-label="Twitter"><Twitter className="h-6 w-6 hover:text-primary transition-colors" /></Link>
            <Link href="#" aria-label="Instagram"><Instagram className="h-6 w-6 hover:text-primary transition-colors" /></Link>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 md:px-6 mt-8 text-center text-sm">
        &copy; {new Date().getFullYear()} Marathon de la Clarée. All rights reserved.
      </div>
    </footer>
  );
}
