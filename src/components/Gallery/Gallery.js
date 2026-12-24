import Stack from '../Stack/Stack';
import "./Gallery.css";
import React from 'react';

function Gallery() {
  const images = [
    { id: 1, img: "/pfp.webp", alt: "Badhon Biswas" },
    { id: 2, img: "/pfp.webp", alt: "Badhon Biswas" },
    { id: 3, img: "/pfp.webp", alt: "Badhon Biswas" },
    { id: 4, img: "/pfp.webp", alt: "Badhon Biswas" },
    { id: 5, img: "/pfp.webp", alt: "Badhon Biswas" }
  ];

  return (
    <div className="gallery">
     <h1>Gallery</h1>
     <div class="photos">
      <Stack className="stack" cardsData={images} />
     </div>
    </div>
  );
}

export default Gallery;