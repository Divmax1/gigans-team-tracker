import { resetPassword } from '../login/actions'

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ message: string, code: string }>
}) {
  const params = await searchParams;
  return (
    <div className="flex-1 flex flex-col w-full px-8 sm:max-w-md justify-center gap-2 mx-auto pt-20">
      <form className="animate-in flex-1 flex flex-col w-full justify-center gap-2 text-foreground">
        <h1 className="text-2xl font-bold mb-4">Set New Password</h1>
        <input type="hidden" name="code" value={params.code || ''} />
        <label className="text-md" htmlFor="password">
          New Password
        </label>
        <input
          className="rounded-md px-4 py-2 bg-inherit border mb-6"
          type="password"
          name="password"
          placeholder="••••••••"
          required
        />
        <button
          formAction={resetPassword}
          className="bg-black text-white hover:bg-gray-800 rounded-md px-4 py-2"
        >
          Update Password
        </button>
        {params.message && (
          <p className="mt-4 p-4 bg-red-100 text-red-900 text-center rounded-md">
            {params.message}
          </p>
        )}
      </form>
    </div>
  )
}
