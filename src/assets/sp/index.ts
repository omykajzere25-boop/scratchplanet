import finishBg from './img_0.webp';
import catImg from './img_1.webp';
import castleIsle from './img_2.webp';
import totemIsle from './img_3.webp';
import digitalIsle from './img_4.webp';
import eduIsle from './img_5.webp';
import qamalArt from './img_6.webp';
import robotArt from './img_7.webp';
import placeholderArt from './img_8.webp';
import planetTex from './img_9.webp';

export const SP_ASSETS = {
  finish: finishBg,
  cat: catImg,
  castleIsle,
  totem: totemIsle,
  digital: digitalIsle,
  edu: eduIsle,
  qamal: qamalArt,
  robot: robotArt,
  antenna: placeholderArt,
  flag: placeholderArt,
  tex: planetTex,
} as const;

export type ArtKey = Exclude<keyof typeof SP_ASSETS, 'tex' | 'castleIsle'>;
