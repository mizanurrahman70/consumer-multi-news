import Image from "next/image";

/** next/image for a CMS image with a bundled fallback (logos, banners). */
export function CmsImage({ image, fallback, alt, fill, ...props }) {
  if (!image) return <Image src={fallback} alt={alt} fill={fill} {...props} />;
  if (fill || !image.width || !image.height) {
    return <Image src={image.url} alt={image.alt || alt} fill={fill ?? true} {...props} />;
  }
  return <Image src={image.url} alt={image.alt || alt} width={image.width} height={image.height} {...props} />;
}
