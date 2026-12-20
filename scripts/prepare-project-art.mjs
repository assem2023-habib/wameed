import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

/** فنّ توضيحي للمشاريع التي لا تتوفر لها لقطات شاشة: 3 لوحات × 3 مقاسات WebP. */
const PROJECTS = [
  {
    id: "ai-assistant", hue: 200, title: "AI Smart Assistant", subtitle: "Flutter · OpenAI · Gemini", tag: "MOBILE · AI", device: "phone",
    chips: ["Flutter", "OpenAI API", "Gemini API"],
    steps: ["Open the app", "Ask a question", "Read the answer"],
    points: ["Smart chat UI", "OpenAI + Gemini", "Responsive design"],
  },
  {
    id: "private-commerce", hue: 225, title: "Private Commerce", subtitle: "Mobile App + Admin Dashboard", tag: "MOBILE + WEB", device: "both",
    chips: ["Mobile App", "Admin Panel", "REST API"],
    steps: ["Browse products", "Place an order", "Manage in dashboard"],
    points: ["Customer mobile app", "Admin dashboard", "Products & orders"],
  },
  {
    id: "plug-cars", hue: 30, title: "Plug Cars", subtitle: "Car Rental & Sales · Iraq", tag: "AUTOMOTIVE · ANDROID", device: "phone",
    chips: ["Rentals", "Car Sales", "Google Play"],
    steps: ["Browse cars", "Choose rent or buy", "Send request"],
    points: ["Rental listings", "Cars for sale", "Store release"],
  },
  {
    id: "slaughter", hue: 330, title: "Animal Slaughtering", subtitle: "Booking App · Saudi Arabia", tag: "BOOKING · MOBILE", device: "phone",
    chips: ["Booking", "Scheduling", "Mobile"],
    steps: ["Choose a service", "Pick date & time", "Confirm booking"],
    points: ["Simple booking", "Date & time slots", "Order tracking"],
  },
  {
    id: "fayhaa", hue: 130, title: "Al-Fayhaa Sports Club", subtitle: "Memberships · Courses · Staff", tag: "WINDOWS · DESKTOP", device: "desktop",
    chips: ["Memberships", "Courses", "Staff"],
    steps: ["Register member", "Enroll in courses", "Follow up staff"],
    points: ["Membership records", "Course registration", "Staff management"],
  },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const FONT = "Segoe UI, Tahoma, Arial, sans-serif";
const MONO = "Consolas, Menlo, monospace";

const defs = (hue) => `
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="hsl(${hue} 52% 17%)"/>
    <stop offset="1" stop-color="#070b1c"/>
  </linearGradient>
  <radialGradient id="glowA" cx="0.82" cy="0.18" r="0.62">
    <stop offset="0" stop-color="hsl(${hue} 95% 60%)" stop-opacity=".42"/>
    <stop offset="1" stop-color="hsl(${hue} 95% 60%)" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="glowB" cx="0.08" cy="0.96" r="0.55">
    <stop offset="0" stop-color="hsl(${(hue + 55) % 360} 90% 58%)" stop-opacity=".3"/>
    <stop offset="1" stop-color="hsl(${(hue + 55) % 360} 90% 58%)" stop-opacity="0"/>
  </radialGradient>
  <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
    <path d="M64 0H0V64" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="1"/>
  </pattern>
</defs>`;

const background = (hue) => `
<rect width="1920" height="1080" fill="url(#bg)"/>
<rect width="1920" height="1080" fill="url(#grid)"/>
<rect width="1920" height="1080" fill="url(#glowA)"/>
<rect width="1920" height="1080" fill="url(#glowB)"/>`;

const chrome = (p) => `
<g font-family="${MONO}" font-size="22" letter-spacing="4">
  <rect x="110" y="96" width="12" height="28" rx="6" fill="hsl(${p.hue} 95% 64%)"/>
  <text x="140" y="118" fill="#c7d4f2">WAMEED · PROJECT SHOWCASE</text>
  <rect x="1400" y="84" width="410" height="52" rx="26" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.18)"/>
  <text x="1605" y="118" text-anchor="middle" fill="hsl(${p.hue} 95% 72%)">${esc(p.tag)}</text>
</g>`;

const phone = (hue, x, y, scale = 1) => {
  const a = `hsl(${hue} 95% 62%)`;
  const cards = [0, 1, 2, 3].map((i) => `
    <rect x="${x + 42 * scale}" y="${y + (170 + i * 84) * scale}" width="${220 * scale}" height="${64 * scale}" rx="${14 * scale}" fill="rgba(255,255,255,.08)"/>
    <circle cx="${x + 78 * scale}" cy="${y + (202 + i * 84) * scale}" r="${18 * scale}" fill="${i === 1 ? a : "rgba(255,255,255,.22)"}"/>
    <rect x="${x + 110 * scale}" y="${y + (188 + i * 84) * scale}" width="${118 * scale}" height="${10 * scale}" rx="5" fill="rgba(255,255,255,.42)"/>
    <rect x="${x + 110 * scale}" y="${y + (207 + i * 84) * scale}" width="${76 * scale}" height="${8 * scale}" rx="4" fill="rgba(255,255,255,.2)"/>`).join("");
  return `
  <g>
    <rect x="${x - 10 * scale}" y="${y + 10 * scale}" width="${304 * scale}" height="${600 * scale}" rx="${46 * scale}" fill="rgba(0,0,0,.45)"/>
    <rect x="${x}" y="${y}" width="${304 * scale}" height="${600 * scale}" rx="${42 * scale}" fill="#0a1128" stroke="rgba(255,255,255,.28)" stroke-width="${3 * scale}"/>
    <rect x="${x + 122 * scale}" y="${y + 18 * scale}" width="${60 * scale}" height="${12 * scale}" rx="6" fill="#02040c"/>
    <rect x="${x + 28 * scale}" y="${y + 54 * scale}" width="${118 * scale}" height="${14 * scale}" rx="7" fill="rgba(255,255,255,.75)"/>
    <rect x="${x + 28 * scale}" y="${y + 80 * scale}" width="${70 * scale}" height="${10 * scale}" rx="5" fill="${a}"/>
    <rect x="${x + 28 * scale}" y="${y + 114 * scale}" width="${248 * scale}" height="${42 * scale}" rx="${12 * scale}" fill="${a}"/>
    <rect x="${x + 48 * scale}" y="${y + 131 * scale}" width="${140 * scale}" height="${9 * scale}" rx="4.5" fill="rgba(8,14,38,.72)"/>
    ${cards}
    <circle cx="${x + 152 * scale}" cy="${y + 566 * scale}" r="${9 * scale}" fill="${a}"/>
  </g>`;
};

const windowFrame = (hue, x, y, w, h, kind) => {
  const a = `hsl(${hue} 95% 62%)`;
  const bars = kind === "desktop"
    ? [130, 215, 170, 260, 190].map((bh, i) => `<rect x="${x + 70 + i * 96}" y="${y + h - 60 - bh}" width="56" height="${bh}" rx="10" fill="${i === 3 ? a : "rgba(255,255,255,.22)"}"/>`).join("")
    : [0, 1, 2, 3, 4].map((i) => `<rect x="${x + 70}" y="${y + 140 + i * 62}" width="${w - 140}" height="40" rx="10" fill="rgba(255,255,255,.09)"/><rect x="${x + 92}" y="${y + 155 + i * 62}" width="${120 + ((i * 47) % 150)}" height="10" rx="5" fill="rgba(255,255,255,.38)"/><rect x="${x + w - 210}" y="${y + 155 + i * 62}" width="100" height="10" rx="5" fill="${i === 0 ? a : "rgba(255,255,255,.22)"}"/>`).join("");
  return `
  <g>
    <rect x="${x - 8}" y="${y + 14}" width="${w}" height="${h}" rx="26" fill="rgba(0,0,0,.45)"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="#0c1430" stroke="rgba(255,255,255,.26)" stroke-width="3"/>
    <rect x="${x}" y="${y}" width="${w}" height="68" rx="24" fill="rgba(255,255,255,.07)"/>
    <circle cx="${x + 44}" cy="${y + 34}" r="9" fill="rgba(255,255,255,.3)"/>
    <circle cx="${x + 76}" cy="${y + 34}" r="9" fill="rgba(255,255,255,.22)"/>
    <circle cx="${x + 108}" cy="${y + 34}" r="9" fill="${a}"/>
    <rect x="${x + 40}" y="${y + 102}" width="${w * 0.24}" height="${h - 150}" rx="16" fill="rgba(255,255,255,.06)"/>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="${x + 62}" y="${y + 132 + i * 44}" width="${w * 0.16}" height="12" rx="6" fill="${i === 0 ? a : "rgba(255,255,255,.25)"}"/>`).join("")}
    ${bars}
  </g>`;
};

const visual = (p) => {
  if (p.device === "phone") return phone(p.hue, 1330, 250, 1);
  if (p.device === "desktop") return windowFrame(p.hue, 1010, 270, 760, 520, "desktop");
  return `${windowFrame(p.hue, 1000, 230, 600, 430, "browser")}${phone(p.hue, 1440, 380, 0.78)}`;
};

const coverSvg = (p) => {
  const size = p.title.length > 19 ? 64 : p.title.length > 15 ? 82 : 100;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
  ${defs(p.hue)}${background(p.hue)}${chrome(p)}
  <g font-family="${FONT}">
    <text x="110" y="330" font-family="${MONO}" font-size="26" letter-spacing="6" fill="hsl(${p.hue} 95% 72%)">ILLUSTRATIVE COVER</text>
    <text x="110" y="${430}" font-size="${size}" font-weight="800" fill="#ffffff">${esc(p.title)}</text>
    <text x="110" y="512" font-size="38" fill="#b9c6e6">${esc(p.subtitle)}</text>
    <rect x="110" y="560" width="150" height="8" rx="4" fill="hsl(${p.hue} 95% 64%)"/>
    ${p.chips.map((c, i) => `<g><rect x="${110 + i * 270}" y="640" width="${240}" height="60" rx="30" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.18)"/><text x="${230 + i * 270}" y="678" text-anchor="middle" font-family="${MONO}" font-size="24" fill="${i === 0 ? "hsl(" + p.hue + " 95% 74%)" : "#dbe5fa"}">${esc(c)}</text></g>`).join("")}
  </g>
  ${visual(p)}
</svg>`;
};

const cardsSvg = (p, mode) => {
  const items = mode === "flow" ? p.steps : p.points;
  const heading = mode === "flow" ? "USER FLOW" : "KEY FEATURES";
  const sub = mode === "flow" ? "A clear path from first open to the goal." : "What the product focuses on.";
  const card = (label, i) => {
    const x = 110 + i * 580;
    return `
    <rect x="${x}" y="440" width="520" height="330" rx="30" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.16)"/>
    <text x="${x + 44}" y="508" font-family="${MONO}" font-size="34" fill="hsl(${p.hue} 95% 72%)">${mode === "flow" ? "0" + (i + 1) : "◆"}</text>
    <circle cx="${x + 84}" cy="585" r="46" fill="hsl(${p.hue} 95% 62%)"/>
    <rect x="${x + 190}" y="561" width="260" height="18" rx="9" fill="rgba(255,255,255,.45)"/>
    <rect x="${x + 190}" y="593" width="170" height="14" rx="7" fill="rgba(255,255,255,.22)"/>
    <text x="${x + 44}" y="700" font-family="${FONT}" font-size="34" font-weight="700" fill="#ffffff">${esc(label)}</text>
    ${i < 2 && mode === "flow" ? `<path d="M${x + 532} 600h44" stroke="hsl(${p.hue} 95% 68%)" stroke-width="6" stroke-linecap="round"/><path d="M${x + 566} 586l18 14-18 14" fill="none" stroke="hsl(${p.hue} 95% 68%)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` : ""}`;
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
  ${defs(p.hue)}${background(p.hue)}${chrome(p)}
  <g font-family="${FONT}">
    <text x="110" y="290" font-family="${MONO}" font-size="26" letter-spacing="6" fill="hsl(${p.hue} 95% 72%)">${esc(p.title.toUpperCase())}</text>
    <text x="110" y="352" font-size="72" font-weight="800" fill="#ffffff">${heading}</text>
    <text x="110" y="404" font-size="30" fill="#b9c6e6">${sub}</text>
    ${items.map(card).join("")}
  </g>
</svg>`;
};

const outRoot = path.join(process.cwd(), "public", "projects");
for (const p of PROJECTS) {
  const dir = path.join(outRoot, p.id);
  await mkdir(dir, { recursive: true });
  const variants = { cover: coverSvg(p), flow: cardsSvg(p, "flow"), features: cardsSvg(p, "features") };
  for (const [name, svg] of Object.entries(variants)) {
    const png = await sharp(Buffer.from(svg)).png().toBuffer();
    for (const size of [480, 960, 1440]) {
      await sharp(png).resize(size).webp({ quality: 84 }).toFile(path.join(dir, `${name}-${size}.webp`));
    }
  }
  console.log(`${p.id}: cover + flow + features`);
}
