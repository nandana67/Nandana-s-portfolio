import { PrismaClient } from '@prisma/client';
import { MOCK_PROJECTS, MOCK_SKILLS, MOCK_EXPERIENCES, MOCK_EDUCATION } from './mockData';

// Global Prisma instance to prevent hot-reloading memory leaks
const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

/**
 * Safe database fetcher with automatic fallback to mock dataset
 */
export async function getProjectsDB() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: 'desc' },
    });
    if (projects && projects.length > 0) {
      return projects.map((p) => ({
        ...p,
        tags: p.tags ? p.tags.split(',').map((t) => t.trim()) : [],
      }));
    }
  } catch (error) {
    console.warn('MySQL DB not reachable or uninitialized. Using mock data fallback.');
  }
  return MOCK_PROJECTS;
}

export async function getSkillsDB() {
  try {
    const skills = await prisma.skill.findMany({
      orderBy: { order: 'asc' },
    });
    if (skills && skills.length > 0) {
      return skills;
    }
  } catch (error) {
    console.warn('MySQL DB not reachable or uninitialized. Using mock skills fallback.');
  }
  return MOCK_SKILLS;
}

export async function getExperienceDB() {
  try {
    const exps = await prisma.experience.findMany({
      where: { company: 'BEML Limited' },
      orderBy: { order: 'asc' },
    });
    if (exps && exps.length > 0) {
      return exps.map((e) => ({
        ...e,
        description: e.company === 'BEML Limited'
          ? 'Assisting in designing and engineering a full enterprise web application for BEML Limited. Responsibilities include building responsive UI components, developing Python backend services, integrating frontend modules with backend REST endpoints, and optimizing SQLite data workflows.'
          : e.description,
        technologies: e.company === 'BEML Limited'
          ? ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'SQLite', 'Python (Backend)']
          : e.technologies ? e.technologies.split(',').map((t) => t.trim()) : [],
      }));
    }
  } catch (error) {
    console.warn('MySQL DB not reachable or uninitialized. Using mock experience fallback.');
  }
  return MOCK_EXPERIENCES;
}

export async function getEducationDB() {
  try {
    const edus = await prisma.education.findMany({
      orderBy: { order: 'asc' },
    });
    if (edus && edus.length > 0) {
      return edus;
    }
  } catch (error) {
    console.warn('MySQL DB not reachable or uninitialized. Using mock education fallback.');
  }
  return MOCK_EDUCATION;
}
