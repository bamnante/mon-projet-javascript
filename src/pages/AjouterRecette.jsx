import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AjouterRecette() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    titre: '',
    ingredients: '',
    instructions: '',
    imageUrl: '',
    temps: '',
    categorie: 'Plat',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const validate = () => {
    const newErrors = {};

    if (!formData.titre.trim()) {
      newErrors.titre = 'Le titre est obligatoire';
    }
    if (!formData.ingredients.trim()) {
      newErrors.ingredients = 'Les ingrédients sont obligatoires';
    }
    if (!formData.instructions.trim()) {
      newErrors.instructions = 'Les instructions sont obligatoires';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validate()) return;

    try {
      setLoading(true);

      const response = await fetch('http://localhost:4000/recettes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
      }

      navigate('/');
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header className="page-header">
        <h1 className="page-header__title">
          Créer un <span>Chef-d'œuvre</span>
        </h1>
        <p className="page-header__subtitle">
          Ajoutez votre recette secrète à notre collection d'élite
        </p>
      </header>

      <div className="form-page">
        <form className="form-card" onSubmit={handleSubmit} id="add-recipe-form">

          {submitError && (
            <div className="error-message" id="submit-error">
              <span className="error-message__icon">⚠️</span>
              <p>Échec de la publication : {submitError}</p>
            </div>
          )}

          <div className="form-group">
            <label className="form-group__label form-group__label--required" htmlFor="titre">
              Titre de la recette
            </label>
            <input
              type="text"
              id="titre"
              name="titre"
              className="form-group__input"
              placeholder="Ex : Poulet Tikka Masala Maison"
              value={formData.titre}
              onChange={handleChange}
            />
            {errors.titre && (
              <p className="form-group__error">{errors.titre}</p>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="form-group">
              <label className="form-group__label" htmlFor="categorie">
                Catégorie
              </label>
              <select
                id="categorie"
                name="categorie"
                className="form-group__input"
                value={formData.categorie}
                onChange={handleChange}
                style={{ appearance: 'none', backgroundPosition: 'right 15px center', backgroundImage: 'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'24\' height=\'24\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23d4af37\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'><polyline points=\'6 9 12 15 18 9\'></polyline></svg>")', backgroundRepeat: 'no-repeat' }}
              >
                <option value="Entrée">🥗 Entrée</option>
                <option value="Plat">🥘 Plat</option>
                <option value="Dessert">🍰 Dessert</option>
                <option value="Boisson">🍹 Boisson</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-group__label" htmlFor="temps">
                Temps de préparation
              </label>
              <input
                type="text"
                id="temps"
                name="temps"
                className="form-group__input"
                placeholder="Ex : 45 min, 1h15"
                value={formData.temps}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-group__label form-group__label--required" htmlFor="ingredients">
              Ingrédients (séparés par des virgules)
            </label>
            <textarea
              id="ingredients"
              name="ingredients"
              className="form-group__textarea"
              placeholder="Ex : 500g de poulet, 200ml de crème fraîche, 2 oignons..."
              value={formData.ingredients}
              onChange={handleChange}
            />
            {errors.ingredients && (
              <p className="form-group__error">{errors.ingredients}</p>
            )}
          </div>

          <div className="form-group">
            <label className="form-group__label form-group__label--required" htmlFor="instructions">
              Instructions détaillées
            </label>
            <textarea
              id="instructions"
              name="instructions"
              className="form-group__textarea"
              placeholder="1. Coupez le poulet...\n2. Faites revenir..."
              value={formData.instructions}
              onChange={handleChange}
              style={{ minHeight: '160px' }}
            />
            {errors.instructions && (
              <p className="form-group__error">{errors.instructions}</p>
            )}
          </div>

          <div className="form-group">
            <label className="form-group__label" htmlFor="imageUrl">
              URL de l'image de présentation
            </label>
            <input
              type="text"
              id="imageUrl"
              name="imageUrl"
              className="form-group__input"
              placeholder="https://images.unsplash.com/photo-..."
              value={formData.imageUrl}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="form__submit-btn"
            disabled={loading}
            id="submit-button"
          >
            {loading ? (
              <>
                <div className="loading__spinner" style={{ width: 20, height: 20, borderWidth: 2 }}></div>
                Création en cours...
              </>
            ) : (
              <>✨ Publier au Grimoire</>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AjouterRecette;
