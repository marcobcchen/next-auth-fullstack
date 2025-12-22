import SignInForm from '@/components/form/signin-form'

interface Props {
  searchParams: Promise<{
    callbackUrl?: string
  }>
}

const SignInPage = async ({ searchParams }: Props) => {
  const params = await searchParams
  // console.log('searchParams', params)

  return (
    <div className="w-full">
      <SignInForm callbackUrl={params.callbackUrl || '/'} />
    </div>
  )
}

export default SignInPage
