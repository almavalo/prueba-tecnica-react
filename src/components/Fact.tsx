import React, { useEffect, useState } from "react";
import { ImageFact } from "./ImageFact";

interface CatFactResponse {
  fact: string;
}

export const Fact = () => {
  const [catFact, setCatFact] = useState<CatFactResponse | null>(null);

  useEffect(() => {
    const getCatFact = async () => {
      try {
        const response = await fetch(`https://catfact.ninja/fact`);
        const data: CatFactResponse = await response.json();
        setCatFact(data);
      } catch (error) {
        console.error(error);
      }
    };
    getCatFact();
  }, []);

  return (
    <>
      {catFact ? <h3>{catFact.fact}</h3> : <h5>...Cargando</h5>}
      <ImageFact fact={catFact ? catFact.fact : ""} />
    </>
  );
};
