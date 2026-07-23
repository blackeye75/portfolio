"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

function revalidateSite() {
  revalidatePath("/");
  revalidatePath("/about");
}

export async function createStat(prevState, formData) {
  const label = String(formData.get("label") || "").trim();
  const value = String(formData.get("value") || "").trim();
  if (!label || !value) return { error: "Label and value are required." };

  const count = await prisma.stat.count();
  await prisma.stat.create({ data: { label, value, order: count } });

  revalidateSite();
  revalidatePath("/admin/stats");
  return { error: null };
}

export async function deleteStat(id) {
  await prisma.stat.delete({ where: { id } });
  revalidateSite();
  revalidatePath("/admin/stats");
}

export async function createTestimonial(prevState, formData) {
  const name = String(formData.get("name") || "").trim();
  const role = String(formData.get("role") || "").trim();
  const quote = String(formData.get("quote") || "").trim();
  const avatarUrl = String(formData.get("avatarUrl") || "").trim() || null;
  if (!name || !role || !quote) return { error: "Name, role and quote are required." };

  const count = await prisma.testimonial.count();
  await prisma.testimonial.create({ data: { name, role, quote, avatarUrl, order: count } });

  revalidateSite();
  revalidatePath("/admin/testimonials");
  return { error: null };
}

export async function deleteTestimonial(id) {
  await prisma.testimonial.delete({ where: { id } });
  revalidateSite();
  revalidatePath("/admin/testimonials");
}

export async function createExperience(prevState, formData) {
  const role = String(formData.get("role") || "").trim();
  const company = String(formData.get("company") || "").trim();
  const period = String(formData.get("period") || "").trim();
  const description = String(formData.get("description") || "").trim();
  if (!role || !company || !period || !description) {
    return { error: "All fields are required." };
  }

  const count = await prisma.experience.count();
  await prisma.experience.create({ data: { role, company, period, description, order: count } });

  revalidateSite();
  revalidatePath("/admin/experience");
  return { error: null };
}

export async function deleteExperience(id) {
  await prisma.experience.delete({ where: { id } });
  revalidateSite();
  revalidatePath("/admin/experience");
}

export async function createGalleryImage(prevState, formData) {
  const imageUrl = String(formData.get("imageUrl") || "").trim();
  const alt = String(formData.get("alt") || "").trim() || null;
  if (!imageUrl) return { error: "Image URL is required." };

  const count = await prisma.galleryImage.count();
  await prisma.galleryImage.create({ data: { imageUrl, alt, order: count } });

  revalidateSite();
  revalidatePath("/admin/gallery");
  return { error: null };
}

export async function deleteGalleryImage(id) {
  await prisma.galleryImage.delete({ where: { id } });
  revalidateSite();
  revalidatePath("/admin/gallery");
}
