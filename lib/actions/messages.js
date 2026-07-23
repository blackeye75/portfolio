"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function markMessageRead(id) {
  await prisma.contactMessage.update({ where: { id }, data: { read: true } });
  revalidatePath("/admin/messages");
}

export async function deleteMessage(id) {
  await prisma.contactMessage.delete({ where: { id } });
  revalidatePath("/admin/messages");
}
