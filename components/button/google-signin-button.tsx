import { Button } from '@/components/ui/button'
import { signIn } from 'next-auth/react'
import { ReactNode } from 'react'

interface Props {
  children: ReactNode
  callbackUrl: string
}

const GoogleSignInButton = ({ children, callbackUrl }: Props) => {
  const handleLoginWithGoogle = async () => {
    // console.log('callbackUrl', callbackUrl)
    await signIn('google', { callbackUrl })
  }

  return (
    <Button onClick={handleLoginWithGoogle} className="w-full">
      {children}
    </Button>
  )
}

export default GoogleSignInButton
