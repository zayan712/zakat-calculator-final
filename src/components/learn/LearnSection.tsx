"use client";

import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { generateZakatEducationalContent } from "@/ai/flows/generate-zakat-educational-content";
import type { GenerateZakatEducationalContentOutput } from "@/ai/flows/generate-zakat-educational-content";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ScrollArea } from "@/components/ui/scroll-area";

type KnowledgeLevel = "beginner" | "intermediate" | "advanced";

export function LearnSection() {
  const [level, setLevel] = useState<KnowledgeLevel>("beginner");
  const [content, setContent] = useState<GenerateZakatEducationalContentOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const fetchContent = async (knowledgeLevel: KnowledgeLevel) => {
    setIsLoading(true);
    setContent(null);
    try {
      const result = await generateZakatEducationalContent({
        knowledgeLevel,
        language: "en",
      });
      setContent(result);
    } catch (error) {
      console.error("Failed to generate content:", error);
      toast({
        title: "Error",
        description: "Could not load educational content. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleTabChange = (value: string) => {
    const newLevel = value as KnowledgeLevel;
    setLevel(newLevel);
    fetchContent(newLevel);
  };

  // Fetch initial content
  useEffect(() => {
    fetchContent("beginner");
  }, []);

  return (
    <Card>
      <CardContent className="p-4 md:p-6">
        <Tabs value={level} onValueChange={handleTabChange} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="beginner">Beginner</TabsTrigger>
            <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
            <TabsTrigger value="advanced">Advanced</TabsTrigger>
          </TabsList>
          <div className="mt-6 min-h-[400px]">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin mb-4" />
                <p>Generating personalized content...</p>
              </div>
            ) : content ? (
              <div className="space-y-6 prose prose-sm max-w-none text-foreground prose-headings:text-primary prose-h3:mt-0">
                <div className="p-4 bg-background rounded-lg border">
                    <h3>Principles of Zakat</h3>
                    <p>{content.principles}</p>
                </div>
                
                <div className="p-4 bg-background rounded-lg border">
                    <h3>Frequently Asked Questions</h3>
                    <Accordion type="single" collapsible className="w-full">
                      {content.faqs.map((faq, index) => (
                        <AccordionItem value={`item-${index}`} key={index}>
                          <AccordionTrigger>{faq.question}</AccordionTrigger>
                          <AccordionContent>{faq.answer}</AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                </div>

                <div className="p-4 bg-background rounded-lg border">
                    <h3>Manual Calculation Guide</h3>
                    <ScrollArea className="h-72">
                        <div className="whitespace-pre-wrap pr-4">{content.manualCalculationGuide}</div>
                    </ScrollArea>
                </div>
              </div>
            ) : (
                 <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                    <p>Select a level to view content.</p>
                </div>
            )}
          </div>
        </Tabs>
      </CardContent>
    </Card>
  );
}
