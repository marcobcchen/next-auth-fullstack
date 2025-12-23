'use client'

import UserAvatar from '@/components/shared/user-avatar'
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
import { UpdateUserProfileType } from '@/lib/actions/auth.actions'
import { userUpdateValidation } from '@/lib/validations/auth'
import { zodResolver } from '@hookform/resolvers/zod'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { useFormStatus } from 'react-dom'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import * as z from 'zod'

interface Props {
  updateUserProfile: (values: UpdateUserProfileType) => Promise<{ success?: boolean }>
}

const UpdateForm = ({ updateUserProfile }: Props) => {
  const { data, update } = useSession()
  const { pending } = useFormStatus()

  const form = useForm<z.infer<typeof userUpdateValidation>>({
    resolver: zodResolver(userUpdateValidation),
    defaultValues: {
      name: '',
    },
  })

  async function onSubmit(values: z.infer<typeof userUpdateValidation>) {
    update({ name: values.name })
    const res = await updateUserProfile(values)
    // console.log('res', res)

    if (res.success) {
      toast.success('Update successfully!')
    }
  }

  return (
    <Form {...form}>
      <UserAvatar />
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full">
        <div className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Username</FormLabel>
                <FormControl>
                  <Input placeholder="your username" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <Button className="w-full mt-6" type="submit" disabled={pending}>
          {pending ? 'Submitting...' : 'Update'}
        </Button>
      </form>
      {data?.user.provider === 'credentials' && (
        <>
          <div className="flex items-center justify-center mt-4 mb-8">
            <div className="border-b border-gray-400 w-full"></div>
          </div>
          <p className="text-center text-sm text-gray-600 w-full">
            <Link className="text-blue-600 hover:underline" href="/change-password">
              Change Password
            </Link>
          </p>
        </>
      )}
    </Form>
  )
}

export default UpdateForm
