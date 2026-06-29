"use client";

import { ChangeEvent, useEffect, useState } from "react";

const storageKey = "kali-character-model";
type RenderMode = "portrait" | "scan" | "holo";
type FitMode = "contain" | "cover";
type AnchorMode = "top" | "center" | "bottom";

export default function CharacterModelPanel({ compact = false }: { compact?: boolean }) {
  const [model, setModel] = useState<string>("");
  const [name, setName] = useState("UNASSIGNED MODEL");
  const [renderMode, setRenderMode] = useState<RenderMode>("portrait");
  const [fitMode, setFitMode] = useState<FitMode>("contain");
  const [anchorMode, setAnchorMode] = useState<AnchorMode>("center");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    const savedName = window.localStorage.getItem(`${storageKey}-name`);
    const savedRenderMode = window.localStorage.getItem(`${storageKey}-render-mode`) as RenderMode | null;
    const savedFitMode = window.localStorage.getItem(`${storageKey}-fit-mode`) as FitMode | null;
    const savedAnchorMode = window.localStorage.getItem(`${storageKey}-anchor-mode`) as AnchorMode | null;
    if (saved) setModel(saved);
    if (savedName) setName(savedName);
    if (savedRenderMode) setRenderMode(savedRenderMode);
    if (savedFitMode) setFitMode(savedFitMode);
    if (savedAnchorMode) setAnchorMode(savedAnchorMode);
    loadRemoteModel();
  }, []);

  async function loadRemoteModel() {
    try {
      const response = await fetch("/api/profile/character-model");
      if (!response.ok) return;
      const data = await response.json();
      const remote = data.model;
      if (!remote?.character_model_url) return;
      setModel(remote.character_model_url);
      setName("SUPABASE MODEL");
      setRenderMode(remote.character_model_render_mode || "portrait");
      setFitMode(remote.character_model_fit_mode || "contain");
      setAnchorMode(remote.character_model_anchor_mode || "center");
    } catch {
      // Local demo mode remains fully usable without Supabase auth.
    }
  }

  function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setNotice("PROCESSING CHARACTER IMAGE...");
    const reader = new FileReader();
    reader.onload = async () => {
      const value = String(reader.result || "");
      const storedValue = file.type === "image/gif" ? value : await downscaleImage(value);
      persistModel(storedValue, file.name);
    };
    reader.readAsDataURL(file);
  }

  function persistModel(value: string, fileName: string) {
    const modelName = fileName.replace(/\.[^.]+$/, "").slice(0, 32).toUpperCase();
    try {
      window.localStorage.setItem(storageKey, value);
      window.localStorage.setItem(`${storageKey}-name`, modelName);
      window.localStorage.setItem(`${storageKey}-render-mode`, "portrait");
      window.localStorage.setItem(`${storageKey}-fit-mode`, "contain");
      window.localStorage.setItem(`${storageKey}-anchor-mode`, "center");
      setModel(value);
      setName(modelName);
      setRenderMode("portrait");
      setFitMode("contain");
      setAnchorMode("center");
      setNotice("MODEL BOUND TO SUBJECT FILE.");
      persistRemoteModel(value, fileName);
    } catch {
      setNotice("UPLOAD TOO LARGE FOR LOCAL STORAGE. TRY A SMALLER IMAGE.");
    }
  }

  async function persistRemoteModel(value: string, fileName: string) {
    try {
      const response = await fetch(value);
      const blob = await response.blob();
      const formData = new FormData();
      formData.append("file", new File([blob], fileName, { type: blob.type || "image/webp" }));
      formData.append("renderMode", "portrait");
      formData.append("fitMode", "contain");
      formData.append("anchorMode", "center");
      const upload = await fetch("/api/profile/character-model", { method: "POST", body: formData });
      if (!upload.ok) return;
      const data = await upload.json();
      if (data.model?.character_model_url) {
        setModel(data.model.character_model_url);
        setNotice("MODEL SAVED TO SUPABASE.");
      }
    } catch {
      // Local save has already succeeded.
    }
  }

  function downscaleImage(value: string) {
    return new Promise<string>((resolve) => {
      const image = new Image();
      image.onload = () => {
        const maxSide = 1200;
        const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext("2d");
        if (!context) {
          resolve(value);
          return;
        }
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/webp", 0.9));
      };
      image.onerror = () => resolve(value);
      image.src = value;
    });
  }

  function updateRenderMode(value: RenderMode) {
    setRenderMode(value);
    window.localStorage.setItem(`${storageKey}-render-mode`, value);
    persistRemoteSettings(value, fitMode, anchorMode);
  }

  function updateFitMode(value: FitMode) {
    setFitMode(value);
    window.localStorage.setItem(`${storageKey}-fit-mode`, value);
    persistRemoteSettings(renderMode, value, anchorMode);
  }

  function updateAnchorMode(value: AnchorMode) {
    setAnchorMode(value);
    window.localStorage.setItem(`${storageKey}-anchor-mode`, value);
    persistRemoteSettings(renderMode, fitMode, value);
  }

  async function persistRemoteSettings(nextRenderMode: RenderMode, nextFitMode: FitMode, nextAnchorMode: AnchorMode) {
    try {
      await fetch("/api/profile/character-model", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ renderMode: nextRenderMode, fitMode: nextFitMode, anchorMode: nextAnchorMode })
      });
    } catch {
      // Local settings are the fallback source of truth.
    }
  }

  function clearModel() {
    setModel("");
    setName("UNASSIGNED MODEL");
    window.localStorage.removeItem(storageKey);
    window.localStorage.removeItem(`${storageKey}-name`);
    window.localStorage.removeItem(`${storageKey}-render-mode`);
    window.localStorage.removeItem(`${storageKey}-fit-mode`);
    window.localStorage.removeItem(`${storageKey}-anchor-mode`);
    fetch("/api/profile/character-model", { method: "DELETE" }).catch(() => undefined);
  }

  return (
    <div className={`model-lab relative overflow-hidden border border-[rgba(214,255,205,.42)] bg-black ${compact ? "min-h-[420px]" : "min-h-[620px]"}`}>
      <div className="model-topbar">
        <span>KALI // CHARACTER MODEL</span>
        <span>V.10.40N</span>
        <span>MODEL STATUS: {model ? "BOUND" : "EMPTY"}</span>
      </div>

      <div className="pointer-events-none absolute left-5 top-16 z-20 max-w-64 border border-[rgba(214,255,205,.32)] bg-black/50 p-3">
        <p className="font-mono text-[10px] uppercase text-[var(--flora-bright)]">Subject Render</p>
        <h3 className="mt-2 font-display text-xl text-[var(--forensic)]">{name}</h3>
        <p className="mt-3 microtext">
          avatar image converted to character model layer scan bloom edge isolation identity matrix local persistence enabled
        </p>
      </div>

      <div className="absolute right-5 top-16 z-20 w-56 space-y-3 border border-[rgba(214,255,205,.32)] bg-black/55 p-3 font-mono text-[10px] uppercase text-[var(--forensic)]">
        <div className="flex justify-between"><span>Discipline</span><span>56.4</span></div>
        <div className="h-px bg-[rgba(214,255,205,.35)]" />
        <div className="flex justify-between"><span>Focus</span><span>61.0</span></div>
        <div className="h-px bg-[rgba(214,255,205,.35)]" />
        <div className="flex justify-between"><span>Vitality</span><span>42.8</span></div>
        <div className="model-sparkline" />
      </div>

      <div className="model-stage">
        {model ? (
          <div className={`model-frame model-frame-${fitMode}`}>
            <img className={`model-image model-image-${renderMode} model-image-${fitMode} model-anchor-${anchorMode}`} src={model} alt="Uploaded character model" />
          </div>
        ) : (
          <div className="model-placeholder" aria-hidden="true">
            <div className="model-core" />
            <div className="model-petal model-petal-a" />
            <div className="model-petal model-petal-b" />
            <div className="model-petal model-petal-c" />
            <div className="model-petal model-petal-d" />
            <div className="model-stem" />
          </div>
        )}
      </div>

      <div className="absolute bottom-5 left-5 z-20 grid max-w-2xl gap-3 border border-[rgba(214,255,205,.32)] bg-black/60 p-3 sm:grid-cols-[1fr_auto]">
        <label className="kali-button cursor-pointer text-center text-xs">
          [ UPLOAD CHARACTER IMAGE ]
          <input className="hidden" type="file" accept="image/*" onChange={handleUpload} />
        </label>
        {model && <button className="kali-button text-xs" onClick={clearModel}>[ CLEAR MODEL ]</button>}
        {model && (
          <div className="flex flex-wrap gap-2 sm:col-span-2">
            {(["portrait", "scan", "holo"] as RenderMode[]).map((mode) => (
              <button key={mode} className={`model-toggle ${renderMode === mode ? "model-toggle-active" : ""}`} onClick={() => updateRenderMode(mode)}>
                {mode}
              </button>
            ))}
            {(["contain", "cover"] as FitMode[]).map((mode) => (
              <button key={mode} className={`model-toggle ${fitMode === mode ? "model-toggle-active" : ""}`} onClick={() => updateFitMode(mode)}>
                {mode}
              </button>
            ))}
            {(["top", "center", "bottom"] as AnchorMode[]).map((mode) => (
              <button key={mode} className={`model-toggle ${anchorMode === mode ? "model-toggle-active" : ""}`} onClick={() => updateAnchorMode(mode)}>
                {mode}
              </button>
            ))}
          </div>
        )}
        <p className="font-mono text-[10px] uppercase text-[var(--forensic-dim)] sm:col-span-2">
          Upload anime art, game art, portraits, or character sheets. Portrait mode preserves the original colors; scan and holo are optional KALI render passes.
        </p>
        {notice && <p className="font-mono text-[10px] uppercase text-[var(--flora-bright)] sm:col-span-2">&gt; KALI: {notice}</p>}
      </div>

      <div className="absolute bottom-5 right-5 z-20 hidden w-72 grid-cols-2 gap-2 lg:grid">
        {["MODEL LOCK", "AURA MAP", "QUEST SYNC", "STAT LINK"].map((item) => (
          <div key={item} className="border border-[rgba(214,255,205,.22)] bg-black/45 p-2 font-mono text-[9px] uppercase text-[var(--flora-bright)]">{item}</div>
        ))}
      </div>
    </div>
  );
}
