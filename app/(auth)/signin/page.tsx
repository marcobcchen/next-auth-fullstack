import SignInForm from '@/components/form/signin-form'

interface Props {
  searchParams: {
    callbackUrl: string
  }
}

const SignInPage = ({ searchParams }: Props) => {
  console.log('searchParams', searchParams)
  return (
    <div className="w-full">
      <SignInForm callbackUrl={searchParams.callbackUrl || '/'} />
    </div>
  )
}

export default SignInPage
