import { useParams } from "react-router"; // permet de récupérer les paramètres présents dans l'URL
import { useState, useEffect } from "react";
import Slideshow from "../components/Slideshow";
import Collapse from "../components/Collapse";
import NotFound from "./NotFound";
import star from "../assets/star.png";

function Housing() {
  const { id } = useParams();
  const [logement, setLogement] = useState(null);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8080/api/properties/${id}`)
      .then((response) => {
        if (!response.ok) {
          setErreur(response.status);
          throw new Error(`Erreur HTTP : ${response.status}`);
        }

        return response.json();
      })
      .then((data) => setLogement(data))
      .catch((error) => {
        console.error("Erreur API :", error);
      });
  }, [id]);

  console.log(logement);

  if (erreur === 404) {
    return <NotFound />;
  }

  return (
    <main>
      {logement && <Slideshow pictures={logement.pictures} />}

      {logement && (
        <div className="housing-details">
          <div className="housing-info">
            <h1>{logement.title}</h1>
            <p>{logement.location}</p>

            <div className="housing-tags">
              {logement.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>

          <div className="housing-owner">
            <div className="housing-host">
              <p>{logement.host.name}</p>
              <img
                src={logement.host.picture}
                alt={`Photo de ${logement.host.name}`}
              />
            </div>

            <div className="housing-rating">
              {Array.from({ length: 5 }, (_, index) => (
                //Créer un tableau jusqu'à 5, index va de 0 à 4
                <img
                  key={index}
                  src={star}
                  alt=""
                  className={
                    index < Number(logement.rating) // Number convertit une valeur en nombre
                      ? "star-active"
                      : "star-inactive"
                  }
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {logement && (
        <div className="housing-collapses">
          <Collapse title="Description" content={logement.description} />

          <Collapse
            title="Équipements"
            content={logement.equipments.join("\n")} // join("\n") permet de passer à la ligne après chaque élément
          />
        </div>
      )}
    </main>
  );
}

export default Housing;
