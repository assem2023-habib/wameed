/**
 * مثال استخدام: الصفحة الرئيسية مع HeroBolt خلف المحتوى.
 * في مشروعك الحقيقي انسخ فقط سطر <HeroBolt /> وضعه في Home.
 */
import { useState } from 'react';
import { DEFAULT_FEATURES, HeroBolt, type BoltFeatures, type QualityMode } from '@/features/hero-bolt';
import { BoltDevPanel } from '@/features/hero-bolt/dev/BoltDevPanel';

export function App() {
  const [features, setFeatures] = useState<BoltFeatures>(DEFAULT_FEATURES);
  const [quality, setQuality] = useState<QualityMode>('auto');

  return (
    <>
      <HeroBolt features={features} quality={quality} />
      {import.meta.env.DEV && (
        <BoltDevPanel features={features} onFeatures={setFeatures} quality={quality} onQuality={setQuality} />
      )}

      <main className="page">
        <section>
          <h1>
            أول <span className="cyan">قسم</span> في الصفحة الرئيسية
          </h1>
          <p>الصاعقة خلف المحتوى، تتنقل يميناً ويساراً وتلتفّ أثناء النزول.</p>
        </section>
        <section className="end">
          <h2>القسم الثاني</h2>
          <p>تخفت الصاعقة قليلاً في المنتصف حتى لا تغطي النص.</p>
        </section>
        <section>
          <h2>القسم الثالث</h2>
          <p>محتوى عادي.</p>
        </section>
        <section className="end">
          <h2>القسم الأخير</h2>
          <p>تعود للوضوح الكامل قرب النهاية.</p>
        </section>
      </main>
    </>
  );
}
