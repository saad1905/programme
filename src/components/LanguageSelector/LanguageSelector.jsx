import React from "react";
import "./LanguageSelector.css";
import logo from "../../assets/logo.png";
import logoAssises from "../../assets/escwa-01-01-3-removebg-preview.png";
import footerImage from "../../assets/footer.png";

const LanguageSelector = () => {
  const brochureUrls = {
    ar: "https://forum-arabe-administration-publique.s3.eu-west-2.amazonaws.com/Brochure+ESCWA+VA+V3.pdf",
    fr: "https://forum-arabe-administration-publique.s3.eu-west-2.amazonaws.com/Programme+Fr.pdf",
    en: "https://forum-arabe-administration-publique.s3.eu-west-2.amazonaws.com/Brochure+ESCWA+En+V3.pdf",
  };

  const openLink = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="page-container">
      <header className="header">
        <img src={logo} alt="Logo principal" className="app-logo-header" />

        <img
          src={logoAssises}
          alt="Logo Assises IA"
          className="assises-logo-header"
        />
      </header>

      <main className="content">
        <div className="title-with-logo">
          <h1 className="main-title">
            Programme du Troisième Forum arabe de l’Administration publique
          </h1>
        </div>

        <h2>Choisissez votre langue</h2>

        <div className="buttons" aria-label="Choix de la langue du rapport">
          <button
            type="button"
            onClick={() =>
              openLink(
                "https://forum-arabe-administration-publique.s3.eu-west-2.amazonaws.com/Agenda_Forum_AR+fin-1.pdf"
              )
            }
          >
            العربية
          </button>

          <button
            type="button"
            onClick={() =>
              openLink(
                "https://forum-arabe-administration-publique.s3.eu-west-2.amazonaws.com/Agenda_Forum_FR+-+FINAL+(1).pdf"
              )
            }
          >
            Français
          </button>

          <button
            type="button"
            onClick={() =>
              openLink(
                "https://forum-arabe-administration-publique.s3.eu-west-2.amazonaws.com/29062026+-+Agenda+-+En+final+(1).pdf"
              )
            }
          >
            English
          </button>
        </div>

        <section className="brochure-section" aria-labelledby="brochure-title">
          <h2 id="brochure-title">Brochure du forum</h2>

          <div
            className="brochure-actions"
            aria-label="Choix de la langue de la brochure"
          >
            <button type="button" onClick={() => openLink(brochureUrls.ar)}>
              العربية
            </button>

            <button type="button" onClick={() => openLink(brochureUrls.fr)}>
              Français
            </button>

            <button type="button" onClick={() => openLink(brochureUrls.en)}>
              English
            </button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <img src={footerImage} alt="" className="footer-image" />
      </footer>
    </div>
  );
};

export default LanguageSelector;
