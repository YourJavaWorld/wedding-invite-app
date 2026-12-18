import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret || request.headers.get('authorization') !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  if (!supabase) {
    return NextResponse.json({ error: 'Supabase is not configured.' }, { status: 503 });
  }

  const { error } = await supabase.from('guests').select('id').limit(1);
  if (error) {
    console.error('Supabase keep-alive query failed:', error.message);
    return NextResponse.json({ error: 'Supabase keep-alive query failed.' }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
