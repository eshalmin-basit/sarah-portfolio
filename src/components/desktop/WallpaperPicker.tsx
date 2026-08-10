"use client";

import { Check, ImagePlus, Upload, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useT } from "@/lib/i18n/LocaleProvider";
import { useOS } from "@/lib/store/useOS";
import { CUSTOM_WALLPAPER_SRC, WALLPAPERS } from "@/lib/wallpapers";

/** Anything larger than this is almost certainly a mistake for a background. */
const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;

export function WallpaperPicker() {
  const { wallpaper, setWallpaper, customWallpaper, setCustomWallpaper } = useOS();
  const t = useT();
  const [photoReady, setPhotoReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  /* The bundled photo is optional — probe for it so the swatch can stay
     disabled (and self-explanatory) until the file is actually dropped in. */
  useEffect(() => {
    let cancelled = false;
    fetch(CUSTOM_WALLPAPER_SRC, { method: "HEAD" })
      .then((r) => !cancelled && setPhotoReady(r.ok))
      .catch(() => !cancelled && setPhotoReady(false));
    return () => {
      cancelled = true;
    };
  }, []);

  function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = ""; // let the same file be re-picked later
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError(t({ en: "That file isn't an image.", ar: "هذا الملف ليس صورة." }));
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setError(t({ en: "Image must be under 15 MB.", ar: "يجب أن تكون الصورة أقل من ١٥ ميجابايت." }));
      return;
    }

    setError(null);
    setCustomWallpaper(file);
  }

  return (
    <div>
      <div className="mb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[var(--os-text-faint)]">
        {t({ en: "Personalize", ar: "التخصيص" })}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {WALLPAPERS.map((w) => {
          const disabled = w.custom && !photoReady;
          const active = wallpaper === w.id;

          return (
            <button
              key={w.id}
              type="button"
              disabled={disabled}
              onClick={() => setWallpaper(w.id)}
              title={
                disabled
                  ? t({
                      en: `Add ${CUSTOM_WALLPAPER_SRC} to enable`,
                      ar: `أضف ${CUSTOM_WALLPAPER_SRC} للتفعيل`,
                    })
                  : t(w.name)
              }
              aria-label={t(w.name)}
              aria-pressed={active}
              className={`relative h-[38px] w-[56px] shrink-0 overflow-hidden rounded-md border transition-all ${
                active
                  ? "border-[var(--os-accent)] ring-2 ring-[var(--os-accent-soft)]"
                  : "border-[var(--glass-border-strong)] hover:border-[var(--os-text-faint)]"
              } ${disabled ? "cursor-not-allowed opacity-40" : ""}`}
              style={{
                backgroundImage:
                  w.custom && photoReady ? `url(${CUSTOM_WALLPAPER_SRC})` : w.swatch,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {disabled && (
                <ImagePlus size={13} className="absolute inset-0 m-auto text-[var(--os-text)]" />
              )}
              {active && (
                <span className="absolute inset-0 grid place-items-center bg-black/35">
                  <Check size={13} className="text-white" strokeWidth={3.5} />
                </span>
              )}
            </button>
          );
        })}

        {/* ── Visitor upload ── */}
        <div className="relative shrink-0">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            aria-label={t({ en: "Upload a background", ar: "رفع خلفية" })}
            title={t({
              en: "Use your own image (this session only)",
              ar: "استخدم صورتك (لهذه الجلسة فقط)",
            })}
            className={`relative grid h-[38px] w-[56px] place-items-center overflow-hidden rounded-md border border-dashed transition-all ${
              wallpaper === "upload"
                ? "border-[var(--os-accent)] ring-2 ring-[var(--os-accent-soft)]"
                : "border-[var(--glass-border-strong)] hover:border-[var(--os-text-faint)]"
            }`}
            style={
              customWallpaper
                ? {
                    backgroundImage: `url("${customWallpaper}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }
                : undefined
            }
          >
            {wallpaper === "upload" ? (
              <span className="absolute inset-0 grid place-items-center bg-black/35">
                <Check size={13} className="text-white" strokeWidth={3.5} />
              </span>
            ) : (
              <Upload size={14} className="text-[var(--os-text-dim)]" />
            )}
          </button>

          {customWallpaper && (
            <button
              type="button"
              onClick={() => setCustomWallpaper(null)}
              aria-label={t({ en: "Remove uploaded background", ar: "إزالة الخلفية المرفوعة" })}
              className="glass-strong absolute -end-1.5 -top-1.5 grid h-4 w-4 place-items-center rounded-full transition-transform hover:scale-110"
            >
              <X size={9} strokeWidth={3} />
            </button>
          )}

          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={onPick}
            className="hidden"
          />
        </div>
      </div>

      {error ? (
        <p className="mt-1.5 text-[10.5px] leading-snug text-red-400">{error}</p>
      ) : (
        wallpaper === "upload" && (
          <p className="mt-1.5 text-[10.5px] leading-snug text-[var(--os-text-faint)]">
            {t({
              en: "Your image stays on this device and resets when you leave.",
              ar: "تبقى صورتك على جهازك وتُستعاد الخلفية الافتراضية عند مغادرتك.",
            })}
          </p>
        )
      )}
    </div>
  );
}
