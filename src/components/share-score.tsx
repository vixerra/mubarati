"use client";

import { Loader2, Share2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "~/components/ui";

const NAVY = "#172554", AMBER = "#f59e0b", BLUE = "#2563eb";

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/** Wraps right-to-left text on at most `max` lines (the browser shapes Arabic itself). */
function wrap(ctx: CanvasRenderingContext2D, text: string, width: number, max: number) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > width && line) {
      lines.push(line);
      line = w;
      if (lines.length === max) break;
    } else line = t;
  }
  if (lines.length < max && line) lines.push(line);
  if (lines.length === max && words.join(" ") !== lines.join(" ")) lines[max - 1] = lines[max - 1]!.replace(/\s*\S*$/, " …");
  return lines;
}

async function drawCard(p: { score: number; title: string; track: string; beatPct: number | null }) {
  await document.fonts.ready;
  const family = getComputedStyle(document.body).fontFamily;
  const S = 1080;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d")!;
  ctx.direction = "rtl";

  ctx.fillStyle = NAVY;
  ctx.fillRect(0, 0, S, S);
  // Big faint mim loop as a backdrop
  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 70;
  ctx.beginPath();
  ctx.arc(250, 760, 190, 0, Math.PI * 2);
  ctx.stroke();

  // Brand mark + name
  roundRect(ctx, S - 200, 80, 120, 120, 28);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = NAVY;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(S - 200 + 43, 80 + 71, 14, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(S - 200 + 54, 80 + 82);
  ctx.lineTo(S - 200 + 84, 80 + 40);
  ctx.stroke();
  ctx.fillStyle = AMBER;
  ctx.beginPath();
  ctx.arc(S - 200 + 91, 80 + 30, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "right";
  ctx.font = `700 56px ${family}`;
  ctx.fillText("مباراتي", S - 230, 158);

  // Score
  ctx.textAlign = "center";
  ctx.font = `600 40px ${family}`;
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.fillText("حصلت على", S / 2, 330);
  ctx.font = `800 230px ${family}`;
  ctx.fillStyle = "#ffffff";
  ctx.direction = "ltr";
  const num = String(p.score);
  const numW = ctx.measureText(num).width;
  ctx.font = `600 90px ${family}`;
  const outW = ctx.measureText("/20").width;
  const startX = S / 2 - (numW + outW) / 2;
  ctx.textAlign = "left";
  ctx.font = `800 230px ${family}`;
  ctx.fillText(num, startX, 560);
  ctx.font = `600 90px ${family}`;
  ctx.fillStyle = AMBER;
  ctx.fillText("/20", startX + numW + 8, 560);
  ctx.direction = "rtl";
  ctx.textAlign = "center";

  if (p.beatPct !== null) {
    const label = `أفضل من ${p.beatPct}٪ من المترشحين`;
    ctx.font = `700 44px ${family}`;
    const w = ctx.measureText(label).width + 80;
    roundRect(ctx, S / 2 - w / 2, 610, w, 84, 42);
    ctx.fillStyle = BLUE;
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.fillText(label, S / 2, 667);
  }

  // Exam title and specialty
  ctx.fillStyle = "#ffffff";
  ctx.font = `600 46px ${family}`;
  const lines = wrap(ctx, p.title, S - 220, 2);
  lines.forEach((l, i) => ctx.fillText(l, S / 2, 800 + i * 62));
  ctx.font = `400 34px ${family}`;
  ctx.fillStyle = "rgba(255,255,255,0.65)";
  ctx.fillText(p.track, S / 2, 800 + lines.length * 62 + 10);

  // Footer
  ctx.fillStyle = "rgba(255,255,255,0.1)";
  ctx.fillRect(0, S - 110, S, 110);
  ctx.fillStyle = "#ffffff";
  ctx.font = `500 36px ${family}`;
  ctx.fillText(`تدرّب أنت أيضا · ${location.host}`, S / 2, S - 45);

  return new Promise<Blob>((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("toBlob"))), "image/png"));
}

/** "Share my score": an image card with the logo, for WhatsApp stories and groups. */
export function ShareScore(p: { score: number; title: string; track: string; beatPct: number | null }) {
  const [busy, setBusy] = useState(false);
  const share = async () => {
    setBusy(true);
    try {
      const blob = await drawCard(p);
      const file = new File([blob], "mubarati-score.png", { type: "image/png" });
      const text = `حصلت على ${p.score}/20 في «${p.title}» على مباراتي 💪 تدرّب أنت أيضا: ${location.origin}`;
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text });
      } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = file.name;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        toast.success("تم تنزيل الصورة، شاركها في واتساب");
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError") toast.error("تعذرت المشاركة");
    } finally {
      setBusy(false);
    }
  };
  return (
    <Button variant="outline" onClick={() => void share()} disabled={busy}>
      {busy ? <Loader2 className="size-4 animate-spin" /> : <Share2 className="size-4" />}
      شارك نتيجتك
    </Button>
  );
}
