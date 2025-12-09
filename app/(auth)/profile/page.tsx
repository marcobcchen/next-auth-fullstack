import { getUserSession } from '@/lib/actions/auth.actions'

const ProfilePage = async () => {
  const { session } = await getUserSession()

  return (
    <div className="w-full">
      <h1>{`Hi, ${session?.user?.name} Welcome to the Dashboard`}</h1>
    </div>
  )
}

export default ProfilePage
