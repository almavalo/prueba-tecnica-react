import React, { useEffect, useState } from "react";

interface imageProp {
  fact: string;
}

interface CatImgResponse {
  url: string;
}

export const ImageFact: React.FC<imageProp> = ({ fact }) => {
  const [imgCat, setImgCat] = useState<string>("");

  useEffect(() => {
    if (!fact) return;
    else {
      const newWord = fact.slice(0, 3).trim();

      const imgFact = async () => {
        try {
          const resp = await fetch(
            `https://cataas.com/cat/says/${newWord}?fontSize=50&fontColor=red&json=true`
          );
          const data: CatImgResponse = await resp.json();
          setImgCat(data.url);
        } catch (error) {
          console.error(error);
        }
      };
      imgFact();
    }
  }, [fact]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: 300,
        height: 300,
        padding: "3rem",
        margin: 'auto'
      }}
    >
      {imgCat ? (
        <img src={imgCat} alt={imgCat} />
      ) : (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          ...Cargando
        </div>
      )}
    </div>
  );
};
