import { Gem, Coins, Loader2, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useEffect, useState } from "react";

type NisabDisplayProps = {
  currencySymbol: string;
  nisabInGold: number;
  nisabInSilver: number;
  isLoading: boolean;
  lastUpdated?: number;
};

export default function NisabDisplay({ currencySymbol, nisabInGold, nisabInSilver, isLoading, lastUpdated }: NisabDisplayProps) {
  const [timeAgo, setTimeAgo] = useState<string>("");

  useEffect(() => {
    if (!lastUpdated) return;

    const updateRelativeTime = () => {
      const seconds = Math.floor((Date.now() - lastUpdated) / 1000);
      
      let interval = seconds / 31536000;
      if (interval > 1) return setTimeAgo("over a year ago");
      
      interval = seconds / 2592000;
      if (interval > 1) return setTimeAgo(`${Math.floor(interval)} months ago`);
      
      interval = seconds / 86400;
      if (interval > 1) return setTimeAgo(`${Math.floor(interval)} days ago`);
      
      interval = seconds / 3600;
      if (interval > 1) return setTimeAgo(`${Math.floor(interval)} hours ago`);
      
      interval = seconds / 60;
      if (interval > 1) return setTimeAgo(`${Math.floor(interval)} minutes ago`);
      
      setTimeAgo("just now");
    };

    updateRelativeTime();
    const timer = setInterval(updateRelativeTime, 60000); // Update every minute

    return () => clearInterval(timer);
  }, [lastUpdated]);

  const formatCurrency = (value: number) => {
    return `${currencySymbol}${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };
  
  if (isLoading) {
    return (
        <Card className="bg-card/80 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                    <Coins className="h-6 w-6" />
                    <span>Nisab Threshold</span>
                </CardTitle>
                <CardDescription>
                    The minimum wealth required to be eligible to pay Zakat.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 flex flex-col items-center justify-center min-h-[150px]">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-muted-foreground">Fetching live metal prices...</p>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card className="bg-card/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <Coins className="h-6 w-6" />
          <span>Nisab Threshold</span>
        </CardTitle>
        <CardDescription>
          The minimum wealth required to be eligible to pay Zakat.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center p-3 rounded-lg bg-accent/30">
          <div className="flex items-center gap-3">
            <Gem className="h-6 w-6 text-yellow-500" />
            <div>
              <p className="font-semibold">Gold Nisab</p>
              <p className="text-xs text-muted-foreground">Based on 85g of gold</p>
            </div>
          </div>
          <p className="text-lg font-semibold text-primary">{formatCurrency(nisabInGold)}</p>
        </div>
        <div className="flex justify-between items-center p-3 rounded-lg bg-accent/30">
          <div className="flex items-center gap-3">
            <Gem className="h-6 w-6 text-slate-400" />
            <div>
              <p className="font-semibold">Silver Nisab</p>
              <p className="text-xs text-muted-foreground">Based on 595g of silver</p>
            </div>
          </div>
          <p className="text-lg font-semibold text-primary">{formatCurrency(nisabInSilver)}</p>
        </div>
        <div className="flex flex-col items-center gap-1 pt-2">
            <p className="text-xs text-muted-foreground">
                *Nisab values are based on live market rates.
            </p>
            {timeAgo && (
              <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground/80">
                <Clock className="h-3 w-3" />
                <span>Updated {timeAgo}</span>
              </div>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
