import React from 'react';
import {
  BRAND_LOGO,
  BRAND_LOGO_AVIF_SRCSET,
  BRAND_LOGO_SRCSET,
  getResponsiveAvifSrcSet,
  getResponsiveSrcSet,
} from '../../data/images';

interface ResponsivePictureProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  sizes?: string;
  fetchPriority?: 'high' | 'low' | 'auto';
}

export const ResponsivePicture: React.FC<ResponsivePictureProps> = ({
  src,
  alt,
  sizes,
  fetchPriority,
  ...imgProps
}) => {
  const isLogo = src === BRAND_LOGO;
  const avifSrcSet = isLogo ? BRAND_LOGO_AVIF_SRCSET : getResponsiveAvifSrcSet(src);
  const webpSrcSet = isLogo ? BRAND_LOGO_SRCSET : getResponsiveSrcSet(src);

  return (
    <picture className="contents">
      {avifSrcSet && <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />}
      <img
        src={src}
        srcSet={webpSrcSet}
        sizes={sizes}
        alt={alt}
        {...(fetchPriority ? { fetchPriority } : {})}
        {...imgProps}
      />
    </picture>
  );
};
