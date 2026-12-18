import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { deleteGuest, readGuests } from '@/lib/server-store';

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Neautorizat.' }, { status: 401 });
  }

  const guests = await readGuests();
  return NextResponse.json(guests);
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Neautorizat.' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const id = typeof body.id === 'string' ? body.id.trim() : '';
    if (!id) {
      return NextResponse.json({ error: 'ID-ul invitației este obligatoriu.' }, { status: 400 });
    }

    await deleteGuest(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Invitația nu a putut fi ștearsă.' },
      { status: 500 },
    );
  }
}
