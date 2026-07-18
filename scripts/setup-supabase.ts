import { createClient } from '@supabase/supabase-js'
import { PrismaClient, Role } from '@prisma/client'
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { config } from 'dotenv';
config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

const supabase = createClient(supabaseUrl, supabaseServiceKey)

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter })

async function setup() {
  console.log('Setting up Supabase Storage and Auth...')

  // 1. Create Storage Buckets
  const buckets = [
    { name: 'profile-photos', public: true },
    { name: 'organization-logos', public: true },
    { name: 'activity-evidence', public: false },
    { name: 'documents', public: false },
  ]

  for (const b of buckets) {
    const { data: _data, error } = await supabase.storage.createBucket(b.name, {
      public: b.public,
    })
    if (error && error.message !== 'The resource already exists') {
      console.error(`Error creating bucket ${b.name}:`, error.message)
    } else {
      console.log(`Bucket ensured: ${b.name}`)
    }
  }

  // 2. Create Test Super Admin Account
  const testEmail = 'admin@gigansteam.com'
  const testPassword = 'Password123!'
  const testName = 'Super Admin'

  const { data: _authData, error: authError } = await supabase.auth.admin.createUser({
    email: testEmail,
    password: testPassword,
    email_confirm: true,
    user_metadata: { name: testName },
  })

  if (authError && authError.message !== 'User already registered') {
    console.error('Error creating auth user:', authError.message)
  } else {
    console.log(`Auth user created or exists: ${testEmail}`)
    
    // We need the auth ID to link to our database
    const { data: users } = await supabase.auth.admin.listUsers()
    const adminAuthUser = users.users.find(u => u.email === testEmail)

    if (adminAuthUser) {
      // Create user record in our DB if it doesn't exist
      const dbUser = await prisma.user.upsert({
        where: { email: testEmail },
        update: {},
        create: {
          id: adminAuthUser.id, // match Supabase UUID
          email: testEmail,
          name: testName,
        }
      })
      console.log(`Database user synced: ${dbUser.email}`)

      // Get the default workspace created by the seed
      const workspace = await prisma.workspace.findFirst({
        where: { name: 'Default Workspace' }
      })

      if (workspace) {
        // Add as Super Admin to the workspace
        const member = await prisma.workspaceMember.findFirst({
          where: { userId: dbUser.id, workspaceId: workspace.id }
        })

        if (!member) {
          await prisma.workspaceMember.create({
            data: {
              userId: dbUser.id,
              workspaceId: workspace.id,
              role: Role.ADMIN,
              level: 100, // Just for fun as super admin
            }
          })
          console.log(`Added ${testEmail} as ADMIN to ${workspace.name}`)
        } else {
          console.log(`${testEmail} is already a member of ${workspace.name}`)
        }
      }
    }
  }

  console.log('Setup finished successfully!')
}

setup()
  .catch(console.error)
  .finally(async () => await prisma.$disconnect())
