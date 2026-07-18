import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'
config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function testAuth() {
  console.log('Testing Authentication...')

  // 1. Test Super Admin login
  const { data: _signInData, error: signInError } = await supabase.auth.signInWithPassword({
    email: 'admin@gigansteam.com',
    password: 'Password123!'
  })

  if (signInError) {
    console.error('Super Admin login failed:', signInError.message)
    process.exit(1)
  }
  console.log('Super Admin login successful! Session token received.')

  // 2. Test User Signup (New User)
  const testEmail = `testuser_${Date.now()}@example.com`
  const { data: _signUpData, error: signUpError } = await supabase.auth.signUp({
    email: testEmail,
    password: 'Password123!'
  })

  if (signUpError) {
    console.error('New User signup failed:', signUpError.message)
    process.exit(1)
  }
  console.log(`New User signup successful: ${testEmail}`)

  console.log('Auth end-to-end verification completed successfully.')
}

testAuth()
