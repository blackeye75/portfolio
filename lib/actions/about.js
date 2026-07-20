"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function updateAbout(prevState, formData) {
  const heading = String(formData.get("heading") || "").trim();
  const intro = String(formData.get("intro") || "").trim();
  const titles = formData.getAll("sectionTitle").map((t) => String(t).trim());
  const bodies = formData.getAll("sectionBody").map((b) => String(b).trim());

  const sections = titles
    .map((title, i) => ({ title, body: bodies[i] || "" }))
    .filter((s) => s.title && s.body);

  if (!heading || !intro) {
    return { error: "Heading and intro are required.", success: false };
  }

  await prisma.aboutContent.upsert({
    where: { id: "about" },
    update: { heading, intro, sections },
    create: { id: "about", heading, intro, sections },
  });

  revalidatePath("/about");

  return { error: null, success: true };
}

export async function createSkillCategory(prevState, formData) {
  const name = String(formData.get("name") || "").trim();
  if (!name) return { error: "Category name is required." };

  const count = await prisma.skillCategory.count();
  await prisma.skillCategory.create({ data: { name, order: count } });

  revalidatePath("/about");
  revalidatePath("/admin/about");
  return { error: null };
}

export async function deleteSkillCategory(id) {
  await prisma.skillCategory.delete({ where: { id } });
  revalidatePath("/about");
  revalidatePath("/admin/about");
}

export async function createSkill(categoryId, prevState, formData) {
  const name = String(formData.get("name") || "").trim();
  const subtitle = String(formData.get("subtitle") || "").trim() || null;
  const iconUrl = String(formData.get("iconUrl") || "").trim() || null;

  if (!name) return { error: "Skill name is required." };

  const count = await prisma.skill.count({ where: { categoryId } });
  await prisma.skill.create({ data: { name, subtitle, iconUrl, order: count, categoryId } });

  revalidatePath("/about");
  revalidatePath("/admin/about");
  return { error: null };
}

export async function deleteSkill(id) {
  await prisma.skill.delete({ where: { id } });
  revalidatePath("/about");
  revalidatePath("/admin/about");
}
