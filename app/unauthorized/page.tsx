'use client'

import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'

const Unauthorized = () => {
  const router = useRouter()
  return (
    <section>
      <h1 className="text-red-500 font-semibold">You Are Not Authorized!</h1>
      <Button className="w-full mt-2" onClick={() => router.push('/')}>
        Go Home
      </Button>
    </section>
  )
}

export default Unauthorized
