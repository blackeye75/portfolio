import Image from "next/image";
import { getGalleryImages } from "@/lib/data";
import AddItemForm from "@/components/admin/add-item-form";
import { createGalleryImage, deleteGalleryImage } from "@/lib/actions/content";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const images = await getGalleryImages();

  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold">Gallery</h1>
      <p className="mt-1 text-sm text-[var(--color-muted)]">
        Images for the scattered scroll gallery on the home page. Use image URLs (e.g. /fnj.png
        for files in the public folder, or any https URL).
      </p>

      <div className="mt-8">
        <AddItemForm
          action={createGalleryImage}
          submitLabel="+ Add image"
          fields={[
            { name: "imageUrl", placeholder: "Image URL (/fnj.png or https://...)", required: true },
            { name: "alt", placeholder: "Alt text (optional)" },
          ]}
        />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {images.map((img) => (
          <div key={img.id} className="glass group relative overflow-hidden rounded-xl">
            <Image
              src={img.imageUrl}
              alt={img.alt ?? ""}
              width={200}
              height={150}
              className="h-28 w-full object-cover"
            />
            <form action={deleteGalleryImage.bind(null, img.id)} className="absolute right-1.5 top-1.5">
              <button
                type="submit"
                className="grid h-7 w-7 place-items-center rounded-full bg-black/60 text-xs text-white opacity-0 transition-opacity hover:text-[var(--color-rose)] group-hover:opacity-100"
              >
                ✕
              </button>
            </form>
          </div>
        ))}
        {images.length === 0 && <p className="text-sm text-[var(--color-muted)]">No gallery images yet.</p>}
      </div>
    </div>
  );
}
