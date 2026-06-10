import { Link } from 'react-router-dom';

function RecetteCard({ recette, onSupprimer }) {

  const handleSupprimer = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const confirmation = window.confirm(`Supprimer "${recette.titre}" ?`);
    if (confirmation) {
      onSupprimer(recette.id);
    }
  };

  return (
    <Link to={`/recette/${recette.id}`} className="recipe-card" id={`recipe-card-${recette.id}`}>
      <div className="recipe-card__image-wrapper">
        <img
          className="recipe-card__image"
          src={recette.imageUrl}
          alt={recette.titre}
          loading="lazy"
        />

        <div className="recipe-card__badges">
          {recette.categorie && (
            <span className="recipe-card__badge">{recette.categorie}</span>
          )}
          {recette.temps && (
            <span className="recipe-card__badge recipe-card__badge--time">
              ⏱️ {recette.temps}
            </span>
          )}
        </div>

        <div className="recipe-card__overlay">
          <span className="recipe-card__overlay-text">
            Découvrir la recette →
          </span>
        </div>
      </div>

      <div className="recipe-card__body">
        <h3 className="recipe-card__title">{recette.titre}</h3>
        <p className="recipe-card__snippet">{recette.ingredients}</p>

        <button
          onClick={handleSupprimer}
          className="recipe-card__btn-supprimer"
        >
          🗑️ Supprimer
        </button>
      </div>
    </Link>
  );
}

export default RecetteCard;