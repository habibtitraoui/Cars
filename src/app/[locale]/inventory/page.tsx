import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {PageHeader} from '@/components/ui/PageHeader';
import {InventoryBrowser} from '@/components/inventory/InventoryBrowser';
import {vehicles} from '@/data/vehicles';

type Props = {
  params: Promise<{locale: string}>;
  searchParams: Promise<{search?: string}>;
};

export async function generateMetadata({
  params
}: {
  params: Promise<{locale: string}>;
}): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'Metadata'});
  return {
    title: t('inventory.title'),
    description: t('inventory.description')
  };
}

export default async function InventoryPage({params, searchParams}: Props) {
  const [{locale}, {search = ''}] = await Promise.all([params, searchParams]);
  setRequestLocale(locale);

  const t = await getTranslations('Inventory');

  return (
    <>
      <PageHeader
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('description')}
        image="/images/showroom-interior.jpg"
        className="collection-masthead"
      />
      <div className="pt-10 md:pt-14">
        <InventoryBrowser vehicles={vehicles} initialQuery={search} />
      </div>
    </>
  );
}
