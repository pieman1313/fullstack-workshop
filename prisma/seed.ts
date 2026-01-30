import 'dotenv/config';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Seeding database...');

  await prisma.slide.deleteMany();
  await prisma.presentation.deleteMany();

  const presentation1 = await prisma.presentation.create({
    data: {
      name: 'Introduction to Full-Stack Development',
      slides: {
        create: [
          {
            title: 'Welcome to Full-Stack Development',
            content: '# Welcome!\n\nThis presentation covers the fundamentals of full-stack development using modern technologies.\n\n- Frontend: Next.js & React\n- Backend: Node.js & APIs\n- Database: PostgreSQL & Prisma',
          },
          {
            title: 'The Technology Stack',
            content: '## Our Stack\n\n**Frontend:**\n- Next.js 15 with App Router\n- React Server Components\n- Tailwind CSS\n\n**Backend:**\n- Next.js API Routes\n- Prisma ORM\n\n**Database:**\n- PostgreSQL',
          },
          {
            title: 'Getting Started',
            content: '## Next Steps\n\n1. Set up your development environment\n2. Clone the repository\n3. Install dependencies with `npm install`\n4. Run `npm run db:setup` to initialize the database\n5. Start developing with `npm run dev`\n\nHappy coding! 🚀',
          },
        ],
      },
    },
  });

  const presentation2 = await prisma.presentation.create({
    data: {
      name: 'Database Design with Prisma',
      slides: {
        create: [
          {
            title: 'Introduction to Prisma',
            content: '# What is Prisma?\n\nPrisma is a next-generation ORM that makes database access easy and type-safe.\n\n- Auto-generated types\n- Intuitive API\n- Migration system\n- Great developer experience',
          },
          {
            title: 'Schema Definition',
            content: '## Prisma Schema\n\nDefine your database models in `schema.prisma`:\n\n```prisma\nmodel User {\n  id    Int    @id @default(autoincrement())\n  email String @unique\n  posts Post[]\n}\n```\n\nPrisma generates type-safe client code automatically!',
          },
        ],
      },
    },
  });

  console.log(`✅ Created 2 presentations with slides`);
  console.log(`   - ${presentation1.name}`);
  console.log(`   - ${presentation2.name}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
