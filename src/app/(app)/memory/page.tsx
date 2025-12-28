'use client';
import { BrainCircuit, Trash2 } from "lucide-react";
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import type { ExtractMemoryFromConversationOutput } from "@/ai/flows/extract-memory-from-conversation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { collection, writeBatch, doc } from 'firebase/firestore';
import { Skeleton } from "@/components/ui/skeleton";

type Memory = ExtractMemoryFromConversationOutput['memories'][0] & { id: string };

export default function MemoryPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const memoriesQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return collection(firestore, 'users', user.uid, 'memories');
  }, [user, firestore]);

  const { data: memories, isLoading } = useCollection<Memory>(memoriesQuery);

  const clearMemories = async () => {
    if (!firestore || !user || !memories || memories.length === 0) return;
    const batch = writeBatch(firestore);
    const memoriesCollection = collection(firestore, 'users', user.uid, 'memories');
    memories.forEach(memory => {
        const docRef = doc(memoriesCollection, memory.id);
        batch.delete(docRef);
    });
    await batch.commit();
  };

  const groupedMemories = (memories || []).reduce((acc, memory) => {
    const category = memory.category || 'uncategorized';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(memory);
    return acc;
  }, {} as Record<string, Memory[]>);

  const categories = Object.keys(groupedMemories);

  return (
    <div className="container mx-auto max-w-4xl p-4 sm:p-6">
      <header className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="text-center sm:text-left mb-4 sm:mb-0">
          <div className="flex items-center justify-center sm:justify-start gap-3">
             <BrainCircuit className="h-10 w-10 text-primary" />
             <h1 className="text-4xl font-bold font-headline text-foreground">
              Memory Bank
            </h1>
          </div>
          <p className="text-lg text-muted-foreground mt-2">
            Here's everything your companions remember about you.
          </p>
        </div>
        {memories && memories.length > 0 && (
          <Button variant="destructive" onClick={clearMemories}>
            <Trash2 className="mr-2 h-4 w-4" /> Clear All Memories
          </Button>
        )}
      </header>
       
      {isLoading && (
        <div className="space-y-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
        </div>
      )}

      {!isLoading && memories && memories.length === 0 && (
         <div className="text-center py-20 border-2 border-dashed rounded-lg">
            <h3 className="text-lg font-semibold">No Memories Yet</h3>
            <p className="text-muted-foreground">Start chatting with a companion, and they'll start learning about you!</p>
        </div>
      )}

      {!isLoading && memories && memories.length > 0 && (
        <Accordion type="multiple" defaultValue={categories} className="w-full">
            {categories.map((category) => (
                <AccordionItem value={category} key={category}>
                    <AccordionTrigger className="text-xl font-headline capitalize">{category}</AccordionTrigger>
                    <AccordionContent>
                        <div className="grid gap-4">
                            {groupedMemories[category].map((memory) => (
                                <Card key={memory.id} className="bg-card/50">
                                    <CardContent className="p-4">
                                        {Object.entries(memory.data).map(([key, value]) => (
                                            <div key={key} className="flex justify-between items-center text-sm">
                                                <span className="font-semibold capitalize mr-2">{key.replace(/_/g, ' ')}:</span>
                                                <span className="text-muted-foreground text-right">{String(value)}</span>
                                            </div>
                                        ))}
                                        <div className="mt-3 flex justify-between items-center">
                                            <Badge variant="outline">From: {memory.source.conversationId}</Badge>
                                            <Badge variant="secondary">Confidence: {Math.round(memory.confidence * 100)}%</Badge>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
      )}
    </div>
  );
}
