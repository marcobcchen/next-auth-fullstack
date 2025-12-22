'use client'

import { Button } from '@/components/ui/button'
import { signOut } from 'next-auth/react'

const SignOutButton = () => {
  const handelSignOut = () => {
    signOut({
      redirect: true,
      callbackUrl: `${window.location.origin}/signin`,
    })
  }

  return (
    <Button variant="destructive" onClick={handelSignOut}>
      Sign Out
    </Button>
  )
}

export default SignOutButton
