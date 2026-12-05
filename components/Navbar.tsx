import Link from 'next/link'
import React from 'react'
import { getCurrentUser } from '@/lib/auth'        
import { logoutAction } from '@/app/actions/auth' 

const Navbar = async () => {
  const user = await getCurrentUser()

  return (
    <header className="border-b border-gray-300 bg-white">
      <div className="max-w-7xl mx-auto py-5 px-5">
        <div className="flex items-center justify-between">
          <Link className="text-4xl font-medium text-indigo-500" href="/">
            Blog site
          </Link>

          <nav className="flex gap-6 items-center text-gray-500">
            <Link className="font-semibold text-base" href="/">
              Blog
            </Link>

            {user ? (
              <>
                <Link className="font-semibold text-base" href="/posts/new">
  + Maqola qo'shish
</Link>
                <form action={logoutAction}>
                  <button className="font-semibold text-base cursor-pointer">
                    Tizimdan chiqish
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link className="font-semibold text-base" href="/login">
                  Tizimga kirish
                </Link>
                <Link
                  className="font-semibold text-base bg-indigo-500 text-white py-2 px-4 rounded-lg"
                  href="/register"
                >
                  Ro'yxatdan o'tish
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Navbar