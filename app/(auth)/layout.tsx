import { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

const AuthLayout = ({ children }: Props) => {
  return <section className="border border-gray-200 p-8 rounded-md">{children}</section>
}

export default AuthLayout
