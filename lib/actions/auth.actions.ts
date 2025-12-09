import { nextAuthOptions } from '@/lib/next-auth-options'
import { getServerSession } from 'next-auth/next'

export async function getUserSession() {
  const session = await getServerSession(nextAuthOptions)
  return { session }
}
