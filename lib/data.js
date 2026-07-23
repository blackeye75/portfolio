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

export const getStats = cache(async () => {
  return prisma.stat.findMany({ orderBy: { order: "asc" } });
});

export const getTestimonials = cache(async () => {
  return prisma.testimonial.findMany({ orderBy: { order: "asc" } });
});

export const getExperiences = cache(async () => {
  return prisma.experience.findMany({ orderBy: { order: "asc" } });
});

export const getGalleryImages = cache(async () => {
  return prisma.galleryImage.findMany({ orderBy: { order: "asc" } });
});
