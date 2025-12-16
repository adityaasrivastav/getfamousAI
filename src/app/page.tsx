"use client";

import { useMemo, useRef, useState } from "react";

type CategoryKey = "christmas" | "games" | "movies" | "music" | "football";

type Category = {
  key: CategoryKey;
  title: string;
  emoji: string;
  styles: { key: string; title: string; hint?: string }[];
};

const CATEGORIES: Category[] = [
  {
    key: "christmas",
    title: "Christmas",
    emoji: "🎄",
    styles: [
      { key: "cozy", title: "Cozy Winter", hint: "Warm lights, soft snow" },
      { key: "santa", title: "Santa’s Helper", hint: "Festive, playful" },
      { key: "card", title: "Christmas Card", hint: "Greeting-card style" },
    ],
  },
  {
    key: "games",
    title: "Game Character",
    emoji: "🎮",
    styles: [
      { key: "cartoon", title: "Cartoon Style", hint: "Animated & fun" },
      { key: "fantasy", title: "Fantasy Hero", hint: "Epic vibes" },
      { key: "realistic", title: "Realistic", hint: "Cinematic look" },
    ],
  },
  {
    key: "movies",
    title: "Movie Star",
    emoji: "🎬",
    styles: [
      { key: "blockbuster", title: "Blockbuster Poster", hint: "Big movie energy" },
      { key: "noir", title: "Noir", hint: "Moody & stylish" },
      { key: "romcom", title: "Rom-Com", hint: "Bright & happy" },
    ],
  },
  {
    key: "music",
    title: "Singer",
    emoji: "🎵",
    styles: [
      { key: "pop", title: "Pop Star", hint: "Stage lights" },
      { key: "rock", title: "Rock", hint: "Gritty & bold" },
      { key: "rnb", title: "R&B", hint: "Smooth & classy" },
    ],
  },
  {
    key: "football",
    title: "Football Star",
    emoji: "⚽",
    styles: [
      { key: "stadium", title: "Stadium Night", hint: "Crowd + lights" },
      { key: "poster", title: "Player Poster", hint: "Sports poster vibe" },
      { key: "retro", title: "Retro", hint: "Classic look" },
    ],
  },
];

type UiStep = "upload" | "select" | "previewLocked" | "unlocked";

function classNames(...xs: Array<string | false | undefined | null>) {
  return xs.filter(Boolean).join(" ");
}

export default function HomePage() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  const [categoryKey, setCategoryKey] = useState<CategoryKey | null>(null);
  const [styleKey, setStyleKey] = useState<string | null>(null);

  const [step, setStep] = useState<UiStep>("upload");

  const [isGenerating, setIsGenerating] = useState(false);
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);

  const [isUnlocking, setIsUnlocking] = useState(false);
  const [finalImageUrl, setFinalImageUrl] = useState<string | null>(null);

  const category = useMemo(
    () => CATEGORIES.find((c) => c.key === categoryKey) ?? null,
    [categoryKey]
  );

  function resetAll() {
    setPhotoFile(null);
    setPhotoUrl(null);
    setCategoryKey(null);
    setStyleKey(null);
    setPreviewImageUrl(null);
    setFinalImageUrl(null);
    setStep("upload");
    setIsGenerating(false);
    setIsUnlocking(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function onPickFile(file: File) {
    setPhotoFile(file);
    const url = URL.createObjectURL(file);
    setPhotoUrl(url);
    setStep("select");
  }

  async function generatePreview() {
    if (!photoFile || !categoryKey || !styleKey) return;
    setIsGenerating(true);

    // MOCK: simulate backend generation (replace later with Supabase Edge Function call)
    await new Promise((r) => setTimeout(r, 1400));

    // Use a placeholder preview image for now
    // Later: backend returns preview image URL (blurred/watermarked version)
    setPreviewImageUrl("/sample-preview.jpg");
    setStep("previewLocked");
    setIsGenerating(false);
  }

  async function unlockAndGenerateFinal() {
    if (!photoFile || !categoryKey || !styleKey) return;
    setIsUnlocking(true);

    // MOCK: simulate "Stripe checkout + final generation"
    // Later: redirect to Stripe Checkout; after success, call backend to generate final
    await new Promise((r) => setTimeout(r, 1200));

    // Use a placeholder final image for now
    setFinalImageUrl("/sample-final.jpg");
    setStep("unlocked");
    setIsUnlocking(false);
  }

  const canGenerate = !!photoFile && !!categoryKey && !!styleKey && !isGenerating;

  return (
    <main className="min-h-screen bg-white text-slate-900" onContextMenu={(e) => e.preventDefault()}>
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-[rgb(124,58,237)]/10 grid place-items-center">
              <span className="text-[rgb(124,58,237)] font-bold">✨</span>
            </div>
            <div className="leading-tight">
              <div className="font-semibold">JadooAI</div>
              <div className="text-xs text-slate-500">Upload • Choose • Preview • Unlock</div>
            </div>
          </div>

          {step !== "upload" && (
            <button
              onClick={resetAll}
              className="rounded-xl px-3 py-2 text-sm font-medium border border-slate-200 hover:bg-slate-50"
            >
              Generate New Image
            </button>
          )}
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto max-w-5xl px-4 py-8">
        <div className="grid gap-6">
          {/* Upload Card */}
          <section className="rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-xl sm:text-2xl font-semibold">
                  Make your photo look{" "}
                  <span className="text-[rgb(124,58,237)]">amazing</span>
                </h1>
                <p className="mt-1 text-slate-600">
                  Upload a photo, choose a style, get a preview, then unlock for <b>£0.99</b>.
                </p>
              </div>

              <div className="flex gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) onPickFile(f);
                  }}
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="rounded-xl bg-[rgb(124,58,237)] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-95"
                >
                  Upload Photo
                </button>
                {photoFile && (
                  <button
                    onClick={resetAll}
                    className="rounded-xl px-4 py-2.5 text-sm font-semibold border border-slate-200 hover:bg-slate-50"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>

            {photoUrl && (
              <div className="mt-5 grid gap-4 sm:grid-cols-[220px_1fr] items-start">
                <div className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50">
                  <img
                    src={photoUrl}
                    alt="Uploaded"
                    className="h-[220px] w-full object-cover"
                    draggable={false}
                  />
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                  <div className="text-sm font-semibold text-slate-800">Your selection</div>
                  <div className="mt-2 text-sm text-slate-600">
                    Category: <b>{category?.title ?? "—"}</b>
                    <br />
                    Style: <b>{styleKey ?? "—"}</b>
                  </div>
                  <div className="mt-3 text-xs text-slate-500">
                    You won’t write any prompts — we generate them behind the scenes.
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Choose Section */}
          <section className={classNames(
            "rounded-2xl border border-slate-200 p-5 shadow-sm transition-opacity",
            photoFile ? "opacity-100" : "opacity-50 pointer-events-none"
          )}>
            <h2 className="text-lg font-semibold">How do you want to see yourself?</h2>
            <p className="mt-1 text-slate-600">Pick one category and a style.</p>

            <div className="mt-4 grid gap-3 sm:grid-cols-5">
              {CATEGORIES.map((c) => {
                const selected = c.key === categoryKey;
                return (
                  <button
                    key={c.key}
                    onClick={() => {
                      setCategoryKey(c.key);
                      setStyleKey(null);
                      setStep("select");
                    }}
                    className={classNames(
                      "rounded-2xl border p-3 text-left hover:bg-slate-50 transition",
                      selected
                        ? "border-[rgb(124,58,237)] ring-2 ring-[rgb(124,58,237)]/20"
                        : "border-slate-200"
                    )}
                  >
                    <div className="text-2xl">{c.emoji}</div>
                    <div className="mt-2 text-sm font-semibold">{c.title}</div>
                    <div className="text-xs text-slate-500">Tap to choose</div>
                  </button>
                );
              })}
            </div>

            {/* Styles */}
            <div className="mt-5">
              <div className="text-sm font-semibold text-slate-800">Choose a style</div>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {(category?.styles ?? []).map((s) => {
                  const selected = s.key === styleKey;
                  return (
                    <button
                      key={s.key}
                      onClick={() => setStyleKey(s.key)}
                      className={classNames(
                        "rounded-2xl border px-4 py-3 text-left hover:bg-slate-50 transition",
                        selected
                          ? "border-[rgb(124,58,237)] ring-2 ring-[rgb(124,58,237)]/20"
                          : "border-slate-200"
                      )}
                    >
                      <div className="text-sm font-semibold">{s.title}</div>
                      {s.hint && <div className="text-xs text-slate-500 mt-1">{s.hint}</div>}
                    </button>
                  );
                })}
                {!category && (
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 sm:col-span-3">
                    Select a category to see style options.
                  </div>
                )}
              </div>
            </div>

            {/* Generate */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-xs text-slate-500">
                You’ll see a locked preview first. Then unlock for <b>£0.99</b>.
              </div>
              <button
                disabled={!canGenerate}
                onClick={generatePreview}
                className={classNames(
                  "rounded-xl px-5 py-3 text-sm font-semibold text-white",
                  canGenerate
                    ? "bg-[rgb(124,58,237)] hover:opacity-95"
                    : "bg-slate-300 cursor-not-allowed"
                )}
              >
                {isGenerating ? "Generating preview…" : "Generate Preview"}
              </button>
            </div>
          </section>

          {/* Preview / Result */}
          {(step === "previewLocked" || step === "unlocked") && (
            <section className="rounded-2xl border border-slate-200 p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold">
                    {step === "previewLocked" ? "Your preview (locked)" : "Your final image"}
                  </h2>
                  <p className="mt-1 text-slate-600">
                    {step === "previewLocked"
                      ? "Unlock to download the HD version."
                      : "Download or generate a new one."}
                  </p>
                </div>

                {step === "previewLocked" && (
                  <span className="inline-flex items-center rounded-full bg-[rgb(124,58,237)]/10 px-3 py-1 text-xs font-semibold text-[rgb(124,58,237)]">
                    £0.99 to unlock
                  </span>
                )}
              </div>

              <div className="mt-4 rounded-2xl border border-slate-200 overflow-hidden bg-slate-50">
                {/* Locked preview */}
                {step === "previewLocked" && (
                  <div className="relative">
                    <img
                      src={previewImageUrl ?? "/sample-preview.jpg"}
                      alt="Preview"
                      className="w-full max-h-[520px] object-cover select-none"
                      draggable={false}
                    />
                    {/* Blur overlay */}
                    <div className="absolute inset-0 backdrop-blur-sm bg-white/10" />
                    {/* Watermark */}
                    <div className="absolute inset-0 grid place-items-center pointer-events-none">
                      <div className="rotate-[-18deg] text-4xl sm:text-6xl font-black text-white/60 drop-shadow">
                        PREVIEW
                      </div>
                    </div>
                    {/* Tip */}
                    <div className="absolute bottom-3 left-3 rounded-xl bg-black/60 px-3 py-2 text-xs text-white">
                      Preview is locked (blur + watermark)
                    </div>
                  </div>
                )}

                {/* Final image */}
                {step === "unlocked" && (
                  <img
                    src={finalImageUrl ?? "/sample-final.jpg"}
                    alt="Final"
                    className="w-full max-h-[520px] object-cover select-none"
                    draggable={false}
                  />
                )}
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
                {step === "previewLocked" ? (
                  <>
                    <button
                      disabled={isUnlocking}
                      onClick={unlockAndGenerateFinal}
                      className={classNames(
                        "rounded-xl px-5 py-3 text-sm font-semibold text-white",
                        isUnlocking
                          ? "bg-slate-400 cursor-not-allowed"
                          : "bg-[rgb(124,58,237)] hover:opacity-95"
                      )}
                    >
                      {isUnlocking ? "Unlocking…" : "Unlock & Download (£0.99)"}
                    </button>
                  </>
                ) : (
                  <>
                    <a
                      href={finalImageUrl ?? "/sample-final.jpg"}
                      download
                      className="rounded-xl bg-[rgb(124,58,237)] px-5 py-3 text-sm font-semibold text-white hover:opacity-95 text-center"
                    >
                      Download Image
                    </a>
                    <button
                      onClick={resetAll}
                      className="rounded-xl px-5 py-3 text-sm font-semibold border border-slate-200 hover:bg-slate-50"
                    >
                      Generate New Image
                    </button>
                  </>
                )}
              </div>

              <p className="mt-3 text-xs text-slate-500">
                Note: no website can 100% prevent screenshots, but blur/watermark makes previews unattractive to copy.
              </p>
            </section>
          )}

          {/* Footer */}
          <footer className="py-6 text-center text-xs text-slate-500">
            © {new Date().getFullYear()} JadooAI — Simple AI images for everyone.
          </footer>
        </div>
      </div>
    </main>
  );
}
