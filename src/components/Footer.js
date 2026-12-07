import React from 'react';

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div>
          <h3>To-Do App</h3>
          <p>Gérez vos tâches facilement
            avec style et simplicité.
          </p>
        </div>

        <div>
          <h3>Liens utiles</h3>
          <p>Accueil</p>
          <p>À propos</p>
          <p>Contact</p>
        </div>

        <div>
          <h3>Ressources</h3>
          <p>Documentation</p>
          <p>FAQ</p>
          <p>Blog</p>
        </div>

        <div>
          <h3>Suivez-nous</h3>
          <p>GitHub</p>
          <p>LinkedIn</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 To-Do App. Tous droits réservés.</p>
      </div>

    </footer>
  );
}

export default Footer;