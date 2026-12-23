import type { CSSProperties } from 'react';
import { SP_ASSETS } from '../assets/sp';
import { ISLE_BLOCKS } from '../data/sections';
import { getScratchBlockGeometry } from '../utils/scratchBlock';

export function IslesSection() {
  return (
    <section
      className="scene isles"
      id="isles"
      style={{ backgroundImage: `url(${SP_ASSETS.finish})` }}
    >
      <header>
        <h2>Ұшатын аралдар</h2>
        <p>Әр арал зерттеудің бір бөліміне апарады.</p>
      </header>

      <div
        className="isle main"
        style={
          {
            '--x': '18%',
            '--y': '36%',
            '--s': 'min(36vw,540px)',
            '--t': '9s',
          } as CSSProperties
        }
      >
        <img src={SP_ASSETS.castleIsle} alt="Қамал аралы" />
      </div>

      <div
        className="isle a"
        style={
          {
            '--x': '2%',
            '--y': '68%',
            '--s': '19vw',
            '--t': '7s',
          } as CSSProperties
        }
      >
        <img src={SP_ASSETS.totem} alt="Блок тотемі аралы" />
      </div>

      <div
        className="isle b back"
        style={
          {
            '--x': '55%',
            '--y': '14%',
            '--s': '15vw',
            '--t': '11s',
          } as CSSProperties
        }
      >
        <img src={SP_ASSETS.digital} alt="Цифрлық арал" />
      </div>

      {ISLE_BLOCKS.map((blk, i) => {
        const g = getScratchBlockGeometry(blk.shape, blk.category, blk.text);
        return (
          <div
            key={blk.text}
            className={`block ${blk.className ?? ''}`}
            style={
              {
                '--x': `${blk.x}%`,
                '--y': `${blk.y}%`,
                '--s': g.width * blk.scale,
                '--r': `${blk.rotate}deg`,
                '--d': blk.depth,
                '--t': `${6 + (i % 4)}s`,
                animationDelay: `-${i}s`,
              } as CSSProperties
            }
          >
            <svg viewBox={g.viewBox} role="img" aria-label={g.label}>
              <path d={g.path} fill={g.fill} transform="translate(0 7)" />
              <path d={g.path} fill="#0004" transform="translate(0 7)" />
              <path d={g.path} fill={g.fill} />
              <path d={g.path} fill="url(#gloss)" stroke="#fff9" strokeWidth="1.5" />
              <text x={g.textX} y={g.textY}>
                {g.label}
              </text>
            </svg>
          </div>
        );
      })}
    </section>
  );
}
