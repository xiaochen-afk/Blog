import type { CSSProperties } from 'react';

interface ParticleConfig {
  id: number;
  kind: 'petal' | 'spark';
  x: string;
  size: string;
  duration: string;
  delay: string;
  driftMid: string;
  driftEnd: string;
  rotMid: string;
  rotEnd: string;
  maxOpacity: number;
}

// 18 个参数错落的暮霞花瓣与暖金微光星火，顺着画面晚风轻轻斜向右下方飘落
const PARTICLES: ParticleConfig[] = [
  { id: 1, kind: 'petal', x: '6%', size: '11px', duration: '15s', delay: '-2s', driftMid: '36px', driftEnd: '84px', rotMid: '150deg', rotEnd: '330deg', maxOpacity: 0.62 },
  { id: 2, kind: 'spark', x: '13%', size: '5px', duration: '12s', delay: '-7s', driftMid: '42px', driftEnd: '96px', rotMid: '0deg', rotEnd: '0deg', maxOpacity: 0.72 },
  { id: 3, kind: 'petal', x: '19%', size: '9px', duration: '18s', delay: '-11s', driftMid: '28px', driftEnd: '70px', rotMid: '180deg', rotEnd: '360deg', maxOpacity: 0.5 },
  { id: 4, kind: 'spark', x: '26%', size: '4px', duration: '11s', delay: '-4s', driftMid: '48px', driftEnd: '110px', rotMid: '0deg', rotEnd: '0deg', maxOpacity: 0.65 },
  { id: 5, kind: 'petal', x: '33%', size: '12px', duration: '16s', delay: '-9s', driftMid: '34px', driftEnd: '82px', rotMid: '130deg', rotEnd: '295deg', maxOpacity: 0.58 },
  { id: 6, kind: 'spark', x: '39%', size: '6px', duration: '13s', delay: '-1s', driftMid: '52px', driftEnd: '118px', rotMid: '0deg', rotEnd: '0deg', maxOpacity: 0.75 },
  { id: 7, kind: 'petal', x: '46%', size: '10px', duration: '19s', delay: '-14s', driftMid: '30px', driftEnd: '74px', rotMid: '165deg', rotEnd: '345deg', maxOpacity: 0.52 },
  { id: 8, kind: 'spark', x: '52%', size: '5px', duration: '12.5s', delay: '-6s', driftMid: '44px', driftEnd: '104px', rotMid: '0deg', rotEnd: '0deg', maxOpacity: 0.68 },
  { id: 9, kind: 'petal', x: '58%', size: '11px', duration: '17s', delay: '-3s', driftMid: '38px', driftEnd: '88px', rotMid: '140deg', rotEnd: '315deg', maxOpacity: 0.6 },
  { id: 10, kind: 'spark', x: '64%', size: '4px', duration: '10.5s', delay: '-8s', driftMid: '56px', driftEnd: '122px', rotMid: '0deg', rotEnd: '0deg', maxOpacity: 0.7 },
  { id: 11, kind: 'petal', x: '71%', size: '9px', duration: '16.5s', delay: '-12s', driftMid: '32px', driftEnd: '76px', rotMid: '190deg', rotEnd: '380deg', maxOpacity: 0.54 },
  { id: 12, kind: 'spark', x: '76%', size: '6px', duration: '14s', delay: '-5s', driftMid: '46px', driftEnd: '108px', rotMid: '0deg', rotEnd: '0deg', maxOpacity: 0.76 },
  { id: 13, kind: 'petal', x: '82%', size: '12px', duration: '18.5s', delay: '-15s', driftMid: '30px', driftEnd: '78px', rotMid: '145deg', rotEnd: '320deg', maxOpacity: 0.56 },
  { id: 14, kind: 'spark', x: '88%', size: '5px', duration: '11.5s', delay: '-3.5s', driftMid: '40px', driftEnd: '92px', rotMid: '0deg', rotEnd: '0deg', maxOpacity: 0.66 },
  { id: 15, kind: 'petal', x: '93%', size: '10px', duration: '15.5s', delay: '-10s', driftMid: '26px', driftEnd: '64px', rotMid: '175deg', rotEnd: '350deg', maxOpacity: 0.52 },
  { id: 16, kind: 'petal', x: '28%', size: '8px', duration: '20s', delay: '-16s', driftMid: '40px', driftEnd: '90px', rotMid: '160deg', rotEnd: '340deg', maxOpacity: 0.45 },
  { id: 17, kind: 'spark', x: '48%', size: '4.5px', duration: '13.5s', delay: '-11.5s', driftMid: '50px', driftEnd: '114px', rotMid: '0deg', rotEnd: '0deg', maxOpacity: 0.68 },
  { id: 18, kind: 'petal', x: '67%', size: '10px', duration: '17.5s', delay: '-6.5s', driftMid: '34px', driftEnd: '80px', rotMid: '155deg', rotEnd: '325deg', maxOpacity: 0.55 },
];

export function FallingParticles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      {PARTICLES.map((p) => {
        const style = {
          '--x': p.x,
          '--size': p.size,
          '--duration': p.duration,
          '--delay': p.delay,
          '--drift-mid': p.driftMid,
          '--drift-end': p.driftEnd,
          '--rot-mid': p.rotMid,
          '--rot-end': p.rotEnd,
          '--max-opacity': p.maxOpacity,
        } as CSSProperties;

        return (
          <span
            key={p.id}
            style={style}
            className={`twilight-particle ${
              p.kind === 'petal' ? 'twilight-petal' : 'twilight-spark'
            }`}
          />
        );
      })}
    </div>
  );
}
