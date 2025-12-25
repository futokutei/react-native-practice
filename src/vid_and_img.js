import React, { useState, useEffect } from "react";
import localImage from "./assets/test_photo.jpg"; // внутрішнє зображення

function MediaPage() {
  const [dynamicImage, setDynamicImage] = useState(null);

  useEffect(() => {
    import("./assets/test_photo.jpg")
      .then((img) => setDynamicImage(img.default))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>Зображення і відео</h1>
      <div>
        <h2>Внутрішнє зображення</h2>
        <img src={localImage} alt="Внутрішнє" width="300" />
      </div>
      <div>
        <h2>Зовнішнє зображення</h2>
        <img
          src="https://opensource.fb.com/img/projects/react.jpg"
          alt="Зовнішнє"
          width="300"
        />
      </div>
      <div>
        <h2>Динамічне зображення</h2>
        {dynamicImage ? (
          <img src={dynamicImage} alt="Динамічне" width="300" />
        ) : (
          <p>Завантаження...</p>
        )}
      </div>
      <div>
        <h2>Відео</h2>
        <iframe
          width="560"
          height="315"
          src="https://www.youtube.com/watch?v=fhBA6ynorvc"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

export default MediaPage;