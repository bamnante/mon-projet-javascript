import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function DetailRecette() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recette, setRecette] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const abortController = new AbortController();

    const fetchRecette = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`http://localhost:4000/recettes/${id}`, {
          signal: abortController.signal,
        });

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error('Recette non trouvée');
          }
          throw new Error(`Erreur HTTP : ${response.status}`);
        }

        const data = await response.json();
        setRecette(data);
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

    fetchRecette();

    return () => {
      abortController.abort();
    };
  }, [id]);

  if (loading) {
    return (
      <div className="container">
        <div className="loading" id="loading-indicator">
          <div className="loading__spinner"></div>
          <p className="loading__text">Magie culinaire en cours...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="not-found" id="recipe-not-found">
          <p className="not-found__icon">🍳</p>
          <h2 className="not-found__title">Recette Introuvable</h2>
          <p className="not-found__text">{error}</p>
          <button
            className="not-found__link"
            onClick={() => navigate('/')}
          >
            ← Retour aux délices
          </button>
        </div>
      </div>
    );
  }

  if (!recette) return null;

  // Séparer les ingrédients par les virgules
  const ingredientsList = recette.ingredients
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);

  return (
    <div className="container detail-page">
      <button
        className="detail-page__back"
        onClick={() => navigate('/')}
        id="back-button"
      >
        ← Retour aux recettes
      </button>

      <div className="detail-page__grid">
        {/* Colonne Principale: Titre, Image, Instructions */}
        <div className="detail-page__content">
          <div className="detail-page__hero-container">
            {recette.imageUrl && (
              <img
                className="detail-page__hero"
                src={recette.imageUrl}
                alt={recette.titre}
                id="recipe-hero-image"
              />
            )}
            <div className="detail-page__hero-overlay">
              <div className="detail-page__meta-badge">
                {recette.categorie && (
                  <span className="recipe-card__badge" style={{ position: 'static' }}>
                    {recette.categorie}
                  </span>
                )}
                {recette.temps && (
                  <span className="recipe-card__badge recipe-card__badge--time" style={{ position: 'static' }}>
                    ⏱️ {recette.temps}
                  </span>
                )}
              </div>
              <h1 className="detail-page__title" id="recipe-title">
                {recette.titre}
              </h1>
            </div>
          </div>

          <div className="detail-page__section">
            <h2 className="detail-page__section-title">
              👨‍🍳 Préparation
            </h2>
            <div className="detail-page__instructions" id="recipe-instructions">
              {recette.instructions}
            </div>
          </div>
        </div>

        {/* Colonne Latérale: Ingrédients */}
        <div className="detail-page__section">
          <h2 className="detail-page__section-title">
            🛒 Ingrédients
          </h2>
          <div className="detail-page__ingredients" id="recipe-ingredients">
            {ingredientsList.map((ingredient, index) => (
              <div key={index} className="detail-page__ingredient-item">
                {ingredient}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetailRecette;
