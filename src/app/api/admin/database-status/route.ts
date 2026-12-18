import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { supabase } from '@/lib/supabase';

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Neautorizat.' }, { status: 401 });
  }

  if (!supabase) {
    return NextResponse.json({ status: 'not_configured' as const });
  }

  try {
    const { error } = await supabase.from('guests').select('id').limit(1);
    if (error) {
      console.error('Supabase status check failed:', error.message);
      return NextResponse.json({ status: 'unavailable' as const });
    }

    return NextResponse.json({ status: 'active' as const });
  } catch (error) {
    console.error('Supabase status check failed:', error);
    return NextResponse.json({ status: 'unavailable' as const });
  }
}
