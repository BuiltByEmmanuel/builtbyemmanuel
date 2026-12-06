import React from 'react';

export const EMMANUEL_PORTRAIT_SRC = '/assets/aistudio/images__16___1__cbe1a76d.jpg';

export const AboutPortraitArtwork: React.FC = () => (
  <img
    src={EMMANUEL_PORTRAIT_SRC}
    alt="Emmanuel, Full-Stack Developer"
    referrerPolicy="no-referrer"
    className="w-full h-full object-cover object-top select-none"
  />
);
