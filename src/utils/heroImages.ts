import { getImage } from 'astro:assets';
import heroDrFabio from '../assets/images/hero-dr-fabio.webp';
import bgDiferenciais from '../assets/images/bg-diferenciais.webp';

export async function getOptimizedHeroImages() {
  const [desktop, mobile] = await Promise.all([
    getImage({
      src: heroDrFabio,
      width: 1536,
      format: 'webp',
      quality: 75,
    }),
    getImage({
      src: heroDrFabio,
      width: 768,
      format: 'webp',
      quality: 72,
    }),
  ]);

  return { desktop, mobile };
}

export async function getOptimizedBannerBg() {
  const [desktop, mobile] = await Promise.all([
    getImage({
      src: bgDiferenciais,
      width: 1440,
      format: 'webp',
      quality: 68,
    }),
    getImage({
      src: bgDiferenciais,
      width: 768,
      format: 'webp',
      quality: 65,
    }),
  ]);

  return { desktop, mobile };
}
