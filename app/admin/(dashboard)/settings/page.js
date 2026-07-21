import { getSettings } from "@/lib/data";
import SettingsForm from "@/components/admin/settings-form";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settings = await getSettings();

  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold">Site settings</h1>
      <p className="mt-1 text-sm text-[var(--color-muted)]">
        Your name, tagline, socials and resume link shown across the site.
      </p>

      <div className="mt-8">
        <SettingsForm key={settings?.updatedAt?.toString()} defaultValues={settings} />
      </div>
    </div>
  );
}
