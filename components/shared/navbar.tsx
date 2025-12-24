import MainNav from '@/components/shared/main-nav'
import ModeToggle from '@/components/shared/mode-toggle'
import UserNav from '@/components/shared/user-nav'
import { Laugh } from 'lucide-react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <header className="w-full fixed z-10 top-0 bg-gray-100 dark:bg-gray-900 border-b border-gray-200">
      <nav className="h-16 px-4 flex items-center">
        <Link href="/">
          <Laugh />
        </Link>
        <MainNav />
        <div className="ml-auto flex items-center space-x-4">
          <ModeToggle />
          <UserNav />
        </div>
      </nav>
    </header>
  )
}

export default Navbar
