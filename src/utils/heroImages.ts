import { getImage } from 'astro:assets';
import heroDrFabio from '../assets/images/hero-dr-fabio.webp';
import bgDiferenciais from '../assets/images/bg-diferenciais.webp';
import drFabioAvatar from '../assets/images/dr-fabio-avatar.webp';

export async function getOptimizedHeroImages() {
  const [desktop, mobile] = await Promise.all([
    getImage({
      src: heroDrFabio,
      width: 1280,
      format: 'webp',
      quality: 66,
    }),
    getImage({
      src: heroDrFabio,
      width: 828,
      format: 'webp',
      quality: 64,
    }),
  ]);

  return { desktop, mobile };
}

export async function getOptimizedBannerBg() {
  const [desktop, mobile] = await Promise.all([
    getImage({
      src: bgDiferenciais,
      width: 1280,
      format: 'webp',
      quality: 58,
    }),
    getImage({
      src: bgDiferenciais,
      width: 768,
      format: 'webp',
      quality: 55,
    }),
  ]);

  return { desktop, mobile };
}

export async function getOptimizedAvatar() {
  return getImage({
    src: drFabioAvatar,
    width: 240,
    format: 'webp',
    quality: 66,
  });
}
