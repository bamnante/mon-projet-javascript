import { useState, useEffect } from 'react';
import RecetteCard from '../components/RecetteCard';

function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-card__image skeleton-shimmer"></div>
      <div className="skeleton-card__body">
        <div className="skeleton-card__title skeleton-shimmer"></div>
        <div className="skeleton-card__text skeleton-shimmer"></div>
        <div className="skeleton-card__text skeleton-shimmer"></div>
      </div>
    </div>
  );
}

function Accueil() {
  const [recettes, setRecettes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recherche, setRecherche] = useState(''); // ← barre de recherche

  // ✅ supprimerRecette est INSIDE Accueil, elle a accès à setRecettes
  const supprimerRecette = async (id) => {
    try {
      const response = await fetch(`http://localhost:4000/recettes/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
      }

      setRecettes(recettes.filter(recette => recette.id !== id));

    } catch (err) {
      console.error("Erreur suppression :", err);
    }
  };

  useEffect(() => {
    const abortController = new AbortController();

    const fetchRecettes = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('http://localhost:4000/recettes', {
          signal: abortController.signal,
        });

        if (!response.ok) {
          throw new Error(`Erreur HTTP : ${response.status}`);
        }

        const data = await response.json();
        setRecettes(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!abortController.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchRecettes();

    return () => {
      abortController.abort();
    };
  }, []);

  // ✅ filtre les recettes selon la recherche
  const recettesFiltrees = recettes.filter(recette =>
    recette.titre.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div className="container">
      <header className="page-header">
        <h1 className="page-header__title">
          Délices <span>Mondiaux</span>
        </h1>
        <p className="page-header__subtitle">
          Découvrez des créations culinaires d'exception pour ravir vos papilles
        </p>
      </header>

      {/* ✅ Barre de recherche */}
      <input
        type="text"
        placeholder="Rechercher une recette..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
        className="search-bar"
      />

      {error && (
        <div className="error-message" id="error-message">
          <span className="error-message__icon">⚠️</span>
          <p>Impossible de récupérer le grimoire des recettes : {error}</p>
        </div>
      )}

      {loading && (
        <div className="recipes-grid" id="loading-grid">
          {[...Array(6)].map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      )}

      {!loading && !error && recettes.length === 0 && (
        <div className="not-found">
          <p className="not-found__icon">🍽️</p>
          <h2 className="not-found__title">Grimoire vide</h2>
          <p className="not-found__text">
            Aucune recette n'est disponible. Ajoutez votre touche culinaire dès aujourd'hui !
          </p>
        </div>
      )}

      {/* ✅ recettesFiltrees à la place de recettes + onSupprimer passé en prop */}
      {!loading && !error && recettes.length > 0 && (
        <div className="recipes-grid" id="recipes-grid">
          {recettesFiltrees.map((recette) => (
            <RecetteCard
              key={recette.id}
              recette={recette}
              onSupprimer={supprimerRecette}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Accueil;