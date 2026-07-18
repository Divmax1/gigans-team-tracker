import { login, signup } from './actions'
import Link from 'next/link'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>
}) {
  const params = await searchParams

  return (
    <div className="min-h-screen w-full flex">
      {/* ── Left Panel — Branding ─────────────────────────── */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-3/5 relative overflow-hidden bg-[#0a0a14]">
        {/* Animated gradient orbs */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/25 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/15 rounded-full blur-[80px]" />
        </div>

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(hsl(0 0% 100%) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100%) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/40">
              <span className="text-white font-bold text-lg font-heading">G</span>
            </div>
            <span className="text-white font-heading font-bold text-xl tracking-tight">Gigans OS</span>
          </div>

          {/* Hero copy */}
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-xs font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                Performance Management OS
              </div>
              <h1 className="text-5xl xl:text-6xl font-heading font-black text-white leading-[1.1] tracking-tight">
                Build habits.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[hsl(262,83%,65%)]">Track results.</span><br />
                Win together.
              </h1>
              <p className="text-lg text-white/50 max-w-md leading-relaxed">
                The operating system for high-performance teams. Daily missions, real-time scoring, and deep analytics — all in one place.
              </p>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-4">
              {[
                { value: '94%', label: 'Habit completion' },
                { value: '3.2×', label: 'Team output' },
                { value: '30d', label: 'Avg streak' },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="text-2xl font-heading font-black text-white">{stat.value}</div>
                  <div className="text-sm text-white/40 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonial */}
          <div className="glass-dark rounded-2xl p-6 max-w-md">
            <p className="text-white/70 text-sm leading-relaxed italic">
              &ldquo;Gigans OS transformed how our team tracks daily performance. The mission system keeps everyone accountable without the overhead.&rdquo;
            </p>
            <div className="flex items-center gap-3 mt-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-bold">M</div>
              <div>
                <div className="text-white text-sm font-semibold">Maxwell Divine</div>
                <div className="text-white/40 text-xs">Founder, Gigans Team</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Right Panel — Auth Form ───────────────────────── */}
      <div className="w-full lg:w-1/2 xl:w-2/5 flex items-center justify-center p-6 sm:p-12 bg-background">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile logo */}
          <div className="flex items-center gap-3 lg:hidden">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-white font-bold font-heading">G</span>
            </div>
            <span className="font-heading font-bold text-xl tracking-tight">Gigans OS</span>
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-heading font-bold tracking-tight">Welcome back</h2>
            <p className="text-muted-foreground">Sign in to your workspace to continue.</p>
          </div>

          <form className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold">Email address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                required
                className="h-11 bg-muted/40 border-border/60 focus:border-primary focus:bg-background transition-all"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-sm font-semibold">Password</Label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-primary hover:underline font-medium"
                >
                  Forgot password?
                </Link>
              </div>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••••"
                required
                className="h-11 bg-muted/40 border-border/60 focus:border-primary focus:bg-background transition-all"
              />
            </div>

            {params.message && (
              <div className="flex items-start gap-3 p-4 rounded-xl bg-destructive/8 border border-destructive/20 text-sm text-destructive">
                <span className="mt-0.5">⚠</span>
                <span>{params.message}</span>
              </div>
            )}

            <div className="space-y-3 pt-1">
              <Button
                formAction={login}
                className="w-full h-11 font-semibold text-base shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-shadow"
              >
                Sign In
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-3 text-muted-foreground font-medium tracking-wider">Or</span>
                </div>
              </div>

              <Button
                formAction={signup}
                variant="outline"
                className="w-full h-11 font-semibold text-base hover:bg-muted/50 border-border/60"
              >
                Create Account
              </Button>
            </div>
          </form>

          <p className="text-center text-xs text-muted-foreground">
            By signing in you agree to our{' '}
            <span className="text-foreground hover:underline cursor-pointer">Terms of Service</span>
            {' '}and{' '}
            <span className="text-foreground hover:underline cursor-pointer">Privacy Policy</span>.
          </p>
        </div>
      </div>
    </div>
  )
}
