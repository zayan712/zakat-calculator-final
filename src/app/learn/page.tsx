import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function LearnPage() {
  return (
    <div className="w-full py-8 md:py-12 px-4 md:px-8 space-y-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">
          Understanding Zakat
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          A comprehensive guide to fulfilling your religious obligation with clarity and accuracy.
        </p>
      </div>

      <Card className="bg-accent/10 border-accent/20">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-bold text-primary">Table of Contents</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm font-medium">
            <li>
              <a href="#how-it-works" className="text-primary hover:underline flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                How Zakat is Calculated
              </a>
            </li>
            <li>
              <a href="#key-points" className="text-primary hover:underline flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                Key Calculation Points
              </a>
            </li>
            <li>
              <a href="#eligibility" className="text-primary hover:underline flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                Who is Eligible to Receive?
              </a>
            </li>
          </ul>
        </CardContent>
      </Card>

      <Card id="how-it-works" className="scroll-mt-20">
        <CardHeader>
          <CardTitle>How Zakat is Calculated</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm max-w-none text-foreground prose-headings:text-primary prose-h3:mt-0">
          <p>
            Zakat is calculated based on a simple 4-step process to ensure you
            fulfill your religious obligation accurately.
          </p>

          <h3>Step 1: Total Your Assets</h3>
          <p>
            List all your Zakatable assets that you have owned for one lunar
            year:
          </p>
          <ul>
            <li>
              <strong>Cash:</strong> Money in bank accounts, cash at home, or
              committees.
            </li>
            <li>
              <strong>Gold & Silver:</strong> The current market value of your
              jewelry or coins.
            </li>
            <li>
              <strong>Business Assets:</strong> The value of stock or goods
              intended for sale.
            </li>
            <li>
              <strong>Investments:</strong> Shares, stocks, or other financial
              investments.
            </li>
          </ul>

          <h3>Step 2: Deduct Your Liabilities</h3>
          <p>
            Subtract any immediate debts or necessary expenses you owe:
          </p>
          <ul>
            <li>
              <strong>Debts:</strong> Personal loans or money owed to others.
            </li>
            <li>
              <strong>Bills:</strong> Outstanding utility or business bills due
              immediately.
            </li>
          </ul>
          <p>
            <strong>Formula:</strong> Total Assets – Total Liabilities = Net
            Assets
          </p>

          <h3>Step 3: Compare with Nisab</h3>
          <p>
            Check if your Net Assets are equal to or more than the Nisab
            Threshold (the minimum wealth required to pay Zakat).
          </p>
          <p>
            According to the current rates, if your wealth exceeds the Silver
            Nisab (e.g., Rs 408,151.29), Zakat becomes mandatory.
          </p>

          <h3>Step 4: Apply the 2.5% Rule</h3>
          <p>If you are above the Nisab, calculate 2.5% of your Net Assets.</p>
          <p>
            <strong>Simple Formula:</strong> Net Assets ÷ 40 = Your Zakat Due
          </p>

          <h4>Example:</h4>
          <div className="p-4 bg-accent/20 rounded-md border border-accent not-prose">
             <p className="text-sm">If your Net Assets (after deducting debts) are Rs 500,000:</p>
             <p className="text-sm"><strong>Calculation:</strong> 500,000 × 2.5%</p>
             <p className="text-sm"><strong>Result:</strong> Your Zakat for the year is Rs 12,500.</p>
          </div>
        </CardContent>
      </Card>

      <Card id="key-points" className="scroll-mt-20">
        <CardHeader>
          <CardTitle>Key Points for Zakat Calculation</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm max-w-none text-foreground prose-headings:text-primary">
          <ul>
            <li>
              <strong>Total Assets (Combined Wealth):</strong> If you possess a mix of gold, silver, and cash, their combined total value is typically compared against the Silver Nisab to determine eligibility.
            </li>
            <li>
              <strong>Basic Necessities:</strong> Zakat is only applicable to wealth that exceeds your basic needs (such as your primary residence, personal vehicle, daily clothing, and essential household items).
            </li>
            <li>
              <strong>Completion of a Lunar Year:</strong> It is necessary for your wealth to remain at or above the Nisab threshold for one full Lunar (Hijri) Year before Zakat becomes due.
            </li>
          </ul>
        </CardContent>
      </Card>

      <Card id="eligibility" className="scroll-mt-20">
        <CardHeader>
          <CardTitle>Who is Eligible to Receive Zakat?</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm max-w-none text-foreground prose-headings:text-primary prose-h3:mt-6">
          <p>
            In Islamic Jurisprudence (Sharia), the categories of people eligible to receive Zakat are clearly defined in the Quran (Surah At-Tawbah, Verse 60). There are eight specific categories:
          </p>

          <h3>The 8 Eligible Categories (Asnaf)</h3>
          <ol>
            <li><strong>Al-Fuqara (The Poor):</strong> Those who have no income or property, or very little to meet their basic needs.</li>
            <li><strong>Al-Masakin (The Needy):</strong> People who may have a job or some assets but their total income does not cover their basic living expenses (often referred to as the "working poor").</li>
            <li><strong>Al-Amilina &apos;Alayha (Zakat Collectors):</strong> Individuals authorized by a legitimate authority or organization to collect, record, and distribute Zakat.</li>
            <li><strong>Al-Mu&apos;allafatu Qulubuhum (To Reconcile Hearts):</strong> Those who have recently embraced Islam and may need financial support to maintain their stability, or those whose hearts are being inclined toward Islam.</li>
            <li><strong>Ar-Riqaab (Freeing Captives):</strong> Historically used to free slaves; in a modern context, it can apply to helping people escape from human trafficking or bondage.</li>
            <li><strong>Al-Gharimin (The Debtors):</strong> People burdened by debt incurred for basic needs (not for luxury or sinful purposes) and who lack the means to pay it off.</li>
            <li><strong>Fi Sabilillah (In the Way of Allah):</strong> Those striving in the cause of God. This often includes students of religious knowledge and those working for the betterment of the Muslim community.</li>
            <li><strong>Ibn al-Sabil (The Wayfarer):</strong> A traveler who has become stranded or is in need of financial help to reach their destination, even if they are wealthy at home.</li>
          </ol>

          <Separator className="my-8" />

          <h3>Important Conditions to Remember</h3>
          <ul>
            <li><strong>The Threshold (Nisab):</strong> The recipient must not possess wealth equal to or exceeding the Nisab (the value of 87.48 grams of gold or 612.36 grams of silver).</li>
            <li><strong>Immediate Family:</strong> You cannot give Zakat to your direct descendants (children, grandchildren) or your direct ancestors (parents, grandparents), as you are already Islamically responsible for their maintenance.</li>
            <li><strong>The Sayyids:</strong> Members of the Prophet Muhammad’s (PBUH) family (Banu Hashim) are traditionally not eligible to receive Zakat.</li>
            <li><strong>Other Relatives:</strong> It is actually highly encouraged to give Zakat to brothers, sisters, paternal/maternal aunts and uncles, or cousins, provided they are eligible. This earns a &quot;double reward&quot;—one for the Zakat and one for upholding family ties (Silat al-Rahm).</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
