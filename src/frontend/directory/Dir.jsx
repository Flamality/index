import React, { useEffect, useState } from "react";
import styles from "./Dir.module.css";

function ImageFile({ file, src }) {
  const [imageDem, setImageDem] = useState("0x0");

  return (
    <div className={styles.file}>
      <a href={src}>{file}</a>
      <div className={styles.preview}>
        <img
          src={src}
          alt={file}
          className={styles.preview_image}
          onLoad={(e) => {
            setImageDem(`${e.target.naturalWidth}x${e.target.naturalHeight}`);
          }}
        />
        <p>{imageDem}</p>
      </div>
    </div>
  );
}

export default function Dir() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch("/images/index.json")
      .then((res) => res.json())
      .then(setImages)
      .catch(console.error);
  }, []);

  if (!images.files) {
    return <div className={styles.container}>Loading...</div>;
  }

  return (
    <div className={styles.container}>
      {images.files.map((file) => (
        <ImageFile key={file} file={file} src={`/images/${file}`} />
      ))}

      <hr />

      {images.resFolders.res.map((res) =>
        images.resFolders.files.map((file) => (
          <ImageFile
            key={`${res}-${file}`}
            file={`${res}/${file}`}
            src={`/images/${res}/${file}`}
          />
        )),
      )}
    </div>
  );
}
