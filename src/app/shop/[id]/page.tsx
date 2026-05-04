import { supabase } from '@/lib/supabase';
import { Metadata } from 'next';
import ProductDetailClient from '@/app/shop/[id]/ProductDetailClient';

interface Props {
  params: { id: string };
}

export const runtime = 'edge';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const { data: product } = await supabase
    .from('products')
    .select('name, description')
    .eq('id', id)
    .single();

  return {
    title: product ? `${product.name} | Nutrique Collection` : 'Product Detail | Nutrique',
    description: product?.description || 'Exquisite luxury nuts and dry fruits.',
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const { data: product } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();

  if (!product) {
    return (
      <div className="bg-obsidian min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h1 className="font-serif text-4xl text-champagne mb-4">Discovery Failed</h1>
        <p className="text-gold-dust mb-8">This selection is no longer in our private collection.</p>
        <a href="/shop" className="text-brand-gold font-bold hover:underline">Return to Gallery</a>
      </div>
    );
  }

  // Fetch related products on the server for better initial render
  const { data: related } = await supabase
    .from('products')
    .select('*')
    .neq('id', id)
    .limit(3);

  return <ProductDetailClient product={product} related={related || []} />;
}
