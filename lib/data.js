import { cache } from "react";
import { prisma } from "@/lib/prisma";

export const getSettings = cache(async () => {
  return prisma.siteSettings.findUnique({ where: { id: "settings" } });
});

export const getAbout = cache(async () => {
  return prisma.aboutContent.findUnique({ where: { id: "about" } });
});

export const getSkillCategories = cache(async () => {
  return prisma.skillCategory.findMany({
    orderBy: { order: "asc" },
    include: { skills: { orderBy: { order: "asc" } } },
  });
});

export const getProjects = cache(async () => {
  return prisma.project.findMany({ orderBy: { order: "asc" } });
});

export const getMessages = cache(async () => {
  return prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
});
