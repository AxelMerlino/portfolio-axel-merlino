import type { ProjectImage } from '../types'

interface ProjectPictureProps {
  image: ProjectImage
  sizes: string
  className?: string
}

export function ProjectPicture({ image, sizes, className }: ProjectPictureProps) {
  const [small, large] = image.widths

  return (
    <img
      src={`${image.src}-${small}.webp`}
      srcSet={`${image.src}-${small}.webp ${small}w, ${image.src}-${large}.webp ${large}w`}
      sizes={sizes}
      width={large}
      height={image.height}
      alt={image.alt}
      loading="lazy"
      decoding="async"
      className={className}
    />
  )
}
