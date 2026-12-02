import type { BoltFeatures, QualityMode } from '../types';
import './dev-panel.css';

const LABELS: Record<keyof BoltFeatures, string> = {
  scroll: 'دوران وتنقل مع السكرول',
  fade: 'خفوت جزئي في المنتصف',
  float: 'طفو',
  pointer: 'تتبّع الماوس / اللمس',
  pulse: 'توهج نابض',
  spin: 'دوران تلقائي',
};

interface Props {
  features: BoltFeatures;
  onFeatures: (next: BoltFeatures) => void;
  quality: QualityMode;
  onQuality: (q: QualityMode) => void;
}

/** لوحة تجربة للتطوير فقط. لا تستورِدها في صفحة الإنتاج. */
export function BoltDevPanel({ features, onFeatures, quality, onQuality }: Props) {
  return (
    <details className="bolt-dev-panel" open>
      <summary>⚡ لوحة التجربة</summary>
      {(Object.keys(LABELS) as Array<keyof BoltFeatures>).map((k) => (
        <label key={k}>
          <input
            type="checkbox"
            checked={features[k]}
            onChange={(e) => onFeatures({ ...features, [k]: e.target.checked })}
          />
          {LABELS[k]}
        </label>
      ))}
      <select value={quality} onChange={(e) => onQuality(e.target.value as QualityMode)}>
        <option value="auto">الجودة: تلقائي</option>
        <option value="desktop">الجودة: حاسوب</option>
        <option value="mobile">الجودة: هاتف</option>
      </select>
    </details>
  );
}
