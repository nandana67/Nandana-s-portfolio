import { PrismaClient } from '@prisma/client';
import { MOCK_PROJECTS, MOCK_SKILLS, MOCK_EXPERIENCES, MOCK_EDUCATION } from '../lib/mockData';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding portfolio database...');

  // Clean existing data
  await prisma.contactMessage.deleteMany();
  await prisma.project.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.experience.deleteMany();
  await prisma.education.deleteMany();

  // Seed Projects
  for (const p of MOCK_PROJECTS) {
    await prisma.project.create({
      data: {
        id: p.id,
        title: p.title,
        description: p.description,
        category: p.category,
        image: p.image,
        githubUrl: p.githubUrl,
        liveUrl: p.liveUrl,
        featured: p.featured || false,
        tags: p.tags.join(', '),
      },
    });
  }

  // Seed Skills
  for (let i = 0; i < MOCK_SKILLS.length; i++) {
    const s = MOCK_SKILLS[i];
    await prisma.skill.create({
      data: {
        id: s.id,
        name: s.name,
        category: s.category,
        level: s.level,
        icon: s.icon,
        order: i,
      },
    });
  }

  // Seed Experiences
  for (let i = 0; i < MOCK_EXPERIENCES.length; i++) {
    const e = MOCK_EXPERIENCES[i];
    await prisma.experience.create({
      data: {
        id: e.id,
        company: e.company,
        role: e.role,
        location: e.location,
        startDate: e.startDate,
        endDate: e.endDate,
        description: e.description,
        technologies: e.technologies.join(', '),
        order: i,
      },
    });
  }

  // Seed Education
  for (let i = 0; i < MOCK_EDUCATION.length; i++) {
    const ed = MOCK_EDUCATION[i];
    await prisma.education.create({
      data: {
        id: ed.id,
        institution: ed.institution,
        degree: ed.degree,
        field: ed.field,
        startYear: ed.startYear,
        endYear: ed.endYear,
        cgpa: ed.cgpa,
        description: ed.description,
        order: i,
      },
    });
  }

  console.log('Database seeding finished successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
