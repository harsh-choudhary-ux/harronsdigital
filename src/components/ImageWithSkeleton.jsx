import { useState, useRef, useLayoutEffect } from 'react'
import './ImageWithSkeleton.css'

/**
 * Renders an <img> with a matching-dimension shimmer skeleton loader.
 * If the image is still loading or fails to load (onError), the skeleton
 * remains visible at the exact dimensions without showing a broken icon.
 */
const ImageWithSkeleton = ({
  src,
  alt = '',
  className = '',
  wrapperClassName = '',
  style,
  wrapperStyle,
  onLoad,
  onError,
  ...imgProps
}) => {
  const imgRef = useRef(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'loaded' | 'error'

  useLayoutEffect(() => {
    const el = imgRef.current
    if (el && el.complete) {
      if (el.naturalWidth > 0) {
        setStatus('loaded')
      } else {
        setStatus('error')
      }
    } else {
      setStatus('loading')
    }
  }, [src])

  const handleLoad = (e) => {
    setStatus('loaded')
    if (onLoad) onLoad(e)
  }

  const handleError = (e) => {
    setStatus('error')
    if (onError) onError(e)
  }

  return (
    <span
      className={`img-skel-wrap ${status === 'loaded' ? 'is-loaded' : 'is-loading'} ${wrapperClassName}`}
      style={wrapperStyle}
    >
      {status !== 'loaded' && <span className="img-skel-shimmer" aria-hidden="true" />}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={`img-skel-img ${status === 'loaded' ? 'is-loaded' : 'is-hidden'} ${className}`}
        style={style}
        onLoad={handleLoad}
        onError={handleError}
        {...imgProps}
      />
    </span>
  )
}

export default ImageWithSkeleton
