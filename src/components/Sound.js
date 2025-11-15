import React, { forwardRef } from 'react';

const Sound = forwardRef(({ src, onError }, ref) => {
  return (
    <audio src={src} ref={ref} onError={onError} />
  );
});

export default Sound;
