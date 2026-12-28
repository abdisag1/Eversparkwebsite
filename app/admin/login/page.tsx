import Image from 'next/image'
import { redirect } from 'next/navigation'
import { canCreateFirstUser, currentUser } from '@/lib/auth'
import { FirstUserForm, LoginForm } from './form'

export const metadata = { title: 'Sign in' }
export default async function Login() {
  if (await currentUser()) redirect('/admin')
  const first = await canCreateFirstUser()
  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col p-300 sm:p-600">
        <Image src="/brand/logo-horizontal.png" alt="Ever Spark Technologies" width={180} height={34} className="h-auto w-[180px]" />
        <div className="my-auto w-full max-w-[360px] self-center py-600">
          <h1 className="heading-4">{first ? 'Create your admin account' : 'Sign in to the website admin'}</h1>
          {first ? <FirstUserForm /> : <LoginForm />}
          <p className="body-6 mt-300 text-soft">{first ? 'No account exists yet. This one can edit everything and add other administrators.' : 'Forgot your password? Another administrator can remove your account and add it again with a new one.'}</p>
        </div>
        <a href="/" className="body-6 link self-start">Back to the website</a>
      </div>
      <div className="relative hidden overflow-hidden bg-leaf lg:block"><Image src="/brand/loops.svg" alt="" width={900} height={900} unoptimized className="absolute top-1/2 left-1/2 w-[900px] max-w-none -translate-1/2" /></div>
    </main>
  )
}
