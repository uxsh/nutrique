import { supabase } from '@/lib/supabase';
import { Metadata } from 'next';
import ProductDetailClient from './ProductDetailClient';

export const runtime = 'edge';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cleanSlug = decodeURIComponent(slug).trim();
  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(cleanSlug);
  let query = supabase.from('products').select('name, description');
  
  if (isUuid) {
    query = query.or(`slug.eq.${cleanSlug},id.eq.${cleanSlug}`);
  } else {
    query = query.eq('slug', cleanSlug);
  }
  
  const { data: product } = await query.single();

  return {
    title: product ? `${product.name} | Nutrique Collection` : 'Product Detail | Nutrique',
    description: product?.description || 'Exquisite luxury nuts and dry fruits.',
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const cleanSlug = decodeURIComponent(slug).trim();
  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(cleanSlug);

  let query = supabase.from('products').select('*');
  
  if (isUuid) {
    query = query.or(`slug.eq.${cleanSlug},id.eq.${cleanSlug}`);
  } else {
    query = query.eq('slug', cleanSlug);
  }
  
  const { data: product, error } = await query.single();

  if (error && error.code !== 'PGRST116') {
    console.error('Supabase Query Error:', error.message);
  }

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
    .neq('id', product.id)
    .limit(3);

  return <ProductDetailClient product={product} related={related || []} />;
}
