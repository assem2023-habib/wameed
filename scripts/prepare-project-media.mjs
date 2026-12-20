/**
 * يبني صور المشاريع المنشورة في public/projects من مجلد المصادر P.
 * - يحوّل لقطات 16:9 إلى WebP بثلاثة مقاسات: 480 و960 و1440.
 * - يرمّش (pixelate) أسماء وأرقام العملاء في اللقطات الحساسة قبل التحويل.
 * - يستعمل PNG من الدليل fatoorah_pay وSVG كما هو، ويبني غلاف كبش من أيقونة المتجر.
 * التشغيل: node scripts/prepare-project-media.mjs
 * المصدر الافتراضي: C:/Users/RYZEN/Desktop/P (أو متغير PROJECT_MEDIA_SRC).
 */
import sharp from "sharp";
import { copyFile, mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SRC = process.env.PROJECT_MEDIA_SRC || "C:/Users/RYZEN/Desktop/P";
const OUT = path.join(root, "public/projects");
const SIZES = [480, 960, 1440];

const fat = "fatoorah-images/fatoorah-images/web";
const pos = "fatoorah-pos-images/fatoorah-pos-images/web";
const shahA = "shahrazad-images/shahrazad-images/web";
const shahC = "shahrazad-customer-images/shahrazad-customer-images/web";
const zaw = "zawada-images/zawada-images/web";
const zawM = "zawada-merchant-images/zawada-merchant-images/web";
const sol = "soluche-images/soluche-images/web";
const w = (dir, name) => `${dir}/${name}_1920x1080.png`;

/** إطار التمويه [x, y, w, h] بنسب الصورة الأصلية. */
const MANIFEST = {
  "fatoorah-app": [
    ["cover", w(fat, "01-logo"), []],
    ["clients", w(fat, "02-clients"), [[0.43, 0.495, 0.126, 0.505]]],
    ["invoices", w(fat, "03-sales-invoices"), [[0.47, 0.495, 0.118, 0.505]]],
    ["dashboard", w(fat, "04-sales-dashboard"), [[0.41, 0.412, 0.135, 0.045]]],
    ["reports", w(fat, "05-smart-report"), [[0.41, 0.398, 0.135, 0.048]]],
    ["all-in-one", w(fat, "06-all-in-one"), [[0.41, 0.402, 0.135, 0.05]]],
    ["invoice-tablet", w(fat, "07-invoice-tablet"), [[0.528, 0.465, 0.225, 0.215]]],
    ["quotes", w(fat, "08-quotes-tablet"), [[0.4, 0.33, 0.3, 0.51]]],
    ["purchases", w(fat, "09-purchases-tablet"), []],
  ],
  "fatoorah-pos": [
    ["cover", w(pos, "01-logo"), []],
    ["shift-report", w(pos, "02-shift-report"), [[0.42, 0.498, 0.112, 0.108]]],
    ["welcome", w(pos, "03-pos-welcome"), []],
    ["products", w(pos, "04-pos-products"), []],
    ["barcode", w(pos, "05-barcode"), []],
    ["account", w(pos, "06-account-shift"), [[0.444, 0.534, 0.072, 0.048]]],
  ],
  zawada: [
    ["cover", w(zaw, "01-logo"), []],
    ["customer-discover", w(zaw, "02-discover-food"), []],
    ["customer-login", w(zaw, "03-login"), []],
    ["customer-meals", w(zaw, "04-browse-meals"), []],
    ["customer-basket", w(zaw, "05-basket"), []],
    ["merchant-products", w(zawM, "02-products"), []],
    ["merchant-offers", w(zawM, "03-offers"), []],
    ["merchant-orders-new", w(zawM, "04-orders-pending"), [[0.375, 0.402, 0.17, 0.035], [0.375, 0.693, 0.17, 0.036]]],
    ["merchant-orders-active", w(zawM, "05-orders-progress"), []],
  ],
  shahrazad: [
    ["cover", w(shahA, "00-hero"), []],
    ["admin-dashboard", w(shahA, "01-dashboard"), []],
    ["admin-statistics", w(shahA, "03-statistics"), []],
    ["admin-products", w(shahA, "04-products"), []],
    ["admin-orders", w(shahA, "05-orders"), [[0.4, 0.3, 0.205, 0.2], [0.4, 0.585, 0.205, 0.17], [0.4, 0.87, 0.205, 0.09]]],
    ["admin-address", w(shahA, "06-address-requests"), [[0.4, 0.5, 0.205, 0.46]]],
    ["admin-carts", w(shahA, "07-customer-carts"), [[0.4, 0.38, 0.205, 0.14], [0.4, 0.74, 0.205, 0.17]]],
    ["admin-cart", w(shahA, "08-cart-details"), [[0.4, 0.135, 0.205, 0.12]]],
    ["customer-home", w(shahC, "01-home"), []],
    ["customer-cart", w(shahC, "02-cart"), []],
    ["customer-orders", w(shahC, "03-orders"), []],
    ["customer-order-loading", w(shahC, "04-order-details-loading"), []],
    ["customer-order", w(shahC, "05-order-details"), []],
    ["customer-debts", w(shahC, "06-customer-debts"), []],
  ],
  soluche: [
    ["cover", w(sol, "01-logo"), []],
    ["welcome", w(sol, "02-welcome-login"), []],
    ["offers", w(sol, "03-free-offers"), []],
    ["lessons", w(sol, "04-teacher-content"), []],
    ["quiz", w(sol, "05-quiz"), []],
  ],
  danac: [
    ["cover", "Danac/Danac stills/01_home.png", []],
    ["inventory", "Danac/Danac stills/02_inventory.png", []],
    ["suppliers", "Danac/Danac stills/03_suppliers.png", [[0.21, 0.415, 0.73, 0.39]]],
    ["damaged", "Danac/Danac stills/04_damaged.png", []],
    ["orders", "Danac/Danac stills/05_orders.png", [[0.7, 0.53, 0.21, 0.06], [0.7, 0.69, 0.21, 0.06], [0.7, 0.855, 0.21, 0.06]]],
    ["delegates", "Danac/Danac stills/06_delegates.png", [[0.225, 0.34, 0.55, 0.39]]],
    ["sales", "Danac/Danac stills/07_sales.png", [[0.7, 0.525, 0.21, 0.06], [0.7, 0.69, 0.21, 0.06], [0.7, 0.915, 0.21, 0.06]]],
    ["hr", "Danac/Danac stills/08_hr.png", [[0.21, 0.33, 0.42, 0.4]]],
  ],
};

/** يطبّق تمويهًا مكعّبًا على إطار محدد من صورة كاملة الدقة. */
async function redact(buffer, meta, rect) {
  const left = Math.round(meta.width * rect[0]);
  const top = Math.round(meta.height * rect[1]);
  const width = Math.round(meta.width * rect[2]);
  const height = Math.round(meta.height * rect[3]);
  const block = 14;
  const small = await sharp(buffer)
    .extract({ left, top, width, height })
    .resize(Math.max(2, Math.round(width / block)), Math.max(2, Math.round(height / block)), { fit: "fill" })
    .png()
    .toBuffer();
  const mosaic = await sharp(small).resize(width, height, { kernel: "nearest" }).blur(1.2).png().toBuffer();
  return sharp(buffer).composite([{ input: mosaic, left, top }]).png().toBuffer();
}

async function writeSizes(pipeline, dir, name) {
  await mkdir(dir, { recursive: true });
  for (const size of SIZES) {
    await pipeline
      .clone()
      .resize(size, Math.round((size * 9) / 16), { fit: "cover", position: "centre" })
      .webp({ quality: size === 480 ? 76 : 80 })
      .toFile(path.join(dir, `${name}-${size}.webp`));
  }
}

async function processScreen(project, name, rel, rects) {
  const input = path.join(SRC, rel);
  let buffer = await sharp(input).png().toBuffer();
  const meta = await sharp(buffer).metadata();
  for (const rect of rects) buffer = await redact(buffer, meta, rect);
  await writeSizes(sharp(buffer), path.join(OUT, project), name);
}

/** يقصّ الصور غير 16:9 (شعارات fatoorah_pay) على خلفية داكنة بنسبة 16:9. */
async function padToWide(buffer) {
  const canvas = await sharp({
    create: { width: 1600, height: 900, channels: 3, background: { r: 11, g: 18, b: 32 } },
  })
    .png()
    .toBuffer();
  const inner = await sharp(buffer).resize(1480, 832, { fit: "inside" }).png().toBuffer();
  const m = await sharp(inner).metadata();
  return sharp(canvas)
    .composite([{ input: inner, left: Math.round((1600 - m.width) / 2), top: Math.round((900 - m.height) / 2) }])
    .png()
    .toBuffer();
}

async function processPay() {
  const dir = path.join(OUT, "fatoorah-pay");
  await mkdir(dir, { recursive: true });
  for (const name of ["cover.svg", "flow.svg", "features.svg", "code.svg"]) {
    await copyFile(path.join(SRC, "Fatoorah_pay", name), path.join(dir, name));
  }
  for (const name of ["cover", "flow", "features", "code"]) {
    const png = await sharp(path.join(SRC, "Fatoorah_pay", `${name}.png`)).png().toBuffer();
    await writeSizes(sharp(await padToWide(png)), dir, name);
  }
}

async function processKbsh() {
  const dir = path.join(OUT, "kbsh");
  await mkdir(dir, { recursive: true });
  const icon = path.join(SRC, "kbsh/icon.png");
  const backdrop = await sharp(icon).resize(900, 900).blur(55).png().toBuffer();
  const mark = await sharp(icon).resize(360, 360).png().toBuffer();
  const cover = await sharp(backdrop)
    .resize(1600, 900, { fit: "cover" })
    .composite([
      { input: Buffer.from('<svg width="1600" height="900"><rect width="1600" height="900" fill="#0b2a1e" fill-opacity="0.72"/></svg>') },
      { input: mark, left: 620, top: 270 },
    ])
    .png()
    .toBuffer();
  await writeSizes(sharp(cover), dir, "cover");
}

for (const [project, screens] of Object.entries(MANIFEST)) {
  for (const [name, rel, rects] of screens) await processScreen(project, name, rel, rects);
  console.log(`${project}: ${screens.length} صور`);
}
await processPay();
await processKbsh();
console.log("fatoorah-pay + kbsh: تم");
const files = await readdir(path.join(OUT, "zawada"));
console.log("zawada outputs:", files.length);
