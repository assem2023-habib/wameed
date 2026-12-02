# hero-bolt-pack

قسم الصاعقة ثلاثية الأبعاد لصفحة Home (React + TypeScript + three.js).
الخطة الكاملة والبنية وجدول التعديلات في **[PLAN.md](./PLAN.md)**.

```bash
npm install
npm run dev      # صفحة تجريبية مع لوحة تحكم
npm test         # اختبارات الحركة
npm run build    # فحص TypeScript + بناء الإنتاج
```

الاستخدام في موقعك:

```tsx
import { HeroBolt } from '@/features/hero-bolt';

<HeroBolt />                                   // الإعدادات الافتراضية المعتمدة
<HeroBolt features={{ float: false }} />       // إيقاف حركة
<HeroBolt quality="mobile" />                  // فرض وضع الهاتف
```

كل الأرقام والألوان في `src/features/hero-bolt/config/bolt.config.ts`.
