import { Suspense } from 'react'
import ErrorClient from './error-client'

const Error = () => {
  return (
    <Suspense fallback={<section />}>
      <ErrorClient />
    </Suspense>
  )
}

export default Error
