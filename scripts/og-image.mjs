// Renders public/og-image.png (1200x630) once. Run: node scripts/og-image.mjs
import fs from "node:fs";
import { ImageResponse } from "next/og.js";
import React from "react";

const h = React.createElement;
const img = new ImageResponse(
  h("div", { style: { width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f5f4ef", padding: 72, fontFamily: "sans-serif", color: "#14171b" } },
    h("div", { style: { display: "flex", alignItems: "center", gap: 20, fontSize: 40, fontWeight: 700 } },
      h("div", { style: { width: 64, height: 64, borderRadius: 14, background: "#14171b", display: "flex", alignItems: "center", justifyContent: "center" } },
        h("div", { style: { width: 34, height: 24, borderRadius: 4, border: "5px solid #f5f4ef" } })),
      "InspectMyPC"),
    h("div", { style: { display: "flex", flexDirection: "column" } },
      h("div", { style: { fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 } }, "Check your PC online."),
      h("div", { style: { fontSize: 36, color: "#5b626c", marginTop: 20 } }, "Specs, GPU, RAM, benchmark, webcam, mic, keyboard and display tests. Free, in your browser.")),
    h("div", { style: { display: "flex", gap: 14 } },
      ...["GPU", "RAM", "CPU", "Display", "Webcam", "Mic", "Speed"].map((t) =>
        h("div", { key: t, style: { fontSize: 26, padding: "10px 22px", borderRadius: 999, background: "#e6edff", color: "#1d5bff" } }, t)))),
  { width: 1200, height: 630 },
);
fs.writeFileSync(new URL("../public/og-image.png", import.meta.url), Buffer.from(await img.arrayBuffer()));
console.log("wrote public/og-image.png");
