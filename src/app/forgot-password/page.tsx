import { forgotPassword } from '../login/actions'
import Link from 'next/link'

export default async function ForgotPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ message: string }>
}) {
  const params = await searchParams;
  return (
    <div className="flex-1 flex flex-col w-full px-8 sm:max-w-md justify-center gap-2 mx-auto pt-20">
      <Link href="/login" className="mb-8 text-sm hover:underline">
        ← Back to Login
      </Link>
      <form className="animate-in flex-1 flex flex-col w-full justify-center gap-2 text-foreground">
        <h1 className="text-2xl font-bold mb-4">Reset Password</h1>
        <p className="text-sm text-gray-500 mb-8">
          Enter your email address and we&apos;ll send you a link to reset your password.
        </p>
        <label className="text-md" htmlFor="email">
          Email
        </label>
        <input
          className="rounded-md px-4 py-2 bg-inherit border mb-6"
          name="email"
          placeholder="you@example.com"
          required
        />
        <button
          formAction={forgotPassword}
          className="bg-black text-white hover:bg-gray-800 rounded-md px-4 py-2"
        >
          Send Reset Link
        </button>
        {params.message && (
          <p className="mt-4 p-4 bg-gray-100 text-center rounded-md">
            {params.message}
          </p>
        )}
      </form>
    </div>
  )
}
