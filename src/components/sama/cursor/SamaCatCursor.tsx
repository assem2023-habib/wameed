import { useRef } from "react";

import { useCatCursor } from "./useCatCursor";

/** رأس القطة كما في حزمة المرجع: أذنان، رأس، عينان، خدّان، أنف، فم، وشوارب. */
export function SamaCatCursor() {
  const cursor = useRef<HTMLDivElement>(null);
  useCatCursor(cursor);

  return (
    <div className="sc" ref={cursor} aria-hidden="true">
      <div className="sc-body">
        <div className="sc-pose">
          <svg viewBox="0 0 48 48" width="40" height="40">
            <g className="sc-ear sc-ear-l">
              <polygon points="7,22 9,4 22,11" />
              <polygon className="sc-inner" points="11,17 11.5,9 17,12.5" />
            </g>
            <g className="sc-ear sc-ear-r">
              <polygon points="41,22 39,4 26,11" />
              <polygon className="sc-inner" points="37,17 36.5,9 31,12.5" />
            </g>
            <ellipse className="sc-head" cx="24" cy="27" rx="17" ry="14" />
            <g className="sc-eye">
              <ellipse className="sc-iris" cx="17" cy="25" rx="3.4" ry="4" />
              <ellipse className="sc-pupil" cx="17" cy="25" rx="1.5" ry="2.8" />
              <circle cx="18.2" cy="23.4" r=".9" fill="#fff" />
            </g>
            <g className="sc-eye">
              <ellipse className="sc-iris" cx="31" cy="25" rx="3.4" ry="4" />
              <ellipse className="sc-pupil" cx="31" cy="25" rx="1.5" ry="2.8" />
              <circle cx="32.2" cy="23.4" r=".9" fill="#fff" />
            </g>
            <ellipse className="sc-blush" cx="11.5" cy="31" rx="2.6" ry="1.5" />
            <ellipse className="sc-blush" cx="36.5" cy="31" rx="2.6" ry="1.5" />
            <path className="sc-nose" d="M22 29.6h4L24 32z" />
            <path className="sc-mouth" d="M24 32v1.2M24 33.2q-2.2 2.4-4.4.6M24 33.2q2.2 2.4 4.4.6" />
            <path className="sc-wh" d="M9 29L1.5 27M9 32L1.5 33.5M39 29l7.5-2M39 32l7.5 1.5" />
          </svg>
        </div>
      </div>
      <i className="sc-z">z</i>
      <i className="sc-z sc-z2">z</i>
    </div>
  );
}
