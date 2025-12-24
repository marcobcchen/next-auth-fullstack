'use client'

import { Button } from '@/components/ui/button'
import { useRouter, useSearchParams } from 'next/navigation'

const ErrorClient = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const errMsg = searchParams.get('error')

  return (
    <section>
      <h1>Errors: {errMsg}</h1>
      <Button className="w-full mt-2" variant="destructive" onClick={() => router.back()}>
        Try Again
      </Button>
    </section>
  )
}

export default ErrorClient
