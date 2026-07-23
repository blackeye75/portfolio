"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { put } from "@vercel/blob";

async function uploadImageIfPresent(formData) {
  const file = formData.get("image");
  if (file && typeof file === "object" && file.size > 0) {
    const blob = await put(`projects/${Date.now()}-${file.name}`, file, {
      access: "public",
      addRandomSuffix: true,
    });
    return blob.url;
  }
  return null;
}

function readProjectFields(formData) {
  return {
    title: String(formData.get("title") || "").trim(),
    subtitle: String(formData.get("subtitle") || "").trim(),
    description: String(formData.get("description") || "").trim(),
    tags: String(formData.get("tags") || "")
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean),
    liveUrl: String(formData.get("liveUrl") || "").trim() || null,
    repoUrl: String(formData.get("repoUrl") || "").trim() || null,
    accent: String(formData.get("accent") || "violet"),
    order: Number(formData.get("order") || 0),
  };
}

export async function createProject(prevState, formData) {
  const fields = readProjectFields(formData);

  if (!fields.title || !fields.subtitle || !fields.description) {
    return { error: "Title, subtitle and description are required." };
  }

  let imageUrl = String(formData.get("imageUrl") || "").trim() || null;
  try {
    const uploaded = await uploadImageIfPresent(formData);
    if (uploaded) imageUrl = uploaded;
  } catch {
    return { error: "Image upload failed. Try a smaller image or paste a URL instead." };
  }

  await prisma.project.create({ data: { ...fields, imageUrl } });

  revalidatePath("/");
  revalidatePath("/work");
  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}

export async function updateProject(id, prevState, formData) {
  const fields = readProjectFields(formData);

  if (!fields.title || !fields.subtitle || !fields.description) {
    return { error: "Title, subtitle and description are required." };
  }

  let imageUrl = String(formData.get("imageUrl") || "").trim() || null;
  try {
    const uploaded = await uploadImageIfPresent(formData);
    if (uploaded) imageUrl = uploaded;
  } catch {
    return { error: "Image upload failed. Try a smaller image or paste a URL instead." };
  }

  await prisma.project.update({ where: { id }, data: { ...fields, imageUrl } });

  revalidatePath("/");
  revalidatePath("/work");
  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}

export async function deleteProject(id) {
  await prisma.project.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/work");
  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}
