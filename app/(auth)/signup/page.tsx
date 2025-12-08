import SignUpForm from '@/components/form/signup-form'

interface Props {
  searchParams: {
    callbackUrl: string
  }
}

const SignUpPage = ({ searchParams }: Props) => {
  return (
    <div className="w-full">
      <SignUpForm callbackUrl={searchParams.callbackUrl || '/'} />
    </div>
  )
}

export default SignUpPage
