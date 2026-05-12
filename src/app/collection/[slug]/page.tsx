import { supabase } from '@/lib/supabase';
import { Metadata } from 'next';
import Link from 'next/link';
import ProductDetailClient from './ProductDetailClient';

//export const runtime = 'edge';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cleanSlug = decodeURIComponent(slug).trim();

  // Try to find by slug first
  let { data: product } = await supabase
    .from('products')
    .select('name, description')
    .eq('slug', cleanSlug)
    .maybeSingle();

  // If not found by slug, try by ID if it's a UUID
  if (!product && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(cleanSlug)) {
    const { data: byId } = await supabase
      .from('products')
      .select('name, description')
      .eq('id', cleanSlug)
      .maybeSingle();
    product = byId;
  }

  return {
    title: product ? `${product.name} | Nutrique Collection` : 'Product Detail | Nutrique',
    description: product?.description || 'Exquisite luxury nuts and dry fruits.',
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const cleanSlug = decodeURIComponent(slug).trim();

  // 1. Try to find by slug
  const { data: productBySlug, error: slugError } = await supabase
    .from('products')
    .select('*')
    .eq('slug', cleanSlug)
    .maybeSingle();

  let product = productBySlug;

  // 2. If not found by slug and looks like a UUID, try by ID
  if (!product && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(cleanSlug)) {
    const { data: productById, error: idError } = await supabase
      .from('products')
      .select('*')
      .eq('id', cleanSlug)
      .maybeSingle();
    product = productById;
  }

  if (slugError) console.error('Supabase Slug Query Error:', slugError.message);

  if (!product) {
    return (
      <div className="bg-obsidian min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h1 className="font-serif text-4xl text-champagne mb-4">Discovery Failed</h1>
        <p className="text-gold-dust mb-8">This selection is no longer in our private collection.</p>
        <div className="text-xs text-gold-dust/20 mb-8 font-mono">Attempted: {cleanSlug}</div>
        <Link href="/shop" className="text-brand-gold font-bold hover:underline">Return to Gallery</Link>
      </div>
    );
  }

  // Fetch related products
  const { data: related } = await supabase
    .from('products')
    .select('*')
    .neq('id', product.id)
    .limit(3);

  return <ProductDetailClient product={product} related={related || []} />;
}
