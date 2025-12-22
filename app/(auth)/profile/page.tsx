import UpdateForm from '@/components/form/update-form'
import { getUserSession, updateUserProfile } from '@/lib/actions/auth.actions'

const ProfilePage = async () => {
  const { session } = await getUserSession()
  // console.log('session', session)

  return (
    <div className="w-full">
      <UpdateForm updateUserProfile={updateUserProfile} />
    </div>
  )
}

export default ProfilePage
