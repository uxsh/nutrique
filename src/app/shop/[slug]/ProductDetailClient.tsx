'use client';

import { useCartStore } from '../../../store/useCartStore';
import { useToastStore } from '../../../store/useToastStore';
import DailyRitualLayout from './layouts/DailyRitualLayout';
import TrailMixLayout from './layouts/TrailMixLayout';

interface ProductDetailClientProps {
  product: any;
  related: any[];
}

export default function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const addItem = useCartStore((state: any) => state.addItem);
  const addToast = useToastStore((state: any) => state.addToast);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price_paise: product.price_paise,
      image: product.images?.[0] || '/almonds.png',
      quantity: 1,
      weight: product.weight
    });
    addToast(`${product.name} added to your collection.`, 'success');
  };

  // Determine which layout to use based on the specific launch slugs
  const isTrailMix = product.slug === 'trail-mix-custom';

  if (isTrailMix) {
    return (
      <TrailMixLayout
        product={product}
        related={related}
        onAddToCart={handleAddToCart}
      />
    );
  }

  // Default to DailyRitualLayout for the essentials mix
  return (
    <DailyRitualLayout
      product={product}
      related={related}
      onAddToCart={handleAddToCart}
    />
  );
}
