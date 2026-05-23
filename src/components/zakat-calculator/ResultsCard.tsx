"use client";

import { CircleDollarSign, HeartHandshake, ShieldAlert, Loader2, Sparkles, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ZAKAT_RATE } from "@/lib/constants";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

type ResultsCardProps = {
  result: {
    totalWealth: number;
    isEligible: boolean;
    zakatAmount: number;
  } | null;
  isLoading: boolean;
  currencySymbol: string;
  goldPricePerGram: number;
  silverPricePerGram: number;
  inputValues?: {
    cash: number;
    gold: number;
    silver: number;
    investments: number;
    otherAssets: number;
    liabilities: number;
  };
  nisabSource: 'gold' | 'silver';
  nisabValue: number;
};

export default function ResultsCard({ 
  result, 
  isLoading, 
  currencySymbol, 
  goldPricePerGram, 
  silverPricePerGram, 
  inputValues,
  nisabSource,
  nisabValue
}: ResultsCardProps) {
    const formatCurrency = (value: number) => {
        return `${currencySymbol}${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    };

    const generatePdf = () => {
        if (!result || !inputValues) return;

        const doc = new jsPDF();
        const timestamp = new Date().toLocaleString();

        // Title
        doc.setFontSize(20);
        doc.setTextColor(0, 100, 100); // Primary color theme
        doc.text("Zakat Calculation Report", 105, 20, { align: "center" });

        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text(`Generated on: ${timestamp}`, 105, 28, { align: "center" });

        // Summary Section
        doc.setFontSize(14);
        doc.setTextColor(0);
        doc.text("Calculation Summary", 14, 40);

        autoTable(doc, {
            startY: 45,
            head: [['Description', 'Value']],
            body: [
                ['Total Zakatable Wealth', formatCurrency(result.totalWealth)],
                ['Nisab Threshold Used', `${nisabSource.toUpperCase()} (${formatCurrency(nisabValue)})`],
                ['Eligible for Zakat', result.isEligible ? "Yes" : "No"],
                ['Zakat Rate', `${(ZAKAT_RATE * 100).toFixed(1)}%`],
                ['Total Zakat Due', formatCurrency(result.zakatAmount)],
            ],
            theme: 'striped',
            headStyles: { fillColor: [0, 100, 100] }
        });

        // Detailed Breakdown
        doc.text("Detailed Breakdown", 14, (doc as any).lastAutoTable.finalY + 15);

        const goldVal = inputValues.gold * goldPricePerGram;
        const silverVal = inputValues.silver * silverPricePerGram;

        autoTable(doc, {
            startY: (doc as any).lastAutoTable.finalY + 20,
            head: [['Asset Category', 'Quantity/Weight', 'Current Value']],
            body: [
                ['Cash & Bank Balances', '-', formatCurrency(inputValues.cash)],
                ['Gold', `${inputValues.gold}g`, formatCurrency(goldVal)],
                ['Silver', `${inputValues.silver}g`, formatCurrency(silverVal)],
                ['Stocks & Investments', '-', formatCurrency(inputValues.investments)],
                ['Trade Goods (Inventory)', '-', formatCurrency(inputValues.otherAssets)],
                ['Total Liabilities', '-', `-${formatCurrency(inputValues.liabilities)}`],
            ],
            theme: 'grid',
            headStyles: { fillColor: [0, 100, 100] }
        });

        // Market Rates
        doc.setFontSize(10);
        const finalY = (doc as any).lastAutoTable.finalY + 10;
        doc.text("Market Rates Used:", 14, finalY);
        doc.text(`Gold: ${formatCurrency(goldPricePerGram)}/g`, 14, finalY + 5);
        doc.text(`Silver: ${formatCurrency(silverPricePerGram)}/g`, 14, finalY + 10);

        doc.setFontSize(12);
        doc.text("Thank you for using the Zakat Calculator.", 105, 280, { align: "center" });

        doc.save("zakat-report.pdf");
    };

    if (isLoading) {
        return (
            <Card className="min-h-[200px] flex justify-center items-center">
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Loader2 className="h-6 w-6 animate-spin" />
                    <p>Calculating...</p>
                </div>
            </Card>
        );
    }
  
    if (!result) {
        return (
             <Card className="min-h-[200px] flex flex-col justify-center items-center text-center">
                <CardHeader>
                    <CardTitle className="flex items-center justify-center gap-2">
                        <Sparkles className="h-6 w-6 text-primary" />
                        Your Zakat Summary
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        Fill in your assets and liabilities to see your Zakat summary here.
                    </p>
                </CardContent>
            </Card>
        );
    }

    if (result.isEligible) {
        const zakatInGold = result.zakatAmount > 0 && goldPricePerGram > 0 ? result.zakatAmount / goldPricePerGram : 0;
        const zakatInSilver = result.zakatAmount > 0 && silverPricePerGram > 0 ? result.zakatAmount / silverPricePerGram : 0;

        return (
            <Card className="bg-primary/5 border-primary">
                <CardHeader>
                    <CardTitle className="text-primary flex items-center justify-center gap-2">
                        <CircleDollarSign className="h-6 w-6" />
                        Zakat Due
                    </CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                    <div className="max-w-full overflow-hidden px-2">
                        <p className="text-2xl sm:text-3xl md:text-4xl font-bold font-headline text-primary break-all">
                            {formatCurrency(result.zakatAmount)}
                        </p>
                    </div>
                    {zakatInGold > 0 && zakatInSilver > 0 && (
                        <p className="text-sm text-muted-foreground -mt-2">
                            (approx. {zakatInGold.toFixed(2)}g of gold or {zakatInSilver.toFixed(2)}g of silver)
                        </p>
                    )}
                    <p className="text-muted-foreground">
                        This is {ZAKAT_RATE * 100}% of your total Zakatable wealth of {formatCurrency(result.totalWealth)}.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                        <Button className="w-full sm:w-auto min-w-[160px]">Donate Now</Button>
                        <Button variant="outline" onClick={generatePdf} className="flex gap-2 w-full sm:w-auto min-w-[160px]">
                            <FileText className="h-4 w-4" />
                            Download Report
                        </Button>
                    </div>
                </CardContent>
            </Card>
        );
    }

    const suggestedSadaqah = result.totalWealth > 0 ? result.totalWealth * ZAKAT_RATE : 0;
    const sadaqahInGold = suggestedSadaqah > 0 && goldPricePerGram > 0 ? suggestedSadaqah / goldPricePerGram : 0;

    return (
         <Card className="bg-accent/20 border-accent">
            <CardHeader>
                <CardTitle className="text-accent-foreground flex items-center justify-center gap-2 text-center">
                    <ShieldAlert className="h-6 w-6" />
                    Not Eligible for Zakat
                </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
                 <p className="text-muted-foreground">
                    Your total wealth of <span className="font-semibold">{formatCurrency(result.totalWealth)}</span> is below the Nisab threshold.
                </p>
                <div className="flex justify-center pb-4">
                    <Button variant="outline" size="sm" onClick={generatePdf} className="flex gap-2">
                        <FileText className="h-4 w-4" />
                        Download PDF Report
                    </Button>
                </div>
                {suggestedSadaqah > 0 && (
                  <div className="bg-background p-4 rounded-lg max-w-md mx-auto">
                      <div className="flex items-center gap-2 justify-center text-primary">
                          <HeartHandshake className="h-5 w-5" />
                          <h4 className="font-semibold">Consider Giving Sadaqah</h4>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">
                          You can still earn rewards by giving a voluntary donation (Sadaqah). A suggested amount is {formatCurrency(suggestedSadaqah)}
                          {sadaqahInGold > 0 && ` (~${sadaqahInGold.toFixed(2)}g gold)`}.
                      </p>
                       <Button variant="outline" className="mt-4">Give Sadaqah</Button>
                  </div>
                )}
            </CardContent>
        </Card>
    );
}
