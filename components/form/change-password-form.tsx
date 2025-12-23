'use client'

import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { ChangeUserPasswordType } from '@/lib/actions/auth.actions'
import { changePasswordValidation } from '@/lib/validations/auth'
import { zodResolver } from '@hookform/resolvers/zod'
import { signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useFormStatus } from 'react-dom'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import * as z from 'zod'

interface Props {
  changeUserPassword: (values: ChangeUserPasswordType) => Promise<{ success?: boolean }>
}

const ChangePasswordForm = ({ changeUserPassword }: Props) => {
  const router = useRouter()
  const { pending } = useFormStatus()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const form = useForm<z.infer<typeof changePasswordValidation>>({
    resolver: zodResolver(changePasswordValidation),
    defaultValues: {
      oldPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  })

  async function onSubmit(values: z.infer<typeof changePasswordValidation>) {
    // update({ name: values.name })
    const res = await changeUserPassword({
      oldPassword: values.oldPassword,
      newPassword: values.newPassword,
    })
    console.log('res', res)

    if (res.success) {
      setIsLoggingOut(true)
      toast.success('Change password successfully!', {
        description: 'You are being signed out...',
      })
      setTimeout(() => {
        signOut({
          redirect: true,
          callbackUrl: `${window.location.origin}/signin`,
        })
      }, 5000)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full">
        <div className="space-y-4">
          <FormField
            control={form.control}
            name="oldPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Old Password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="your old password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="newPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>New Password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="your new password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirm your new password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="Confirm your new password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <Button className="w-full mt-6" type="submit" disabled={pending || isLoggingOut}>
          {pending ? 'Submitting...' : 'Change'}
        </Button>
        <Button
          className="w-full mt-2"
          variant="outline"
          disabled={pending || isLoggingOut}
          onClick={() => router.back()}
        >
          Cancel
        </Button>
      </form>
    </Form>
  )
}

export default ChangePasswordForm
