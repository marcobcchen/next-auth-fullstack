import SignUpForm from '@/components/form/signup-form'
import { signUpWithCredentials } from '@/lib/actions/auth.actions'

interface Props {
  searchParams: {
    callbackUrl: string
  }
}

const SignUpPage = ({ searchParams }: Props) => {
  return (
    <div className="w-full">
      <SignUpForm signUpWithCredentials={signUpWithCredentials} />
    </div>
  )
}

export default SignUpPage
