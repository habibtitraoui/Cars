import {getTranslations} from 'next-intl/server';
import {featuredVehicles} from '@/data/vehicles';
import {VehicleCard} from '@/components/vehicles/VehicleCard';
import {SectionHeading} from '@/components/ui/SectionHeading';
import {Button} from '@/components/ui/Button';
import {LightLines} from '@/components/ui/light-lines';

/** Home grid of featured motorcars with staggered reveal delays. */
export async function FeaturedVehicles() {
  const t = await getTranslations('Featured');

  return (
    <section className="shell section-y relative" aria-labelledby="featured-title">
      {/* Vengeance UI light-lines — champagne spotlight streaks behind the grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <LightLines
          gradientFrom="#0b0d10"
          gradientTo="#101317"
          lineColor="#d4a84f"
          lightColor="#f4e6c4"
          linesOpacity={0.05}
          lightsOpacity={0.35}
          speedMultiplier={0.6}
        />
      </div>

      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id="featured-title"
          eyebrow={t('eyebrow')}
          title={t('title')}
          description={t('description')}
        />
        <div data-reveal="up" data-reveal-delay="0.15" className="shrink-0">
          <Button href="/inventory" variant="outline">
            {t('viewAll')}
          </Button>
        </div>
      </div>

      <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {featuredVehicles.map((vehicle, index) => (
          <VehicleCard
            key={vehicle.slug}
            vehicle={vehicle}
            delay={index * 0.08}
            priority={index < 2}
          />
        ))}
      </div>
    </section>
  );
}
