// export { default } from 'next-auth/middleware'

// export const config = { matcher: ['/profile'] }

import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

// 針對使用者的身份去檢查是否有權限進入
export default withAuth(
  // `withAuth` augments your `Request` with the user's token.
  function middleware(req) {
    // console.log('middleware', req.nextauth.token)
    // console.log('req.nextUrl', req.nextUrl)

    const { token } = req.nextauth
    const { pathname, origin } = req.nextUrl

    // console.log('pathname: ', pathname.startsWith('/dashboard'))

    if (pathname.startsWith('/dashboard') && token?.role !== 'admin') {
      return NextResponse.redirect(`${origin}/unauthorized`)
    }
  },
  {
    // 如果這邊的 callbacks 回傳為 true，就會執行上面 middleware function
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
)

// 針對特定頁面去做使用者去檢查
export const config = { matcher: ['/profile', '/dashboard/:path*'] }
