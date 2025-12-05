import { NextAuthOptions } from 'next-auth'

export const nextAuthOptions: NextAuthOptions = {
  secret: process.env.NEXT_AUTH_SECRET,
  providers: [],
}
