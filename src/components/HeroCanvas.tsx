"use client";

import { useEffect, useRef } from "react";

const ROWS_WORDS: [string, string][][] = [
  [
    ["서울", "Seoul"],
    ["부산항", "Busan Port"],
    ["인천항", "Incheon Port"],
    ["광양항", "Gwangyang Port"],
    ["평택항", "Pyeongtaek Port"],
    ["울산항", "Ulsan Port"],
  ],
  [
    ["인천공항", "Incheon Airport · ICN"],
    ["김포공항", "Gimpo Airport · GMP"],
    ["김해공항", "Gimhae Airport · PUS"],
    ["청주공항", "Cheongju Airport · CJJ"],
  ],
  [
    ["나바셰바항", "Nhava Sheva · JNPT"],
    ["문드라항", "Mundra Port"],
    ["첸나이항", "Chennai Port"],
    ["델리공항", "Delhi Airport · DEL"],
    ["뭄바이공항", "Mumbai Airport · BOM"],
    ["벵갈루루공항", "Bengaluru Airport · BLR"],
  ],
  [
    ["수입", "Import"],
    ["수출", "Export"],
    ["뷰티", "Beauty"],
    ["식품", "Food"],
    ["무역", "Trade"],
    ["소싱", "Sourcing"],
    ["라면", "Ramyeon"],
    ["스킨케어", "Skincare"],
  ],
];

interface RowState {
  y: number;
  sz: number;
  dir: number;
  sp: number;
  outline: boolean;
  words: [string, string][];
}

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv || !cv.getContext) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const st = { W: 0, H: 0, mx: 0, my: 0 };
    let rows: RowState[] = [];

    const getFonts = () => {
      const rootStyle = getComputedStyle(document.documentElement);
      const sans =
        rootStyle.getPropertyValue("--sans").trim() || "Jost, sans-serif";
      const kr =
        rootStyle.getPropertyValue("--kr").trim() ||
        '"Noto Sans KR", sans-serif';
      return { sans, kr };
    };

    const setup = () => {
      const n = 4;
      const sz = Math.max(34, Math.min(78, st.H / 9));
      const top = Math.max(40, (st.H - n * sz * 1.9) / 2);
      rows = Array.from({ length: n }, (_, i) => ({
        y: top + i * sz * 1.9 + sz,
        sz: i % 2 ? sz * 0.8 : sz,
        dir: i % 2 === 0 ? 1 : -1,
        sp: 34 + i * 8,
        outline: i % 2 === 1,
        words: ROWS_WORDS[i],
      }));
    };

    const size = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      st.W = r.width;
      st.H = r.height;
      if (!st.W) return;
      cv.width = Math.round(st.W * dpr);
      cv.height = Math.round(st.H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      setup();
    };

    const draw = (ts: number) => {
      const { sans, kr } = getFonts();
      ctx.clearRect(0, 0, st.W, st.H);
      ctx.textBaseline = "alphabetic";

      rows.forEach((r, i) => {
        ctx.font = `700 ${r.sz}px ${kr}`;
        const gapW = r.sz * 1.1;
        const ws = r.words.map((w) => ctx.measureText(w[0]).width);
        const total = ws.reduce((a, b) => a + b + gapW, 0);

        let off = ((ts / 1000) * r.sp) % total;
        if (r.dir > 0) off = total - off;
        let x = -off + st.mx * -20 * (i % 2 ? 1 : -1);
        while (x > 0) x -= total;
        const py = st.my * -10;

        while (x < st.W) {
          r.words.forEach((w, k) => {
            if (x > -ws[k] && x < st.W) {
              ctx.font = `700 ${r.sz}px ${kr}`;
              if (r.outline) {
                ctx.strokeStyle = "rgba(234,27,64,.5)";
                ctx.lineWidth = 1.2;
                ctx.strokeText(w[0], x, r.y + py);
              } else {
                ctx.fillStyle = "rgba(17,17,17,.09)";
                ctx.fillText(w[0], x, r.y + py);
              }
              ctx.font = `600 11px ${sans}`;
              ctx.fillStyle = "rgba(234,27,64,.65)";
              ctx.fillText(w[1].toUpperCase(), x + 2, r.y + py + 16);
            }
            x += ws[k] + gapW;
            if (x > -ws[k]) {
              ctx.fillStyle = "rgba(234,27,64,.55)";
              ctx.save();
              ctx.translate(x - gapW / 2, r.y + py - r.sz * 0.32);
              ctx.rotate(Math.PI / 4);
              ctx.fillRect(-3, -3, 6, 6);
              ctx.restore();
            }
          });
        }

        ctx.strokeStyle = "rgba(17,17,17,.06)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, r.y + py + r.sz * 0.55);
        ctx.lineTo(st.W, r.y + py + r.sz * 0.55);
        ctx.stroke();
      });
    };

    let raf = 0;
    let active = true;

    const loop = (ts: number) => {
      if (!active) return;
      if (!st.W) size();
      if (st.W) draw(ts);
      raf = requestAnimationFrame(loop);
    };

    size();
    raf = requestAnimationFrame(loop);

    const ro = new ResizeObserver(() => {
      size();
    });
    ro.observe(cv);

    const onPointerMove = (e: PointerEvent) => {
      st.mx = e.clientX / window.innerWidth - 0.5;
      st.my = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      active = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return <canvas id="hgCanvas" ref={canvasRef} />;
}
