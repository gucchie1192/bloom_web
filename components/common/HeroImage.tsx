import Image from 'next/image';
import media from '@/data/media.json';
export default function HeroImage() {
  const sizes = '(min-width: 1440px) 735px, (min-width: 1024px) calc(52vw - 32px), (min-width: 640px) calc(100vw - 64px), calc(100vw - 48px)';
  const srcSet = (format: string) => media.hero.variants.filter(v => v.format === format).map(v => `${v.path} ${v.width}w`).join(', ');
  return <picture>
    <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
    <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
    <Image src={media.hero.variants.find(v => v.format === 'webp' && v.width === 1536)!.path} unoptimized alt="屋外で笑顔で交流する学生たち" width={1536} height={1024} loading="eager" fetchPriority="high" className="aspect-[3/2] h-auto w-full object-cover object-center" />
  </picture>;
}
