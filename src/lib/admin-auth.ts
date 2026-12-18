import { cookies } from 'next/headers';

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  return cookieStore.get('wedding_admin_auth')?.value === 'true';
}
