"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function updateSettings(prevState, formData) {
  const data = {
    name: String(formData.get("name") || "").trim(),
    role: String(formData.get("role") || "").trim(),
    tagline: String(formData.get("tagline") || "").trim(),
    heroSubtitle: String(formData.get("heroSubtitle") || "").trim(),
    location: String(formData.get("location") || "").trim() || null,
    email: String(formData.get("email") || "").trim() || null,
    linkedinUrl: String(formData.get("linkedinUrl") || "").trim() || null,
    githubUrl: String(formData.get("githubUrl") || "").trim() || null,
    instagramUrl: String(formData.get("instagramUrl") || "").trim() || null,
    resumeUrl: String(formData.get("resumeUrl") || "").trim() || null,
  };

  if (!data.name || !data.role) {
    return { error: "Name and role are required.", success: false };
  }

  await prisma.siteSettings.upsert({
    where: { id: "settings" },
    update: data,
    create: { id: "settings", ...data },
  });

  revalidatePath("/", "layout");

  return { error: null, success: true };
}
