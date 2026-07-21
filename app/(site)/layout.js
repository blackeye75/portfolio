import NavBar from "@/components/nav-bar";
import Footer from "@/components/footer";
import ScrollProgress from "@/components/scroll-progress";
import CursorFollower from "@/components/cursor-follower";
import SmoothScroll from "@/components/smooth-scroll";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }) {
  const settings = await getSettings();

  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <CursorFollower />
      <NavBar settings={settings} />
      <main className="min-h-screen">{children}</main>
      <Footer settings={settings} />
    </>
  );
}
