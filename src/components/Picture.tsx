type Props = {
  webp: string
  jpg: string
  alt: string
  width: number
  height: number
  className?: string
  loading?: 'eager' | 'lazy'
  fetchPriority?: 'high' | 'low' | 'auto'
}

export function Picture({
  webp,
  jpg,
  alt,
  width,
  height,
  className,
  loading = 'lazy',
  fetchPriority = 'auto',
}: Props) {
  return (
    <picture className="contents">
      <source srcSet={webp} type="image/webp" />
      <img
        src={jpg}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        className={className}
      />
    </picture>
  )
}
