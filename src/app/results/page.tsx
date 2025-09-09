'use client';

import { useState, useMemo } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { results } from '@/lib/data';
import { Trophy } from 'lucide-react';

export default function ResultsPage() {
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedRace, setSelectedRace] = useState<string>('all');

  const years = useMemo(() => ['all', ...Array.from(new Set(results.map(r => r.year.toString()))).sort((a,b) => Number(b) - Number(a))], []);
  const raceNames = useMemo(() => ['all', ...Array.from(new Set(results.map(r => r.race)))], []);

  const filteredResults = useMemo(() => {
    return results.filter(result => 
      (selectedYear === 'all' || result.year.toString() === selectedYear) &&
      (selectedRace === 'all' || result.race === selectedRace)
    );
  }, [selectedYear, selectedRace]);

  return (
    <div className="bg-muted min-h-[calc(100vh-8rem)]">
      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Race Archives</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse through the results from previous years and celebrate the achievements of our runners.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Filter Results</CardTitle>
            <div className="flex flex-col md:flex-row gap-4 pt-4">
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="Select Year" />
                </SelectTrigger>
                <SelectContent>
                  {years.map(year => (
                    <SelectItem key={year} value={year}>{year === 'all' ? 'All Years' : year}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedRace} onValueChange={setSelectedRace}>
                <SelectTrigger className="w-full md:w-[240px]">
                  <SelectValue placeholder="Select Race" />
                </SelectTrigger>
                <SelectContent>
                  {raceNames.map(race => (
                    <SelectItem key={race} value={race}>{race === 'all' ? 'All Races' : race}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px]">Position</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Race</TableHead>
                    <TableHead>Year</TableHead>
                    <TableHead className="text-right">Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredResults.length > 0 ? (
                    filteredResults.map((result, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                             {result.position <= 3 && <Trophy className={`w-5 h-5 ${result.position === 1 ? 'text-yellow-500' : result.position === 2 ? 'text-slate-400' : 'text-orange-600'}`} />}
                             {result.position}
                          </div>
                        </TableCell>
                        <TableCell>{result.runnerName}</TableCell>
                        <TableCell>{result.race}</TableCell>
                        <TableCell>{result.year}</TableCell>
                        <TableCell className="text-right">{result.time}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center h-24">
                        No results found for the selected filters.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
