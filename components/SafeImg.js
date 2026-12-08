'use client';
// @purpose next/image wrapper that removes itself if the image fails, so the drawn art behind it shows.
import Image from 'next/image';
import { useState } from 'react';

export default function SafeImg(props) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  // eslint-disable-next-line jsx-a11y/alt-text
  return <Image {...props} onError={() => setFailed(true)} />;
}
