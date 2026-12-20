# خطة تنفيذ قسم وبورتفوليو ساما الشومري (`/sama/` و`/en/team/` -> `/sama/`)

خطة تنفيذية مفصّلة لبناء صفحة **بورتفوليو ساما الشومري** الكاملة وتخزين سيرتها الذاتية بصيغة PDF داخل مشروع **وميض**، استنادًا إلى المراجع المعتمدة في `new_feature/portifolio/`:

- [sama-portfolio.html](../../new_feature/portifolio/sama-portfolio.html) (المرجع الأساسي للأقسام والحركات وتكدّس الشاشات)
- [sama-cat-cursor.html](../../new_feature/portifolio/sama-cat-cursor.html) (فيزياء وحالات مؤشر القطة)
- [ساما_لوغو.html](../../new_feature/portifolio/%D8%B3%D8%A7%D9%85%D8%A7_%D9%84%D9%88%D8%BA%D9%88.html) (شعار `Cat S` المتحرك)
- [Sama_Alshoumary_CV.pdf](../../new_feature/portifolio/Sama_Alshoumary_CV.pdf) (ملف السيرة الذاتية المعتمد)
- [تقرير المراجعة الشاملة](../../new_feature/portifolio/%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9%20%D8%B4%D8%A7%D9%85%D9%84%D8%A9%20%D9%84%D9%82%D8%B3%D9%85%20%D8%A7%D9%84%D8%AA%D9%88%D8%AB%D9%8A%D9%82%20%D9%81%D9%8A%20%D9%85%D9%88%D9%82%D8%B9%20%D8%B3%D8%A7%D9%85%D8%A7.md) (الملاحظات والإصلاحات المدمجة في هذه الخطة)

---

## 1. المسارات، تخزين السيرة الذاتية، والربط مع وميض

### أ) المسارات المنشورة (SSG Bilingual Routes)
- **العربية:** `/sama/`
- **الإنجليزي:** `/en/sama/`
- **التوليد المسبق والبيانات الوصفية:**
  - إضافة `/sama` إلى قائمة المسارات في [scripts/prerender.mjs](../../scripts/prerender.mjs) ليتم توليد `dist/sama/index.html` و`dist/en/sama/index.html`.
  - إضافة حالة `/sama` في [src/routes/meta.ts](../../src/routes/meta.ts) لتوليد `title` و`description` و`canonical` و`hreflang` و`og:image` لكل لغة.
  - إضافة مسار `/sama` في [src/App.tsx](../../src/App.tsx) لعرض `SamaPortfolioPage`.
  - **فصل المؤشرات:** عند التواجد في مسار `/sama`، يُعطّل `CursorLayer` (برق وميض) ويُفعّل `SamaCatCursor` (مؤشر القطة) وحده لمنع تراكب مؤشرين.

### ب) مكان تخزين السيرة الذاتية (`public/`)
- يُنسخ ملف السيرة الذاتية المعتمد إلى:
  `public/team/sama/Sama_Alshoumary_CV.pdf`
- الرابط العام الثابت بعد البناء: `/team/sama/Sama_Alshoumary_CV.pdf` مع سمة `download="Sama_Alshoumary_CV.pdf"`.
- تُقتصر روابط التحميل على نسخة **PDF فقط** في المواضع الثلاثة:
  1. الزر الثالث في القسم الأول (`p1`) من بورتفوليو ساما.
  2. زر `CV · PDF` في قسم التواصل (`p6`) من بورتفوليو ساما.
  3. بطاقة ساما في صفحة الفريق `/team/` ([MemberCard.tsx](../../src/components/team/MemberCard.tsx)) بجانب زر «عرض البورتفوليو» المتجه إلى `/sama/` (أو `/en/sama/`).
- **صور المشاريع (محدّث):** تُخزَّن صور المشاريع المشتركة بين وميض وساما في `public/projects/<dir>/` بمقاسات WebP: `480`/`960`/`1440`، ويولّدها `npm run media` من `scripts/prepare-project-media.mjs` مع تمويه بيانات العملاء. يستخدمها المعرض والبطاقات والنافذة عبر `projectImage.ts` و`SamaProjectMedia.tsx`. يبقى مجلد `public/team/sama/projects/` فارغًا للتوافق.

---

## 2. شجرة الملفات الدقيقة وميزانية الأسطر

تلتزم جميع الملفات اليدوية بالهدف المعماري (`<= 150` سطرًا، وبحد أقصى `250` سطرًا للملف):

```text
public/team/sama/
├── Sama_Alshoumary_CV.pdf
└── projects/

src/content/sama/
├── sama.types.ts                # عقود TypeScript للأقسام الستة والنافذة والمؤشر
├── sama.ar.json                 # المحتوى العربي الكامل لبورتفوليو ساما
├── sama.en.json                 # المحتوى الإنجليزي الكامل لبورتفوليو ساما
├── loadSamaContent.ts           # قارئ اللغة + دمج معرّفات المشروعات والخدمات
└── validateSama.ts              # التحقق وقت البناء من تطابق IDs بين ar و en

src/styles/sama/
├── sama-tokens.css              # متغيرات الألوان والخطوط تحت .sama-scope
├── sama-stack.css               # تخطيط التكدّس 100vh ونقاط الكسر العرضية والارتفاعية
├── sama-motion.css              # جميع @keyframes وprefers-reduced-motion
├── sama-cursor.css              # أنماط مؤشر القطة وبصمات النقر وشعار Cat S
└── sama-project-media.css       # أنماط وسائط المشروع داخل نافذة التفاصيل (RTL/LTR والثيمين)

src/components/sama/
├── SamaNav.tsx                  # الترويسة الثابتة + نقاط التنقل + مبدّل اللغة والثيم
├── CatSLogo.tsx                 # شعار Cat S المتحرك (6.5s / 4.2s / 3.4s)
├── SamaHeroSection.tsx          # p1: العنوان + Typewriter + 3 أزرار + CountUp + الهاتف
├── SamaAboutSection.tsx         # p2: الخط الزمني (3 محطات) + بطاقة التعريف
├── SamaSkillsSection.tsx        # p3: 6 بطاقات مهارات + 31 وسم تقنية
├── SamaServicesSection.tsx      # p4: 6 بطاقات خدمات تفتح النافذة
├── SamaProjectsSection.tsx      # p5: شبكة الـ 12 مشروعًا (10 لكل صفحة على سطح المكتب) تفتح النافذة
├── SamaContactSection.tsx       # p6: نموذج التواصل + القنوات + CV · PDF + التعليم
├── SamaDetailModal.tsx          # نافذة التفاصيل الموحدة مع Focus Trap
├── SamaProjectMedia.tsx         # ألسنة التطبيقات + معرض الصور + عارض مكبّر للمشروع في النافذة
└── cursor/
    ├── SamaCatCursor.tsx        # عنصر القطة SVG + طبقة البصمات
    └── useCatCursor.ts          # محرك الفيزياء والحالات الدورية والخمول

src/pages/
└── SamaPortfolioPage.tsx        # تركيب الأقسام الستة داخل محرك الـ Stack
```

---

## 3. البيانات، اللغات، وعقد المحتوى (`src/content/sama/`)

### أ) فصل ملفات اللغة (`sama.ar.json` و`sama.en.json`)
- لا تُستورد ملفات JSON مباشرة داخل مكوّنات React؛ يقرؤها `loadSamaContent(locale)` وقت البناء ويمرّر كائنًا بلغة واحدة فقط إلى `SamaPortfolioPage`.
- تُحفظ المعرّفات (`id`) متطابقة تمامًا بين `sama.ar.json` و`sama.en.json` لضمان ثبات التبديل اللغوي والتحقق الآلي.

### ب) هيكل الكيانات في `sama.types.ts`
1. **`SamaMeta`**: `title`, `description`, `ogImage`.
2. **`SamaHeroContent`**: `eyebrow`, `titleLead`, `typewriterWords[]`, `summary`, `primaryCta`, `secondaryCta`, `cvCta`, `cvHref`, `stats[]` (`{ id, count, decimals?, suffix?, label }`), `phonePreview` (`techChips[]`, `chatMessages[]`).
3. **`SamaAboutContent`**: `heading`, `summary`, `timeline[]` (`{ id, role, org, period, note }`), `profileCard` (`name`, `role`, `location`, `university`, `photo?`, `badges[]`).
4. **`SamaSkillsContent`**: `heading`, `summary`, `groups[]` (`{ id, titleEn, titleAr, items[] }`) — 6 مجموعات تضم 31 مهارة بإزاحات `--d` من `0.00` إلى `1.20`.
5. **`SamaServiceItem`**: `id`, `title`, `summary`, `deliverables[]`, `tags[]`, `examples`.
6. **`SamaProjectItem`**: `id`, `indexLabel` (`"01"`–`"12"`), `type`, `platform`, `where`, `title`, `summary`, `description`, `hue` (`--h`), `storeLink?`, `image?`, وحقول الوسائط الاختيارية المشتركة مع `Project`: `cover?`, `gallery?`, `links?`, `apps?`.
7. **`SamaContactContent`**: `heading`, `summary`, `email`, `linkedinUrl`, `cvLabel`, `cvHref`, `form` (`nameLabel`, `msgLabel`, `submitLabel`, `copyLabel`, `copiedLabel`, `errorRequired`), `education[]` (`{ id, degree, institution, period }`).

---

## 4. الألوان والخطوط (Scoped Theme Tokens)

تُعرّف المتغيرات في `src/styles/sama/sama-tokens.css` تحت `.sama-scope` حتى ترث السمة المختارة في `document.documentElement.dataset.theme` (`dark` افتراضيًا أو `light`) دون التأثير على ألوان صفحات وميض الأخرى:

| المتغير | الوضع الداكن (افتراضي) | الوضع الفاتح (`[data-theme="light"]`) | الدور |
| --- | --- | --- | --- |
| `--ink` | `#0A1128` | `#F4F7FF` | خلفية الصفحة |
| `--ink-2` | `#101A3A` | `#FFFFFF` | أسطح البطاقات والنوافذ |
| `--text` | `#EAF0FF` | `#0A1128` | النص الأساسي |
| `--muted` | `#9AA8CC` | `#4B5878` | النص الثانوي |
| `--line` | `rgba(160, 185, 255, 0.16)` | `rgba(10, 17, 40, 0.14)` | الحدود والخطوط الفاصلة |
| `--accent` | `#22E4FF` | `#0A84C9` | النيون والمؤشر والشعار |
| `--accent-ink` | `#04121F` | `#FFFFFF` | نص الأزرار الممتلئة |
| `--accent-2` | `#8B7BFF` | `#6A4DFF` | التوهج الثانوي ووسادات القطة |

- **الخطوط:** `--display: "Reem Kufi", "IBM Plex Sans Arabic", system-ui, sans-serif`، `--body: "IBM Plex Sans Arabic", system-ui, sans-serif`، `--mono: "JetBrains Mono", ui-monospace, monospace`.

---

## 5. نظام التنقل بين الشاشات (`Stack`) وجرد الحركات

### أ) محرك التكدّس والتنقل (`useSamaStack` مبني على `useStickyStack`)
كل قسم من الأقسام الستة (`p1`–`p6`) يشغل `100vh` (مع حاوية داخلية `.inner` قابلة للتمرير عند الضرورة):
1. **عمق التغطية:** عند صعود القسم التالي فوق القسم الحالي بنسبة `p` (`0..1`):
   - `scale = 1 - 0.07 * p`
   - `translateY = -p * 14px`
   - `brightness = 1 - 0.55 * p`
2. **كشف القسم (`shown`):** يُضاف صنف `shown` عند `q >= 0.995` ويُزال عند `q < 0.6`.
3. **التنقل الآلي (`goTo(index)`):**
   - مدة الانتقال `900ms` بمنحنى `easeInOutCubic`.
   - **العجلة:** عتبة `|deltaY| >= 4` مع قفل التتابع وتحريره بعد `100ms` من توقف العجلة.
   - **اللمس:** عتبة سحب `|dy| >= 30px` فقط بعد بلوغ بداية أو نهاية التمرير الداخلي لـ `.inner`.
   - **لوحة المفاتيح:** `ArrowDown` / `PageDown` / `Space` للتالي، `ArrowUp` / `PageUp` للسابق، `Home` للأول، `End` للأخير (مع تجاهلها عند التركيز داخل حقول الإدخال أو عند فتح النافذة).
4. **دخول الستارة (اتجاه منطقي حسب اللغة):**
   - في `rtl` تدخل `.copy` من `+55vw` و`.visual` من `-55vw`؛ وفي `ltr` ينعكسان تلقائيًا عبر متغير `--enter-dir` (`1` أو `-1`).
   - تأخيرات `.copy`: `0.35s, 0.50s, 0.65s, 0.80s, 0.95s, 1.10s`؛ وتأخير `.visual`: `0.55s`.

### ب) حركات الأقسام والواجهات
- **الشريط والخلفية:** `navDrop` (`0.8s`)، شبكة متنفّسة `breath` (`7s` خلايا `56px`)، توهج يتبع الماوس (`--mx/--my`، نصف قطر `240px`)، وكرتا ضوء `drift` (`14s`, `380px` و`320px` بتأخير `-6s`).
- **`p1` (المقدمة):**
  - `Typewriter`: كتابة `95ms`، حذف `55ms`، توقف `1700ms`، بدء `2600ms`، وميض مؤشر `caret` (`1s`).
  - `useButtonFill`: دائرة تنمو من نقطة دخول الماوس خلال `1000ms` وتنحسر إلى نقطة الخروج خلال `700ms`، وعند التركيز بلوحة المفاتيح تمتلئ من المركز خلال `600ms`.
  - `CountUp`: مدة `1400ms` تبدأ بعد `450ms` من استقرار القسم وتُصفّر عند الخروج.
  - الهاتف (`useTilt`): منظور `800px` وميلان `±10°` وتكبير `1.03` (معطّل باللمس)، دورة محادثة كل `10.5s` (سؤال `1.6s`، نقاط `bounce` `1s` من `2.5s` إلى `4.3s`، جواب `4.7s`)، وشرائح تقنيات `bob` (`5s`, إزاحة `12px`).
- **`p2` (من أنا والخبرة):** نمو خط الخبرة `scaleY`، ظهور المحطات الثلاث (`1.0s, 1.25s, 1.5s`)، نبضة `ping` (`2.4s`, هالة `14px`)، وحلقتا البطاقة (`18s` و`6s` عكسيًا).
- **`p3` (المهارات):** 6 بطاقات بتأخيرات `0.60s` إلى `1.35s` (بفارق `0.15s`)، و31 وسم تقنية بتأخير `--d`.
- **`p4` و`p5` (الخدمات والمشاريع):** دخول البطاقات بتتابع `0.60s–1.30s`، وارتفاع `6px` مع توهج `--accent` عند المرور.
- **`p6` (التواصل والتعليم):** هزّة `shake` (`0.4s, ±6px`) مع حد خطأ عند نقص الإدخال، ودخول بطاقتي التعليم (`1.0s, 1.2s`).

---

## 6. مؤشر القطة (`SamaCatCursor`) وشعار `CatSLogo`

### أ) فيزياء وحالات `SamaCatCursor`
- **نطاق العمل:** يُفعّل فقط عند `(hover: hover)` ويُخفى عند `prefers-reduced-motion: reduce` أو أجهزة اللمس.
- **حساب الحركة:** تسارع ناعم `ease` يبدأ من `0.1` ويزداد بمقدار `0.004` حتى `0.34`، ميلان أقصاه `±20°`، وانضغاط أقصاه `0.22` حسب سرعة المؤشر.
- **الحالات الزمنية:**
  - الظهور الأول `catcPop`: `0.95s` (مقياس `0.1` ودوران `-70°` ← `1.25` ← `0.94`).
  - الاستيقاظ `catcWake`: `0.65s` (قفزة `12` وحدة لأعلى).
  - النقر `catcBounce` (`0.6s`) + `burst`: حلقة `46px` تتوسع `1.7×` خلال `540ms` + 4 بصمات أقدام (`680–860ms`).
  - طرفة عين كل `2.5–5.5s` (`130ms`)، ارتعاش أذن كل `5–9s`، ونوم (`is-sleep` + `catcZ`) بعد `9000ms` من الخمول.
- **التفاعل مع العناصر:**
  - يتحول لوضع «قابل للنقر» فوق: `.sv, .pj, .dot, .theme, a, button, [role="button"], summary, label, select, input[type="checkbox"], input[type="radio"]`.
  - يختفي فوق حقول الكتابة النصية (`input` النصية، `textarea`, `[contenteditable]`).

### ب) شعار `CatSLogo`
- يتبع متغيرات `--accent` و`--ink-2` و`--ink` في الوضعين الداكن والفاتح.
- حركات دائمة: اهتزاز الأذنين كل `6.5s`، طرفة كل `4.2s`، وهج كل `3.4s`.
- عند المرور (`hover`): ترتفع الأذنان `±12°` بانتقال `0.35s`.

---

## 7. نافذة التفاصيل (`SamaDetailModal`) وإصلاحات الإتاحة

- تخدم كلًا من بطاقات الخدمات الـ 6 (`p4`) وبطاقات المشاريع الـ 12 (`p5`).
- تُعلن بـ `role="dialog"` و`aria-modal="true"` و`aria-labelledby`.
- **وسائط المشروع:** يعرض فرع المشروع في النافذة `SamaProjectMedia`: ألسنة `apps[]` عند تعدد التطبيقات، ومعرض `gallery[]` مع عارض مكبّر (سابق/تالي/Esc)، وروابط `links[]`. تُحمَّل الصور بـ `srcset` (480/960/1440) وتُخفى عند غياب المصدر المطابق للثيم.
- **إصلاحات معتمدة من تقرير المراجعة:**
  - **حبس التركيز (Focus Trap):** تقييد التنقل بمفتاح `Tab` / `Shift+Tab` داخل العناصر القابلة للتركيز في النافذة فقط، وإرجاع التركيز عند الإغلاق (`Esc` أو النقر خارج البطاقة أو زر `✕`) إلى البطاقة التي فتحتها.
  - تتابع ظهور نقاط القائمة بتأخير `0.25 + i * 0.06s`.

---

## 8. المقاسات ونقاط الكسر (Responsive Breakpoints)

- **نقطة الكسر العرضية الرئيسية:** `900px` (`<= 900px` للهاتف/التابلت العمودي، `>= 901px` لسطح المكتب).
- **نقاط الكسر الارتفاعية** (لمنع قص المحتوى داخل أقسام `100vh`):
  - **سطح المكتب (`min-width: 901px`):** `max-height: 780px`, `640px`, `600px` (تقليص الحشوات والفجوات وتصغير الهاتف والشعار تدريجيًا).
  - **الهاتف (`max-width: 900px`):** `max-height: 780px`, `760px`, `700px` (إخفاء `.lead` و`.tl-item p`), `680px`, `620px`.
- **RTL / LTR:** استخدام خصائص CSS المنطقية (`padding-inline`, `margin-inline`, `inset-inline-start/end`, `text-start`) وعزل القيم اللاتينية والأرقام بـ `<bdi>` و`dir="ltr"`.

---

## 9. معايير القبول والتحقق

- [ ] المساران `/sama/` و`/en/sama/` يتولدان مسبقًا بـ `npm run build` مع وسوم `lang`/`dir`/`canonical`/`hreflang` صحيحة.
- [ ] ملف `Sama_Alshoumary_CV.pdf` متاح للتحميل من `p1` و`p6` ومن بطاقة ساما في `/team/`.
- [ ] يعمل `Stack` التنقل بالماوس واللمس ولوحة المفاتيح دون تداخل مع التمرير الداخلي على الهاتف.
- [ ] يعمل `SamaCatCursor` على سطح المكتب فقط دون تراكب مع مؤشر وميض، ويتوقف مع الحركات عند `prefers-reduced-motion: reduce`.
- [ ] تعمل نافذة التفاصيل بحبس التركيز (`Focus Trap`) وإغلاق `Esc` واستعادة التركيز.
- [ ] يمرّ `npm run check` و`npm run test` و`npm run build` بلا أخطاء، وتبقى جميع الملفات اليدوية تحت سقف `250` سطرًا.
