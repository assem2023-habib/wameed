# خطة قسم الصاعقة ثلاثية الأبعاد (Hero Bolt)

حزمة جاهزة لمشروع **React + TypeScript**، مبنية على النموذج الأولي `lightning-3d.html` بنفس الإعدادات المعتمدة:
توهج مخفّف، تنقل يمين ↔ يسار أثناء السكرول، وخفوت جزئي في المنتصف.

## 1. القرار التقني

| الاختيار | السبب |
|---|---|
| **TypeScript** | اخترته أنت، ويحمي الإعدادات والـ props من الأخطاء. |
| **three + @react-three/fiber (R3F)** | المشهد يُكتب كمكوّنات React، ويندمج مع دورة حياة الموقع. |
| **بدون drei وبدون @react-three/postprocessing** | لا حاجة لهما. نستخدم `UnrealBloomPass` الأصلي من three ليطابق التوهج المعتمد بالضبط، ونقلّل حجم الحزمة. |
| **الصاعقة بالكود (ExtrudeGeometry)** | لا ملفات GLB، فالحجم صغير والألوان والتوهج قابلة للتعديل من الكود. |
| **Vite** | للمثال والاختبار فقط. المجلد `features/hero-bolt` لا يعتمد عليه ويعمل في أي مشروع React. |

الإصدارات المُختبرة: `react 19`، `@react-three/fiber 9`، `three 0.170`.
إن كان موقعك على React 18 فاستخدم `@react-three/fiber@^8` (الكود نفسه تقريباً).

## 2. البنية

```
src/features/hero-bolt/
├─ index.ts                 ← الواجهة العامة الوحيدة (HeroBolt محمّل كسولاً + الأنواع)
├─ HeroBolt.tsx             ← الطبقة الثابتة + Canvas + دمج الـ hooks
├─ LazyHeroBolt.tsx         ← تحميل كسول (three خارج الحزمة الرئيسية)
├─ types.ts                 ← BoltFeatures / BoltFrame / MotionInput
│
├─ config/bolt.config.ts    ← كل الأرقام والألوان في مكان واحد  ⭐
│
├─ lib/                     ← منطق نقي بلا React ولا DOM
│  ├─ motion.ts             ← قلب الحركة: computeFrame()  ⭐
│  ├─ motion.test.ts        ← 14 اختباراً
│  ├─ boltGeometry.ts       ← بناء شكل الصاعقة
│  ├─ quality.ts            ← كشف WebGL ووضع الهاتف
│  ├─ math.ts, random.ts
│
├─ hooks/                   ← مصادر المدخلات (كلها ترجع ref ولا تسبب إعادة رسم)
│  ├─ useScrollProgress.ts
│  ├─ usePointer.ts
│  ├─ useMobileMode.ts
│  └─ useReducedMotion.ts
│
├─ components/              ← عناصر المشهد، كل واحد مسؤول عن شيء واحد
│  ├─ Scene.tsx             ← يحسب الإطار مرة واحدة ويوزّعه
│  ├─ Bolt.tsx              ← الصاعقة (وجه سيان + جوانب بيضاء)
│  ├─ Lights.tsx, Studio.tsx, Dust.tsx
│  └─ Bloom.tsx             ← التوهج (حاسوب فقط)
│
└─ dev/                     ← لوحة تجربة للتطوير فقط، لا تدخل الإنتاج
```

### تدفق البيانات (اتجاه واحد)

```
scroll / pointer / الزمن
        │
        ▼
Scene.useFrame (أولوية -2)
   تنعيم المدخلات → computeFrame()  ──►  BoltFrame (رقم لكل خاصية)
        │
        ▼
Bolt / Lights / Dust / Bloom يقرؤون الإطار ويطبّقونه فقط
```

الفكرة: **القرار في مكان واحد (`motion.ts`) والتطبيق في أماكن متعددة**، فتغيير السلوك لا يمس المكوّنات.

## 3. "أريد أن أغيّر X ← أين؟"

| التعديل | الملف | الحقل |
|---|---|---|
| قوة التوهج | `config/bolt.config.ts` | `GLOW.bloom` و`BLOOM` |
| حذف التوهج نهائياً | `components/Scene.tsx` | احذف سطر `<Bloom />` |
| عدد مرات التنقل يمين/يسار | `config/bolt.config.ts` | `MOTION.horizontal.swings` |
| مدى التنقل | `config/bolt.config.ts` | `spreadDesktop` / `spreadMobile` |
| سرعة/مقدار الدوران | `config/bolt.config.ts` | `MOTION.rotation.scrollTurns` |
| الخفوت في المنتصف | `config/bolt.config.ts` | `MOTION.fade` (`depth: 1` = اختفاء كامل) |
| الألوان | `config/bolt.config.ts` | `COLORS` |
| شكل الصاعقة | `config/bolt.config.ts` | `BOLT_POINTS` |
| الحجم على الهاتف | `config/bolt.config.ts` | `MOTION.scale.mobile` |
| تشغيل/إيقاف حركة | عند الاستخدام | `<HeroBolt features={{ float: false }} />` |
| منطق حركة جديد | `lib/motion.ts` ثم أضف اختباراً | |
| إضافة الشعار كاملاً (المثمّن) | `components/` ملف جديد `Badge.tsx` ثم أضفه في `Scene.tsx` | |

## 4. التكامل في موقعك

```tsx
// Home.tsx
import { HeroBolt } from '@/features/hero-bolt';

export function Home() {
  return (
    <>
      <HeroBolt />                       {/* طبقة ثابتة خلف الصفحة (z-index: 0) */}
      <main style={{ position: 'relative', zIndex: 1 }}>
        {/* أقسام الصفحة: اجعل خلفياتها شفافة ليظهر ما خلفها */}
      </main>
    </>
  );
}
```

الخطوات:
1. `npm i three @react-three/fiber` و`npm i -D @types/three`.
2. انسخ المجلد `src/features/hero-bolt` كما هو (بدون `dev/` إن لم تحتجه).
3. إن لم يكن عندك alias `@/` فاستبدله بمسار نسبي.
4. تأكد أن خلفية الأقسام شفافة، وأن لون خلفية الصفحة قريب من `COLORS.background` (أو غيّره).

### Next.js (App Router)
الكود يستخدم `window` فلا يُرسم على الخادم. استخدم:
```tsx
'use client';
import dynamic from 'next/dynamic';
const HeroBolt = dynamic(() => import('@/features/hero-bolt/HeroBolt'), { ssr: false });
```

## 5. الهاتف والأداء

- **كشف تلقائي**: لمس (`pointer: coarse`) أو عرض أقل من 768 ⇒ وضع الهاتف. ويمكن فرضه بـ `quality="mobile"`.
- **وضع الهاتف**: بدون Bloom، و`dpr` حتى 1.5، والصاعقة أصغر ومداها الأفقي أقصر، وتبتعد الكاميرا في الشاشات الطولية.
- **تحميل كسول**: three في ملف منفصل (حوالي 240KB مضغوطاً) يُحمّل بعد رسم الصفحة.
- **السكرول بلا إعادة رسم React**: القيم في `ref` وتُقرأ داخل حلقة الرسم.
- **التنعيم مستقل عن معدل الإطارات** (60Hz و120Hz يعطيان نفس الإحساس).
- **تقليل الحركة**: إذا فعّله المستخدم في نظامه تتوقف الحركات (`respectReducedMotion`).
- **بدون WebGL**: يُعرض `fallback` (مثلاً صورة ثابتة للشعار) بدل شاشة فارغة.
- لإصدارات مختلفة لكل جهاز: مرّر `quality` و`features` مختلفين، أو أضف إعدادات جاهزة في `config/` (مثل `presets.ts`).

## 6. الاختبار والتحقق

- `npm test` ⇒ اختبارات الحركة (التنقل أفقياً، الخفوت، حدود التوهج، إيقاف الحركات).
- `npm run build` ⇒ فحص TypeScript + بناء الإنتاج.
- `npm run dev` ⇒ صفحة تجريبية مع لوحة تحكم لتجربة كل حركة.

ما تحقّقت منه فعلياً: نجح فحص TypeScript والاختبارات والبناء، وظهرت الصاعقة في Chrome بدون واجهة (برسم برمجي) يساراً في البداية ثم يميناً عند ثلث الصفحة.
ما لم أختبره: الأداء على أجهزة حقيقية، وiOS/Android، وشكل التوهج على شاشتك. جرّب الهاتف عندك قبل الاعتماد.

## 7. ملاحظات وقيود

- عند نهاية الصفحة تكون الصاعقة قريبة من وضع "الحافة" (تظهر رفيعة)، لأن الدوران الكلي 3.2π كما في النموذج. لتغييره عدّل `scrollTurns`.
- الخلفية جزء من المشهد (`COLORS.background`) لأن Bloom مع الخلفية الشفافة يعطي حواف غير نظيفة. إن أردت خلفية شفافة فنحتاج معالجة إضافية.
- المادة شفافة (`transparent`) فقد تظهر ترتيبات رسم غريبة في بعض الزوايا. إن لاحظتها أخبرني.

## 8. خطوات التنفيذ المقترحة

- [ ] تثبيت الحزم ونسخ مجلد الميزة
- [ ] وضع `<HeroBolt />` في Home وتجربته على الحاسوب
- [ ] تجربته على هاتف حقيقي وضبط `spreadMobile` و`scale.mobile`
- [ ] إضافة `fallback` (صورة الشعار) لحالة عدم دعم WebGL
- [ ] قياس الأداء (Lighthouse + FPS على هاتف متوسط)
- [ ] لاحقاً: إضافة الشعار كاملاً (المثمّن + حافة النيون)
