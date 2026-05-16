'use client';

import { useCartStore } from '../../../store/useCartStore';
import { useToastStore } from '../../../store/useToastStore';
import { useRouter } from 'next/navigation';
import DailyRitualLayout from './layouts/DailyRitualLayout';
import TrailMixLayout from './layouts/TrailMixLayout';

interface ProductDetailClientProps {
  product: any;
  related: any[];
}

export default function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const router = useRouter();
  const addItem = useCartStore((state: any) => state.addItem);
  const addToast = useToastStore((state: any) => state.addToast);

  const handleAddToCart = (quantity: number = 1, isSubscription: boolean = false, customData?: any) => {
    let finalPrice = customData?.price_paise;
    if (finalPrice === undefined) {
      const discountPct = product.subscription_discount_pct || 0;
      finalPrice = isSubscription
        ? Math.round(product.price_paise * (1 - discountPct / 100))
        : product.price_paise;
    }

    const weight = customData?.weight || product.weight;
    
    // For custom products, we use a unique ID so they don't stack incorrectly
    const isCustom = !!customData?.ingredients;
    const baseId = isCustom ? `${product.id}-${Date.now()}` : product.id;
    const cartItemId = isSubscription ? `${baseId}-sub` : baseId;

    addItem({
      id: cartItemId,
      name: product.name,
      price_paise: finalPrice,
      image: product.images?.[0] || '/almonds.png',
      quantity: quantity,
      weight: weight,
      is_subscription: isSubscription,
      configuration: customData?.ingredients ? { ingredients: customData.ingredients } : undefined
    });
    addToast(`${product.name} added to your collection.`, 'success', {
      label: 'Go to Checkout',
      onClick: () => router.push('/cart')
    });
  };

  // Determine which layout to use based on the specific launch slugs
  const isTrailMix = product.slug === 'tailored-mix-configure';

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

