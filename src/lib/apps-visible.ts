import { APPS, DOCK_APPS, type AppId } from "@/lib/apps";
import { gallery } from "@/lib/content";

/**
 * Apps are hidden when they have nothing real to show.
 *
 * A Gallery full of grey "photo pending" tiles doesn't read as "coming soon",
 * it reads as a broken site — worse than the app not existing. The check is
 * data-driven, so the moment a real image path lands in `gallery`, the app
 * reappears on the desktop, the taskbar and the Start menu with no code change.
 */
const EMPTY_APPS: AppId[] = [];

if (!gallery.some((g) => g.src)) EMPTY_APPS.push("gallery");

export const isAppHidden = (id: AppId) => EMPTY_APPS.includes(id);

export const VISIBLE_APPS = APPS.filter((a) => !isAppHidden(a.id));
export const VISIBLE_DOCK_APPS = DOCK_APPS.filter((id) => !isAppHidden(id));
