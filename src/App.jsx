// Importation des outils de routage de React Router
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

// Importation des composants de l'application
import Navbar from './components/Navbar';
import Accueil from './pages/Accueil';
import DetailRecette from './pages/DetailRecette';
import AjouterRecette from './pages/AjouterRecette';

/**
 * Composant NotFound (404)
 * S'affiche lorsqu'un utilisateur navigue vers une URL qui ne correspond
 * à aucune route définie dans l'application.
 */
function NotFound() {
  return (
    <div className="container">
      <div className="not-found">
        <p className="not-found__icon">🔍</p>
        <h2 className="not-found__title">Page introuvable</h2>
        <p className="not-found__text">
          La page que vous cherchez n'existe pas.
        </p>
        {/* Lien permettant de revenir à la page principale */}
        <Link to="/" className="not-found__link">
          ← Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}

/**
 * Composant principal App
 * Il enveloppe toute l'application et gère la navigation entre les différentes pages.
 */
function App() {
  return (
    // BrowserRouter permet à React Router de manipuler l'historique de navigation du navigateur
    <BrowserRouter>
      
      {/* 
        Conteneur des décorations animées en arrière-plan.
        L'attribut aria-hidden="true" indique aux lecteurs d'écran d'ignorer ces éléments
        car ils sont purement décoratifs. 
      */}
      <div className="bg-decorations" aria-hidden="true">
        {/* Chaque élément possède une classe spécifique pour gérer sa position et son délai d'animation via CSS */}
        <div className="bg-decorations__item bg-decorations__item--chef1">👨‍🍳</div>
        <div className="bg-decorations__item bg-decorations__item--pan">🍳</div>
        <div className="bg-decorations__item bg-decorations__item--bowl">🥣</div>
        <div className="bg-decorations__item bg-decorations__item--knife">🔪</div>
        <div className="bg-decorations__item bg-decorations__item--chef2">👩‍🍳</div>
        <div className="bg-decorations__item bg-decorations__item--bread">🥖</div>
        <div className="bg-decorations__item bg-decorations__item--salt">🧂</div>
        <div className="bg-decorations__item bg-decorations__item--cake">🍰</div>
        <div className="bg-decorations__item bg-decorations__item--wine">🍷</div>
        <div className="bg-decorations__item bg-decorations__item--spoon">🥄</div>
      </div>

      {/* Barre de navigation affichée en permanence sur toutes les pages */}
      <Navbar />
      
      {/* Conteneur principal où les différentes pages seront injectées en fonction de l'URL */}
      <main className="main-content">
        <Routes>
          {/* Route de la page d'accueil (liste des recettes) */}
          <Route path="/" element={<Accueil />} />
          
          {/* Route pour le formulaire de création d'une nouvelle recette */}
          <Route path="/ajouter" element={<AjouterRecette />} />
          
          {/* Route dynamique : le ":id" capture l'identifiant de la recette dans l'URL */}
          <Route path="/recette/:id" element={<DetailRecette />} />
          
          {/* Le joker "*" attrape toutes les URL qui ne correspondent pas aux routes ci-dessus */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
