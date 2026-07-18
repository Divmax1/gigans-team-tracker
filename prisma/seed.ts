import { PrismaClient, Role, InputType, ApprovalType } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { config } from 'dotenv';
config({ path: '.env.local' });

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// ─── Super Admin Configuration ─────────────────────────────────────────────
const SUPER_ADMIN_EMAIL = 'maxwelldivine27@gmail.com'
const SUPER_ADMIN_NAME = 'Maxwell Divine'

async function main() {
  console.log('Starting database seed...');

  // 0. Remove dummy admins
  await prisma.user.deleteMany({
    where: { email: 'admin@gigansteam.com' }
  });
  console.log('✓ Dummy accounts removed');

  // 1. Upsert the Super Admin user record
  //    (The Supabase Auth user must exist first; the ID will be auto-matched
  //     when this user logs in, via the layout's upsert logic.)
  //    We seed the user record so the DB is consistent from day one.
  const superAdmin = await prisma.user.upsert({
    where: { email: SUPER_ADMIN_EMAIL },
    update: { name: SUPER_ADMIN_NAME },
    create: {
      // NOTE: The UUID here will be overwritten when the Supabase user logs in
      // because the dashboard layout does an upsert by Supabase user.id.
      // This seed just ensures the email + name are pre-registered.
      email: SUPER_ADMIN_EMAIL,
      name: SUPER_ADMIN_NAME,
    },
  });
  console.log(`✓ Super Admin: ${superAdmin.name} <${superAdmin.email}>`);

  // 2. Upsert the Organization
  const org = await prisma.organization.upsert({
    where: { id: 'seed-org-gigans' },
    update: { name: 'Gigans Team' },
    create: {
      id: 'seed-org-gigans',
      name: 'Gigans Team',
    },
  });
  console.log(`✓ Organization: ${org.name}`);

  // 3. Upsert the Workspace
  const workspace = await prisma.workspace.upsert({
    where: { id: 'seed-workspace-default' },
    update: { name: 'Default Workspace' },
    create: {
      id: 'seed-workspace-default',
      name: 'Default Workspace',
      organizationId: org.id,
    },
  });
  console.log(`✓ Workspace: ${workspace.name}`);

  // 4. Upsert Super Admin WorkspaceMember with ADMIN role
  await prisma.workspaceMember.upsert({
    where: {
      // Use a stable composite find — fallback to userId if it exists
      id: 'seed-member-superadmin',
    },
    update: { role: Role.ADMIN },
    create: {
      id: 'seed-member-superadmin',
      userId: superAdmin.id,
      workspaceId: workspace.id,
      role: Role.ADMIN,
      xp: 0,
      level: 1,
      currentStreak: 0,
      longestStreak: 0,
    },
  });
  console.log(`✓ Super Admin workspace member seeded with ADMIN role`);

  // 5. Seed Default Gigans Performance Framework
  const { seedDefaultFramework } = require('../src/lib/seed/default-framework');
  
  // Check if pillars exist to avoid duplicate seeding on re-runs
  const existingPillars = await prisma.pillar.count({ where: { workspaceId: workspace.id } });
  if (existingPillars === 0) {
    await seedDefaultFramework(workspace.id);
    console.log(`✓ Default Gigans Performance Framework seeded`);
  } else {
    console.log(`✓ Framework already exists, skipping seed`);
  }

  console.log('\n🚀 Seed complete. Super Admin: maxwelldivine27@gmail.com');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
