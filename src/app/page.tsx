import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import ZakatCalculator from '@/components/zakat-calculator/ZakatCalculator';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-zakat-items');

  return (
    <div className="flex flex-col items-center w-full">
      <section className="w-full relative text-center bg-primary/10">
        <div className="w-full h-auto min-h-[28rem] flex items-center justify-center">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-center p-4 md:p-6 text-white">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight font-headline">
              Zakat
            </h1>
            <div className="mt-4 text-base md:text-lg w-full max-w-3xl text-left space-y-3 bg-black/50 p-4 sm:p-6 rounded-lg backdrop-blur-sm">
                <p>
                    Zakat is a mandatory charitable contribution for Muslims who meet specific wealth criteria (Nisab). It is considered a way to purify one's wealth and provide for the less fortunate.
                </p>
                <p>
                    <strong>Rate:</strong> Typically 2.5% of a person’s total qualifying savings and assets held for one lunar year.
                </p>
                <p>
                    <strong>Purpose:</strong> To redistribute wealth, reduce poverty, and support the community (the poor, the needy, those in debt, etc.).
                </p>
                <p>
                    <strong>Spirituality:</strong> It is not seen as a "tax," but as a religious obligation to show gratitude to God.
                </p>
            </div>
          </div>
        </div>
      </section>

      <div className="w-full max-w-5xl p-4 md:p-8 flex justify-center">
        <div className="w-full">
          <ZakatCalculator />
        </div>
      </div>
    </div>
  );
}
