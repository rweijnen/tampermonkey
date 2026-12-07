// ==UserScript==
// @name         Puur van Jou - verberg Dagboek
// @namespace    https://wijkzorg.puurvanjou.nl/
// @version      1.0
// @description  Verbergt het Dagboek in het menu en op Actueel; de Planning blijft zichtbaar (op volle breedte).
// @match        https://wijkzorg.puurvanjou.nl/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const css = `
    /* Menu-item Dagboek */
    #ul_mainmenu li:has(> #menuitem_dagboek) { display: none !important; }

    /* De Dagboek-pagina zelf (mocht die toch geopend worden) */
    #maincontent_dagboek { display: none !important; }

    /* Dagboek-blok op Actueel */
    #maincontent_dashboard .col-md-8:has(#portlet_dashboard_dagboek) { display: none !important; }

    /* Planning op Actueel over de volle breedte */
    #maincontent_dashboard .col-md-4:has(#portlet_dashboard_planning) { width: 100% !important; }
  `;

  const style = document.createElement('style');
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  // Als de Dagboek-pagina toch actief wordt, terug naar Actueel.
  const terugNaarActueel = () => {
    const li = document.getElementById('menuitem_dagboek')?.closest('li');
    if (li && li.classList.contains('active')) {
      document.getElementById('menuitem_dashboard')?.click();
    }
  };
  new MutationObserver(terugNaarActueel).observe(document.documentElement, {
    subtree: true, attributes: true, attributeFilter: ['style', 'class'],
  });
})();
