import { NextResponse } from 'next/server';
import { dbAdmin } from '@/lib/firebase-admin';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q')?.toLowerCase() || '';
    const category = searchParams.get('category');
    const minPrice = parseFloat(searchParams.get('minPrice') || '0');
    const maxPrice = parseFloat(searchParams.get('maxPrice') || 'Infinity');
    const limit = parseInt(searchParams.get('limit') || '0', 10);

    let productsQuery: any = dbAdmin.collection('products');

    // Apply category filter if present
    if (category && category !== 'all') {
      productsQuery = productsQuery.where('category', '==', category);
    }

    const snapshot = await productsQuery.get();
    let results = snapshot.docs.map((doc: any) => ({
      id: doc.id,
      ...doc.data()
    }));

    // Perform text search and price filtering
    if (q) {
      results = results.filter((p: any) => 
        p.name?.toLowerCase().includes(q) || 
        p.description?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q)
      );
    }

    if (minPrice > 0 || maxPrice < Infinity) {
      results = results.filter((p: any) => 
        p.price >= minPrice && p.price <= maxPrice
      );
    }

    // What: Apply explicit limit based on the query parameter *after* active in-memory filters
    // Why: Prevents sending unnecessarily large payloads (e.g. 50 items) when only 5 suggestions are needed
    // Impact: Substantially reduces network payload size and client-side processing for auto-suggestions
    if (limit > 0) {
      results = results.slice(0, limit);
    }

    return NextResponse.json(results);
  } catch (error: unknown) {
    console.error('Search API Error:', error);
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
}
