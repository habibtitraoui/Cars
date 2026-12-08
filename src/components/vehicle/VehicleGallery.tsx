'use client';

import Image from 'next/image';
import {useTranslations} from 'next-intl';
import {useState} from 'react';
import {cn} from '@/lib/utils';

type Props = {
  gallery: string[];
  alt: string;
};

/**
 * Detail gallery: large stage with keyboard-accessible thumbnails.
 * The parent keys this component by vehicle slug, so state resets
 * naturally between vehicles.
 */
export function VehicleGallery({gallery, alt}: Props) {
  const t = useTranslations('Vehicle');
  const [index, setIndex] = useState(0);

  const active = gallery[index] ?? gallery[0];

  return (
    <div data-reveal="up" className="vehicle-gallery">
      <div className="vehicle-gallery-stage relative aspect-[16/11] overflow-hidden bg-graphite">
        <Image
          src={active}
          alt={`${alt} — ${t('gallery')} ${index + 1}/${gallery.length}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover"
        />
        <span className="absolute end-4 bottom-4 border border-hairline bg-midnight/70 px-3 py-1.5 text-[0.6rem] tracking-[0.2em] text-ivory-dim uppercase backdrop-blur-sm" dir="ltr">
          {String(index + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-3" role="group" aria-label={t('gallery')}>
        {gallery.map((image, imageIndex) => (
          <button
            key={image}
            type="button"
            onClick={() => setIndex(imageIndex)}
            aria-pressed={imageIndex === index}
            aria-label={`${t('gallery')} ${imageIndex + 1}`}
            className={cn(
              'relative aspect-[16/11] overflow-hidden border transition-all duration-300',
              imageIndex === index
                ? 'border-gold opacity-100'
                : 'border-transparent opacity-55 hover:opacity-90'
            )}
          >
            <Image
              src={image}
              alt=""
              fill
              sizes="(max-width: 1024px) 25vw, 14vw"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
