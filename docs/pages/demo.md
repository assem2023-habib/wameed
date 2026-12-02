# خطة صفحة العرض `/demo/` — محرك الإضاءة ثلاثي الأبعاد

صفحة عرض مستقلة تُظهر «الصاعقة» ثلاثية الأبعاد خلف المحتوى، مع لوحة تجربة حيّة لكل حركة.
الهدف ليس صفحة تسويقية إضافية، بل **مسرح تجربة** يثبت أن الشكل قابل لإعادة الاستخدام والتخصيص في أي قسم لاحقًا.

**المراجع:** النموذج الأولي [`new_feature/Lighting/lightning-3d.html`](../../new_feature/Lighting/lightning-3d.html) وحزمة [`hero-bolt-pack`](../../new_feature/Lighting/hero-bolt-pack/hero-bolt-pack/PLAN.md).
**وجهة التسليم:** ميزة معزولة في `src/features/lighting/` + صفحة `/demo/` + تبويب `demo` في الترويسة.

## 1. القرار التقني

| الاختيار | السبب |
| --- | --- |
| `three` + `@react-three/fiber` | نفس ما جُرّب في الحزمة؛ يطابق النموذج الأولي بالضبط. |
| نسخ الحزمة إلى `src/features/lighting` لا استيرادها من `new_feature` | `new_feature` مساحة عمل مؤقتة لا تُبنى مع الموقع. |
| بلا `drei` وبلا `@react-three/postprocessing` | `UnrealBloomPass` الأصلي يطابق التوهج، وحجم الحزمة أصغر. |
| الصاعقة بالكود (`ExtrudeGeometry`) | لا ملفات GLB؛ الشكل والألوان من `config`. |
| تحميل كسول (`React.lazy`) داخل الميزة | `three` خارج الحزمة الرئيسية؛ لا يمسّ LCP لباقي الصفحات. |
| بلا مكتبة توجيه | امتداد `currentPath()` الحالي في `App.tsx`. |

الإصدارات المستهدفة: `three@0.170.0`، `@react-three/fiber@^9`، `@types/three@0.170.0` (متوافقة مع React 19 الحالي).
إن رفض TypeScript 7 أنواع `three@0.170` نرفعها إلى أحدث `0.17x` ونعيد الفحص.

## 2. عقد العزل (الجزء الأهم)

### 2.1 الواجهة العامة الوحيدة

كل ما يعرفه الموقع عن الميزة هو `src/features/lighting/index.ts`:

```tsx
import { LightingStage } from "../features/lighting";

<LightingStage
  preset="demo"                 // hero | demo | ambient | still
  quality="auto"                // auto | desktop | mobile
  scrollTarget="stage"          // stage | page
  features={{ spin: false }}    // تجاوز جزئي لأي حركة
  palette={{ accent: "#00d4ff" }} // تجاوز اختياري للألوان
  className="absolute inset-0"
  fallback={<StaticBolt />}      // بلا WebGL
/>
```

لا يستورد أي ملف خارج المجلد شيئًا من `components/` أو `lib/` أو `config/` مباشرة.

### 2.2 قواعد العزل

1. **لا محتوى داخل الميزة.** لا نصوص عربية/إنجليزية ولا `ar.json`، ولا استيراد من `src/content`. النصوص كلها في الصفحة.
2. **لا تخطيط مفروض.** الميزة تملأ حاويتها (`absolute inset-0`)؛ الارتفاع والموضع مسؤولية الصفحة. لا `position: fixed` افتراضيًا.
3. **لا سكرول عام.** `scrollTarget="stage"` يقيس تقدّم الحاوية نفسها بـ`IntersectionObserver` + `scroll`، و`"page"` يبقى متاحًا للاستخدام كخلفية كاملة.
4. **كل الأرقام في مكان واحد.** `config/lighting.config.ts`؛ لا رقم سحري داخل مكوّن مشهد.
5. **ألوان عبر `palette`.** الافتراضي من رموز وميض، ويمكن تمرير ألوان الصفحة (خصوصًا الثيم الفاتح) بلا تعديل الميزة.
6. **بلا آثار جانبية عامة.** لا `document.body` styles، ولا الاستيلاء على المؤشر أو التمرير، ولا `requestAnimationFrame` خارج دورة R3F.
7. **توقّف عند عدم الظهور.** إيقاف الرسم عندما تخرج الحاوية من الشاشة أو يخفي التبويب (`document.hidden`)، وتقليل الحركة يُجمّد المشهد.
8. **تنظيف كامل.** `dispose` للهندسة والمواد و`EffectComposer`، وإزالة كل مستمعات الأحداث عند الإزالة.

### 2.3 الخصائص القابلة للتخصيص

| Prop | القيمة الافتراضية | الأثر |
| --- | --- | --- |
| `preset` | `hero` | حزمة حركات جاهزة (انظر `presets.ts`). |
| `features` | `DEFAULT_FEATURES` | تشغيل/إيقاف: `scroll, fade, float, pointer, pulse, spin`. |
| `quality` | `auto` | يفرض وضع الهاتف/الحاسوب؛ الهاتف بلا Bloom و`dpr ≤ 1.5`. |
| `scrollTarget` | `stage` | تقدّم الحاوية أو الصفحة كاملة. |
| `palette` | ألوان وميض | خلفية، سيان، أبيض، لون التوهج. |
| `background` | `scene` | `scene` = خلفية المشهد؛ `transparent` يطفئ Bloom تلقائيًا (حدود تقنية). |
| `respectReducedMotion` | `true` | يحترم `prefers-reduced-motion`. |
| `showHud` | `false` | قراءة حيّة للتجربة (تستعملها `/demo/` فقط). |
| `className` / `fallback` | — | تخطيط الحاوية وبديل WebGL. |

### 2.4 «أريد تغيير X ← أين؟»

| التعديل | الملف |
| --- | --- |
| قوة التوهج / إيقافه | `config/lighting.config.ts` → `GLOW` و`BLOOM` |
| عدد التنقلات يمين/يسار ومداها | `MOTION.horizontal` |
| الدوران والخفوت | `MOTION.rotation` و`MOTION.fade` |
| شكل الصاعقة | `BOLT_POINTS` + `EXTRUDE` |
| الألوان | `palette` أو `COLORS` |
| حجم/سرعة الهاتف | `MOTION.scale.mobile` و`DPR_MAX.mobile` |
| حركة جديدة | `lib/motion.ts` + اختبار في `motion.test.ts` |

## 3. البنية

```text
src/features/lighting/
├─ index.ts                    ← الواجهة العامة الوحيدة
├─ LightingStage.tsx           ← الحاوية + الطبقة + التحميل الكسول + HUD اختياري
├─ LightingCanvas.tsx          ← Canvas، dpr، إيقاف خارج الشاشة
├─ types.ts                    ← LightingFeatures / LightingFrame / Palette / Preset
├─ config/
│  ├─ lighting.config.ts       ← كل الأرقام والألوان والهندسة
│  └─ presets.ts               ← hero / demo / ambient / still
├─ lib/
│  ├─ motion.ts                ← computeFrame() دالة نقية (نفس منطق النموذج)
│  ├─ motion.test.ts           ← اختبارات الحركة
│  ├─ geometry.ts              ← ExtrudeGeometry من BOLT_POINTS
│  ├─ progress.ts              ← تقدّم السكرول للحاوية أو الصفحة
│  ├─ quality.ts               ← WebGL + وضع الهاتف
│  └─ math.ts / random.ts
├─ hooks/
│  ├─ useStageProgress.ts
│  ├─ usePointer.ts            ← مقيّد بالحاوية لا بالنافذة
│  ├─ useMobileMode.ts
│  ├─ useReducedMotion.ts
│  └─ useVisibility.ts         ← إيقاف الرسم خارج الشاشة/التبويب
├─ components/
│  ├─ Scene.tsx / Bolt.tsx / Lights.tsx / Dust.tsx / Studio.tsx / Bloom.tsx
└─ fallback/StaticBolt.tsx     ← نسخة SVG ثابتة بلا WebGL
```

**تدفق البيانات:** مدخلات (`scroll` داخل الحاوية، مؤشر، زمن) ← `computeFrame()` ← `LightingFrame` واحد ← `Bolt/Lights/Dust/Bloom` تطبّق فقط.

## 4. الصفحة قسمًا قسمًا

الصفحة كلها «مسرح» واحد: `<div className="relative">` يحوي كل الأقسام، والـCanvas `absolute inset-0` خلفها. الحاوية هي مصدر التقدّم، فتتحرك الصاعقة مع التمرير داخل الصفحة فقط.

### 01 · الواجهة (Hero)

- شريط تقني: نقطة نبض + `DEMO / LIGHTING ENGINE` + شارة `v1.0` + يمينًا `THREE.JS · R3F`.
- عنوان كبير: «الصاعقة، **بأبعادها الثلاثة**».
- وصف: محرك إضاءة يعمل خلف المحتوى، يلتفّ مع النزول، يتتبّع المؤشر، ويخفت في المنتصف.
- زرّان: «جرّب الحركات» (يمرّر إلى لوحة التجربة) و«اطلب عرضًا مشابهًا» (`/contact/`).
- شرائح: `WebGL`, `Bloom`, `60 FPS`, `Lazy 3D`.
- تلميح «↓ مرّر للأسفل».

### 02 · لوحة التجربة (ثابتة داخل المسرح)

- عنوان «لوحة التجربة» + `LIVE`.
- ستة مفاتيح بنفس تسميات النموذج: دوران مع السكرول، ظهور/اختفاء تدريجي، طفو، تتبّع الماوس/اللمس، توهج نابض، دوران تلقائي.
- قائمة الجودة: تلقائي / حاسوب / هاتف.
- شارة قراءة حيّة: `scroll 42% · vis 0.64 · desktop · bloom on` تُكتب في DOM عبر `ref` (بلا إعادة رسم React).
- «إعادة الضبط».
- على الهاتف: `<details>` مطويّ افتراضيًا، وبلا HUD.

### 03 · أربعة أقسام توضيحية (بالتناوب يمين/يسار)

| القسم | العنوان | الفكرة |
| --- | --- | --- |
| `01 / SCROLL SWING` | تتنقّل مع الصفحة | من اليسار إلى اليمين ثم تعود: 3 تنقلات على امتداد المسرح. |
| `02 / MID FADE` | تخفت ولا تختفي | خفوت 80% في المنتصف فقط حتى يبقى أثرها خلف النص. |
| `03 / POINTER` | تتبع المؤشر | انحراف ±0.45 راديان يمنح المشهد حياة دون تشتيت. |
| `04 / RETURN` | تعود قرب النهاية | استعادة الوضوح، ثم تنتهي عند الحافة بزاوية جانبية. |

كل قسم ارتفاع شبه شاشة (`min-h-[80svh]`) بمحتوى قصير، وبطاقة تقنية صغيرة (`CONFIG: MOTION.horizontal.swings`).

### 05 · الخاتمة

- «الميزة معزولة بالكامل».
- ثلاث بطاقات: **config واحد** لكل الأرقام، **preset جاهز** لكل سياق، **API بلا محتوى**.
- CTA إلى `/contact/` + رابط إلى `/process/`.

## 5. الربط بالموقع

1. `src/content/types.ts`: `SiteNav.demo`.
2. `src/content/ar.json` و`en.json`: `site.nav.demo` = `demo` (نفس الكلمة، بلا ترجمة).
3. `src/App.tsx`: عنصر `NAV` جديد `{ id: "demo", label: "demo", href: "/demo/" }`، ومسار `path === "/demo"`، و`/demo/` في `ErrorPage` تبقى غير مطابقة.
4. `SiteHeader`: سبعة عناصر الآن؛ نقلّل الفاصل إلى `gap-5` على `lg` ونتحقق عند 1024px من عدم الالتفاف أو التزاحم.
5. لا تُضاف الصفحة إلى الفوتر ولا إلى خريطة الموقع الحالية؛ تبويب فقط.

## 6. الأداء والوصولية

- `three` في chunk منفصل عبر `lazy` + `Suspense`؛ الحزمة الرئيسية لا تنمو.
- `dpr ≤ 2` حاسوب، `≤ 1.5` هاتف، وبلا Bloom على الهاتف.
- إيقاف حلقة الرسم عند خروج المسرح من الشاشة أو إخفاء التبويب.
- `aria-hidden="true"` و`pointer-events-none` للـCanvas؛ لا يستقبل تركيزًا ولا نقرات.
- لوحة التجربة أزرار/مفاتيح أصلية بتسميات، و`aria-pressed` للمفاتيح، وتباين كافٍ.
- `prefers-reduced-motion` → إطار ثابت (بلا دوران/طفو/نبض).
- بلا WebGL → `StaticBolt` (SVG) بنفس المساحة، بلا قفزة تخطيط.

## 7. الثيم والألوان

- المسرح يبقى داكنًا افتراضيًا (`COLORS.background`) لأنه لوحة وسائط، حتى في الثيم الفاتح.
- في الثيم الفاتح نمرّر `palette` مشتقًّا من رموز الصفحة (سيان أغمق وخطوط أهدأ) عبر `LightingStage`.
- `background="transparent"` متاح لكنه يطفئ Bloom تلقائيًا (حواف غير نظيفة) — موثّق في `types.ts`.

## 8. مراحل التنفيذ

**المرحلة أ — الميزة المعزولة**
1. `npm i three@0.170.0 @react-three/fiber@^9` و`npm i -D @types/three@0.170.0`.
2. نسخ الحزمة إلى `src/features/lighting` وإعادة التسمية، وحذف `dev/` من مسار الإنتاج (تبقى لوحة الصفحة).
3. إضافة `scrollTarget` و`useStageProgress` و`useVisibility` و`presets.ts` و`StaticBolt`.
4. تشغيل `motion.test.ts` داخل مشروع الموقع أو نقل الاختبارات إلى `vitest` لاحقًا؛ الآن نتحقق بـ`npm run check` + محاكاة يدوية.

**المرحلة ب — الصفحة**
5. `src/pages/DemoPage.tsx` + `src/components/demo/{LightingConsole,StageSection}.tsx`.
6. محتوى `pages.demo` في `ar/en` + `site.nav.demo`.
7. ربط المسار والتبويب، وضبط تباعد الترويسة.

**المرحلة ج — التصلّب**
8. الثيم الفاتح، الهاتف، تقليل الحركة، بديل WebGL، إيقاف خارج الشاشة.
9. قياس: زمن البناء، حجم chunk `three`، عدم نمو الحزمة الأولية، وFPS تقريبي.

## 9. قبول الصفحة

- [ ] تبويب `demo` ظاهر على الحاسوب والهاتف، و`/demo/` يفتح مباشرة ويُحدَّث بالمسار.
- [ ] لا تمرير أفقي، والـCanvas لا يعترض أي نقرة أو تركيز.
- [ ] المفاتيح الستة تغيّر الحركة فعليًا، وإعادة الضبط تعيد الافتراضي.
- [ ] الجودة «هاتف» تطفئ Bloom وتصغّر الشكل؛ «حاسوب» تعيدهما.
- [ ] `prefers-reduced-motion` يوقف الحركة، وبديل WebGL يظهر بلا فراغ.
- [ ] الحزمة الأولية لا تتضمن `three`، وبناء الإنتاج ينجح.
- [ ] الصفحة تقرأ جيدًا في الثيمين.

## 10. مخاطر وحدود

- **حجم three:** ~240KB مضغوطًا؛ معزول بـlazy لكنه يُحمَّل عند فتح `/demo/` فقط.
- **Bloom + خلفية شفافة:** غير مدعوم نظيفًا؛ الخلفية الداكنة جزء من المشهد.
- **الهاتف الحقيقي:** إحساس الدوران والخفوت يحتاج جهازًا فعليًا؛ لا يكفي محاكي المتصفح.
- **SSG لاحقًا:** الـCanvas لا يُرسم على الخادم؛ يبقى `lazy` + `fallback` فلا يتأثر التوليد.

## 11. تكامل الخادم (تيليجرام)

الصفحة نفسها لا تحتاج خادمًا. زر «اطلب عرضًا مشابهًا» يذهب إلى `/contact/`، والنموذج الحالي يستخدم `/api/contact` والمتغيرين الموجودين مسبقًا:

- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

لا حاجة لأي متغير ثالث لصفحة العرض.
