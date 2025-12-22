import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import GoogleProvider from 'next-auth/providers/google'
import { getUserByEmail, signInWithCredentials, signInWithOauth } from './actions/auth.actions'

export const nextAuthOptions: NextAuthOptions = {
  secret: process.env.NEXT_AUTH_SECRET,
  pages: {
    signIn: '/signin', // app/signin
    error: '/error', // app/error
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email', required: true },
        password: { label: 'Password', type: 'password', required: true },
      },
      async authorize(credentials) {
        // console.log('credentials', credentials)

        if (!credentials?.email || !credentials?.password) return null

        const user = await signInWithCredentials({
          email: credentials.email,
          password: credentials.password,
        })
        // console.log('user', user)

        return user
      },
    }),
  ],
  callbacks: {
    async signIn({ account, profile }) {
      // console.log('account', account, profile)
      if (account?.type === 'oauth' && profile) {
        return await signInWithOauth({ account, profile })
      }
      return true
    },
    async jwt({ token, trigger, session }) {
      // console.log('token: ', trigger, session)

      if (trigger === 'update') {
        token.name = session.name
      } else {
        if (token.email) {
          const user = await getUserByEmail({ email: token.email })
          token.name = user.name
          token._id = user._id
          token.role = user.role
          token.provider = user.provider
        }
      }

      return token
    },
    async session({ session, token }) {
      // console.log('session: ', session, token)

      return {
        ...session,
        user: {
          ...session.user,
          name: token.name,
          _id: token._id,
          role: token.role,
          provider: token.provider,
        },
      }
    },
  },
}
