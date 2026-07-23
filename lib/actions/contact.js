"use server";

import { prisma } from "@/lib/prisma";

export async function submitMessage(prevState, formData) {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (!name || !email || !message) {
    return { error: "Please fill in every field.", success: false };
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return { error: "Please enter a valid email address.", success: false };
  }

  await prisma.contactMessage.create({
    data: { name, email, message },
  });

  return { success: true, error: null };
}
