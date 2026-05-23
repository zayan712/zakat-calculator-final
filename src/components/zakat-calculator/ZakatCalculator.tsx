"use client";

import { useState, useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Wallet, Gem, TrendingUp, Package, TrendingDown, Banknote, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardDescription, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";

import { currencies, type Currency } from "@/lib/currencies";
import { NISAB_GOLD_GRAMS, NISAB_SILVER_GRAMS, ZAKAT_RATE } from "@/lib/constants";
import { getMetalPrices, type MetalPricesOutput } from "@/ai/flows/get-metal-prices";

import NisabDisplay from "./NisabDisplay";
import ResultsCard from "./ResultsCard";

const formSchema = z.object({
  cash: z.coerce.number().min(0, "Value must be positive").default(0),
  gold: z.coerce.number().min(0, "Value must be positive").default(0),
  silver: z.coerce.number().min(0, "Value must be positive").default(0),
  investments: z.coerce.number().min(0, "Value must be positive").default(0),
  otherAssets: z.coerce.number().min(0, "Value must be positive").default(0),
  liabilities: z.coerce.number().min(0, "Value must be positive").default(0),
});

type CalculationResult = {
  totalWealth: number;
  isEligible: boolean;
  zakatAmount: number;
};

const assetFields = [
  { name: "cash", label: "Cash & Bank Balances", icon: Banknote },
  { name: "gold", label: "Gold (grams)", icon: Gem, hint: "Enter weight in grams" },
  { name: "silver", label: "Silver (grams)", icon: Gem, hint: "Enter weight in grams" },
  { name: "investments", label: "Stocks & Investments", icon: TrendingUp },
  { name: "otherAssets", label: "Trade Goods (Inventory)", icon: Package, hint: "Current market value of goods held for resale." },
] as const;


export default function ZakatCalculator() {
  const [currency, setCurrency] = useState<Currency>(currencies.find(c => c.code === 'PKR') || currencies[0]);
  const [nisab, setNisab] = useState({ gold: 0, silver: 0 });
  const [nisabSource, setNisabSource] = useState<'gold' | 'silver'>('silver');
  const [calculationResult, setCalculationResult] = useState<CalculationResult | null>(null);
  const [lastSubmittedValues, setLastSubmittedValues] = useState<z.infer<typeof formSchema> | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const { toast } = useToast();

  const [metalPrices, setMetalPrices] = useState<MetalPricesOutput | null>(null);
  const [isFetchingPrices, setIsFetchingPrices] = useState(true);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cash: 0,
      gold: 0,
      silver: 0,
      investments: 0,
      otherAssets: 0,
      liabilities: 0,
    },
  });
  
  useEffect(() => {
    const fetchPrices = async () => {
      try {
        setIsFetchingPrices(true);
        const prices = await getMetalPrices();
        setMetalPrices(prices);
      } catch (error) {
        console.error("Failed to fetch metal prices:", error);
        toast({
          title: "Error",
          description: "Could not load live metal prices. Using estimated values.",
          variant: "destructive",
        });
        setMetalPrices({
            goldPricePerGramUsd: 75.0,
            silverPricePerGramUsd: 1.0,
            timestamp: Date.now(),
        });
      } finally {
        setIsFetchingPrices(false);
      }
    };
    fetchPrices();
  }, [toast]);

  const sortedCurrencies = useMemo(() => {
      return [...currencies].sort((a, b) => a.code.localeCompare(b.code));
  }, []);

  const goldPricePerGram = useMemo(() => (metalPrices?.goldPricePerGramUsd || 0) * currency.rate, [metalPrices, currency]);
  const silverPricePerGram = useMemo(() => (metalPrices?.silverPricePerGramUsd || 0) * currency.rate, [metalPrices, currency]);

  useEffect(() => {
    const nisabInGold = goldPricePerGram * NISAB_GOLD_GRAMS;
    const nisabInSilver = silverPricePerGram * NISAB_SILVER_GRAMS;
    setNisab({ gold: nisabInGold, silver: nisabInSilver });
    setCalculationResult(null);
  }, [currency, goldPricePerGram, silverPricePerGram]);

  const handleCurrencyChange = (code: string) => {
    const newCurrency = currencies.find((c) => c.code === code) || currencies[0];
    setCurrency(newCurrency);
    form.reset();
    setCalculationResult(null);
  };

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setIsCalculating(true);

    const goldValue = values.gold * goldPricePerGram;
    const silverValue = values.silver * silverPricePerGram;

    const totalAssets = values.cash + goldValue + silverValue + values.investments + values.otherAssets;
    const totalWealth = totalAssets - values.liabilities;
    
    const nisabThreshold = nisabSource === 'gold' ? nisab.gold : nisab.silver;
    const isEligible = totalWealth >= nisabThreshold;
    const zakatAmount = isEligible ? totalWealth * ZAKAT_RATE : 0;
    
    setTimeout(() => {
      setLastSubmittedValues(values);
      setCalculationResult({ totalWealth, isEligible, zakatAmount });
      setIsCalculating(false);
    }, 1000);
  };

  return (
    <div className="space-y-8 flex justify-center">
      <Card className="w-full">
        <CardHeader className="text-center">
          <CardTitle>Zakat Calculator</CardTitle>
          <CardDescription>Enter your assets and liabilities to calculate your Zakat.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="mb-8 space-y-8">
                <div className="max-w-2xl mx-auto space-y-6">
                    <div>
                        <Label className="font-semibold">Select Currency</Label>
                        <p className="text-xs text-muted-foreground pb-2">All calculations will be based on this currency.</p>
                        <Select onValueChange={handleCurrencyChange} defaultValue={currency.code}>
                            <SelectTrigger className="w-full sm:w-[280px]">
                                <SelectValue placeholder="Select a currency" />
                            </SelectTrigger>
                            <SelectContent>
                                {sortedCurrencies.map((c) => (
                                <SelectItem key={c.code} value={c.code}>
                                    {c.code} - {c.name}
                                </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <Label className="font-semibold">Choose Nisab Standard</Label>
                        <p className="text-xs text-muted-foreground pb-2">Select the standard to determine Zakat eligibility. Silver is the default as it typically sets a lower threshold.</p>
                        <RadioGroup
                            value={nisabSource}
                            onValueChange={(value) => setNisabSource(value as 'gold' | 'silver')}
                            className="flex gap-4 pt-2"
                        >
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="silver" id="silver-nisab" />
                                <Label htmlFor="silver-nisab" className="font-normal">Silver (Recommended)</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="gold" id="gold-nisab" />
                                <Label htmlFor="gold-nisab" className="font-normal">Gold</Label>
                            </div>
                        </RadioGroup>
                    </div>
                    <div className="w-full">
                        <NisabDisplay 
                            currencySymbol={currency.symbol} 
                            nisabInGold={nisab.gold} 
                            nisabInSilver={nisab.silver} 
                            isLoading={isFetchingPrices}
                            lastUpdated={metalPrices?.timestamp}
                        />
                    </div>
                </div>
            </div>

          <Separator className="my-8"/>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <fieldset disabled={isFetchingPrices} className="max-w-2xl mx-auto w-full">
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-primary flex items-center gap-2">
                    <Wallet /> Zakatable Assets
                  </h3>
                  {assetFields.map(field => (
                    <FormField
                      key={field.name}
                      control={form.control}
                      name={field.name}
                      render={({ field: formField }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <field.icon className="h-4 w-4 text-muted-foreground" />
                            {field.label}
                          </FormLabel>
                          <FormControl>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-medium">
                                {field.name === 'gold' || field.name === 'silver' ? 'g' : currency.symbol}
                              </span>
                              <Input 
                                type="number" 
                                placeholder="0.00" 
                                {...formField} 
                                className={field.name === 'gold' || field.name === 'silver' ? "pl-7" : "pl-10"} 
                              />
                            </div>
                          </FormControl>
                          {field.hint && <FormDescription>{field.hint}</FormDescription>}
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  ))}

                  <div className="pt-6 space-y-6">
                    <h3 className="text-lg font-semibold text-destructive flex items-center gap-2">
                      <TrendingDown /> Deductible Liabilities
                    </h3>
                    <FormField
                        control={form.control}
                        name="liabilities"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <TrendingDown className="h-4 w-4 text-muted-foreground" />
                              Debts &amp; Immediate Expenses
                            </FormLabel>
                            <FormControl>
                              <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-medium">
                                  {currency.symbol}
                                </span>
                                <Input type="number" placeholder="0.00" {...field} className="pl-10" />
                              </div>
                            </FormControl>
                            <FormDescription>e.g., loans, bills due</FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                  </div>
                </div>
              </fieldset>

               <div className="flex justify-center pt-6">
                  <Button type="submit" size="lg" disabled={isCalculating || isFetchingPrices}>
                    {isCalculating ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Calculating...
                      </>
                    ) : (
                      "Calculate Zakat"
                    )}
                  </Button>
                </div>
            </form>
          </Form>

          <Separator className="my-12"/>
          <div className="max-w-2xl mx-auto w-full">
            <ResultsCard 
                result={calculationResult} 
                isLoading={isCalculating} 
                currencySymbol={currency.symbol} 
                goldPricePerGram={goldPricePerGram} 
                silverPricePerGram={silverPricePerGram}
                inputValues={lastSubmittedValues || undefined}
                nisabSource={nisabSource}
                nisabValue={nisabSource === 'gold' ? nisab.gold : nisab.silver}
            />
          </div>

        </CardContent>
      </Card>
    </div>
  );
}
