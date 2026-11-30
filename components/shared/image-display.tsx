'use client';
import { CldImage, type CldImageProps } from 'next-cloudinary';
import { useState } from 'react';

export function ImageDisplay(props: CldImageProps) {
  const [error, setError] = useState(false);
  if (!props.src) return <p>No image</p>;
  if (error) return <p>Failed to load</p>;
  return <CldImage {...props} onError={() => setError(true)} />;
}
