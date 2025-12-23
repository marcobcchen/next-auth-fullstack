import User from '@/lib/models/user.model'
import connectDB from '@/lib/mongodb'
import { nextAuthOptions } from '@/lib/next-auth-options'
import bcrypt from 'bcrypt'
import { Account, Profile } from 'next-auth'
import { getServerSession } from 'next-auth/next'
import { redirect } from 'next/navigation'

interface ProfileType extends Profile {
  picture?: string
}
interface SignInWithOauthType {
  account: Account
  profile: ProfileType
}

export interface UpdateUserProfileType {
  name: string
}

export interface SignUpWithCredentialsType {
  name: string
  email: string
  password: string
}

interface SignInWithCredentialsType {
  email: string
  password: string
}

export interface ChangeUserPasswordType {
  oldPassword: string
  newPassword: string
}

export async function getUserSession() {
  const session = await getServerSession(nextAuthOptions)
  return { session }
}

export async function signInWithOauth({ account, profile }: SignInWithOauthType) {
  // console.log('account, profile', account, profile)

  connectDB()

  const user = await User.findOne({ email: profile.email })

  if (user) return true

  const newUser = new User({
    name: profile.name,
    email: profile.email,
    image: profile.picture,
    provider: account.provider,
  })

  // console.log('newUser', newUser)
  await newUser.save()

  return true
}

export async function getUserByEmail({ email }: { email: string }) {
  connectDB()

  // 連線 DB 後取得 User 資訊但不包含密碼
  const user = await User.findOne({ email }).select('-password')

  if (!user) {
    throw new Error('User dose not exist!')
  }

  // console.log('getUserByEmail user: ', user)

  return { ...user._doc, _id: user._id.toString() }
}

export async function updateUserProfile({ name }: UpdateUserProfileType) {
  'use server'

  // 要先登入才能修改名稱，所以先檢查是否登入
  const session = await getServerSession(nextAuthOptions)
  // console.log('session', session)

  connectDB()

  try {
    if (!session) {
      throw new Error('Unauthorized!')
    }

    const user = await User.findByIdAndUpdate(session?.user?._id, { name }, { new: true }).select(
      '-password'
    )

    if (!user) {
      throw new Error('User dose not exist!')
    }

    return { success: true }
  } catch (error) {
    redirect(`/error?error=${(error as Error).message}`)
  }
}

export async function signUpWithCredentials({ name, email, password }: SignUpWithCredentialsType) {
  'use server'

  connectDB()

  try {
    const user = await User.findOne({ email })

    if (user) {
      throw new Error('User already exist!')
    }

    const salt = await bcrypt.genSalt(10)
    const hashPassword = await bcrypt.hash(password, salt)

    const newUser = new User({
      name,
      email,
      password: hashPassword,
    })

    // console.log('newUser', newUser)
    await newUser.save()

    return { success: true }
  } catch (error) {
    redirect(`/error?error=${(error as Error).message}`)
  }
}

export async function signInWithCredentials({ email, password }: SignInWithCredentialsType) {
  connectDB()

  const user = await User.findOne({ email })

  if (!user) {
    throw new Error('Invalid email or password')
  }

  const passwordIsValid = await bcrypt.compare(password, user.password)

  if (!passwordIsValid) {
    throw new Error('Invalid email or password')
  }

  return { ...user._doc, _id: user._id.toString() }
}

export async function changeUserPassword({ oldPassword, newPassword }: ChangeUserPasswordType) {
  'use server'

  const session = await getServerSession(nextAuthOptions)

  connectDB()

  try {
    if (!session) {
      throw new Error('Unauthorized!')
    }

    // 後端檢查如果 provider !== 'credentials' 就不可以更改密碼
    if (session.user.provider !== 'credentials') {
      throw new Error(
        `Signed in via ${session.user.provider}. Changes not allowed with this method.`
      )
    }

    const user = await User.findById(session.user._id)

    if (!user) {
      throw new Error('User dose not exist!')
    }

    const passwordIsValid = await bcrypt.compare(oldPassword, user.password)

    if (!passwordIsValid) {
      throw new Error('Incorrect old password.')
    }

    const salt = await bcrypt.genSalt(10)
    const hashPassword = await bcrypt.hash(newPassword, salt)

    await User.findByIdAndUpdate(user._id, {
      password: hashPassword,
    })

    return { success: true }
  } catch (error) {
    redirect(`/error?error=${(error as Error).message}`)
  }
}
