/* ===================================
   FAVORITE DESIGN — translations.js
   FR (default) / EN toggle
   Persists via localStorage
   =================================== */

const T = {
  fr: {
    /* NAV */
    'nav.home':      'Accueil',
    'nav.services':  'Services',
    'nav.gallery':   'Galerie',
    'nav.about':     'À Propos',
    'nav.contact':   'Contact',
    'nav.cta':       'Soumission Gratuite',

    /* PAGE HERO — index */
    'home.hero.eyebrow': 'Plafonds Tendus &amp; Murs Décoratifs',
    'home.hero.h1':      'Transformez vos espaces avec des plafonds tendus <em>sur mesure</em>',
    'home.hero.desc':    'Installations premium à Montréal. Résidentiel, commercial, hôtellerie. Fini impeccable, pose rapide, résultats spectaculaires.',
    'home.hero.btn1':    'Demandez une soumission gratuite',
    'home.hero.btn2':    'Voir nos réalisations',
    'common.scroll':     'Défiler',

    /* SERVICES STRIP */
    'strip.stretch':   'Plafonds Tendus',
    'strip.led':       'Éclairage LED',
    'strip.walls':     'Murs Décoratifs',
    'strip.suspended': 'Plafonds Suspendus',
    'strip.heating':   'Chauffage Radiant',

    /* HOME — GALLERY SECTION */
    'home.gal.eyebrow': 'Nos Réalisations',
    'home.gal.h2':      'Un rendu impeccable,<br>à chaque projet',
    'home.gal.p':       'De la chambre à coucher à la grande salle de restaurant — nos plafonds tendus transforment chaque espace.',
    'home.gal.btn':     'Voir toute la galerie',

    /* HOME — TRUST STRIP */
    'trust.projects':  'Projets Réalisés',
    'trust.years':     "Années d'expérience",
    'trust.time':      "Délai moyen d'installation",
    'trust.warranty':  'Garantie produit',

    /* HOME — ABOUT PREVIEW */
    'home.about.eyebrow': 'À Propos de Nous',
    'home.about.h2':      "L'expertise du plafond tendu à Montréal",
    'home.about.p':       "Depuis plus d'une décennie, Favorite Design transforme les espaces résidentiels et commerciaux de la région montréalaise. Chaque installation est réalisée par notre équipe de techniciens certifiés, avec des matériaux de qualité supérieure.",
    'home.about.li1':     "Matériaux certifiés — résistants à l'humidité et au feu",
    'home.about.li2':     'Techniciens certifiés et assurés',
    'home.about.li3':     'Aucun délai de séchage — utilisez la pièce immédiatement',
    'home.about.li4':     'Large choix de finitions : mat, satiné, laqué, imprimé',
    'home.about.btn':     'En savoir plus',

    /* HOME — TESTIMONIALS */
    'home.testi.eyebrow': 'Témoignages',
    'home.testi.h2':      'Ce que disent nos clients',
    'home.testi.q1':      '«\u00a0Un travail absolument magnifique. L'équipe était professionnelle, rapide et le résultat a transformé complètement notre salon. Je recommande sans hésitation.\u00a0»',
    'home.testi.q2':      '«\u00a0Ils ont refait les plafonds de notre restaurant. Le résultat est spectaculaire — nos clients font des commentaires à chaque visite. Excellent rapport qualité-prix.\u00a0»',
    'home.testi.q3':      '«\u00a0Très satisfait de l'installation dans notre salle de réception. Ponctuel, propre et le fini est impeccable. On les rappellera certainement pour d'autres pièces.\u00a0»',

    /* HOME — CTA */
    'home.cta.eyebrow': 'Prêt à transformer votre espace?',
    'home.cta.h2':      "Obtenez votre soumission gratuite dès aujourd'hui",
    'home.cta.p':       'Nous intervenons à Montréal, Laval, Longueuil, Brossard, Rive-Nord et Rive-Sud. Délai de réponse sous 24 heures.',
    'home.cta.btn1':    'Demander une soumission',
    'home.cta.btn2':    '📞 514-665-4452',

    /* FOOTER */
    'footer.nav.title':      'Navigation',
    'footer.services.title': 'Services',
    'footer.contact.title':  'Contact',

    /* SERVICES PAGE */
    'serv.page.eyebrow': 'Ce que nous faisons',
    'serv.page.h1':      'Nos Services',
    'serv.page.p':       'Des solutions haut de gamme pour sublimer chaque espace — résidentiel ou commercial.',
    'serv.process.eyebrow': 'Notre Processus',
    'serv.process.h2':   'Simple, rapide, impeccable',
    'serv.process.s1.h': '01 — Consultation gratuite',
    'serv.process.s1.p': 'Nous venons chez vous ou vous rejoignons par vidéo pour évaluer votre espace et discuter de vos besoins.',
    'serv.process.s2.h': '02 — Soumission détaillée',
    'serv.process.s2.p': 'Vous recevez un devis transparent sous 24h, avec les options de finition et les délais de réalisation.',
    'serv.process.s3.h': '03 — Installation rapide',
    'serv.process.s3.p': 'Nos techniciens installent en 1 à 2 jours selon la superficie. Chantier propre, sans poussière excessive.',
    'serv.process.s4.h': '04 — Livraison &amp; Garantie',
    'serv.process.s4.p': 'Inspection finale avec vous. Garantie produit de 10 ans. Service après-vente disponible.',
    'serv.cta.eyebrow': 'Commencez votre projet',
    'serv.cta.h2':      'Recevez votre soumission gratuite',
    'serv.cta.p':       'Nous répondons dans les 24 heures. Aucun engagement requis.',

    /* GALLERY PAGE */
    'gal.page.eyebrow': 'Nos Réalisations',
    'gal.page.h1':      'Galerie',
    'gal.page.p':       'Parcourez nos projets résidentiels et commerciaux à travers le Grand Montréal.',
    'filter.all':         'Tous les projets',
    'filter.residential': 'Résidentiel',
    'filter.commercial':  'Commercial',
    'filter.led':         'Éclairage LED',
    'filter.wall':        'Murs Décoratifs',
    'gal.cta.eyebrow': 'Votre projet, notre expertise',
    'gal.cta.h2':      'Vous avez un projet en tête?',
    'gal.cta.p':       'Contactez-nous pour une consultation gratuite. Nous vous aidons à choisir la finition idéale.',

    /* ABOUT PAGE */
    'about.page.eyebrow': 'Notre Histoire',
    'about.page.h1':      'À Propos de Favorite Design',
    'about.page.p':       "Plus de 12 ans d'expertise en plafonds tendus et design intérieur à Montréal.",
    'about.mission.eyebrow': 'Notre Mission',
    'about.mission.h2':      'Transformer les espaces, sublimer les intérieurs',
    'about.benefits.eyebrow': 'Pourquoi Choisir un Plafond Tendu?',
    'about.benefits.h2':      'Des avantages incomparables',
    'about.zone.eyebrow': 'Zone de Service',
    'about.zone.h2':      'Nous intervenons partout dans le Grand Montréal',
    'about.cta.eyebrow': 'Parlons de votre projet',
    'about.cta.h2':      'Une consultation gratuite, sans engagement',
    'about.cta.p':       'Nous vous accompagnons du choix de la finition jusqu\'à la livraison finale.',

    /* CONTACT PAGE */
    'contact.page.eyebrow': 'Parlons de votre projet',
    'contact.page.h1':      'Demandez une soumission gratuite',
    'contact.page.p':       'Remplissez le formulaire ci-dessous ou appelez-nous directement. Nous répondons sous 24 heures.',
    'contact.info.eyebrow': 'Nous joindre',
    'contact.info.h2':      'On est là pour vous',
    'contact.info.p':       'Que vous ayez un projet résidentiel ou commercial, notre équipe est disponible pour vous accompagner du premier appel jusqu\'à la livraison.',
    'contact.form.eyebrow': 'Soumission Gratuite',
    'contact.form.h3':      'Décrivez votre projet',
    'contact.faq.eyebrow':  'Questions fréquentes',
    'contact.faq.h2':       'Vous avez des questions?',

    /* COMMON CTAs */
    'common.cta.btn1': 'Demander une soumission',
    'common.cta.btn2': '📞 514-665-4452',
    'common.learnmore': 'En savoir plus',
    'common.viewgallery': 'Voir toute la galerie',
  },

  en: {
    /* NAV */
    'nav.home':      'Home',
    'nav.services':  'Services',
    'nav.gallery':   'Gallery',
    'nav.about':     'About',
    'nav.contact':   'Contact',
    'nav.cta':       'Free Quote',

    /* PAGE HERO — index */
    'home.hero.eyebrow': 'Stretch Ceilings &amp; Decorative Walls',
    'home.hero.h1':      'Transform your spaces with <em>custom</em> stretch ceilings',
    'home.hero.desc':    'Premium installations in Montreal. Residential, commercial, hospitality. Flawless finish, fast installation, spectacular results.',
    'home.hero.btn1':    'Request a free quote',
    'home.hero.btn2':    'See our projects',
    'common.scroll':     'Scroll',

    /* SERVICES STRIP */
    'strip.stretch':   'Stretch Ceilings',
    'strip.led':       'LED Lighting',
    'strip.walls':     'Decorative Walls',
    'strip.suspended': 'Suspended Ceilings',
    'strip.heating':   'Radiant Heating',

    /* HOME — GALLERY SECTION */
    'home.gal.eyebrow': 'Our Work',
    'home.gal.h2':      'Impeccable results,<br>on every project',
    'home.gal.p':       'From bedrooms to restaurant halls — our stretch ceilings transform every space.',
    'home.gal.btn':     'View full gallery',

    /* HOME — TRUST STRIP */
    'trust.projects':  'Completed Projects',
    'trust.years':     'Years of experience',
    'trust.time':      'Avg. installation time',
    'trust.warranty':  'Product warranty',

    /* HOME — ABOUT PREVIEW */
    'home.about.eyebrow': 'About Us',
    'home.about.h2':      'Montreal\'s stretch ceiling experts',
    'home.about.p':       'For over a decade, Favorite Design has been transforming residential and commercial spaces across the Montreal area. Every installation is completed by our team of certified technicians using premium-grade materials.',
    'home.about.li1':     'Certified materials — moisture and fire resistant',
    'home.about.li2':     'Certified and insured technicians',
    'home.about.li3':     'No drying time — use the room immediately',
    'home.about.li4':     'Wide range of finishes: matte, satin, lacquered, printed',
    'home.about.btn':     'Learn more',

    /* HOME — TESTIMONIALS */
    'home.testi.eyebrow': 'Testimonials',
    'home.testi.h2':      'What our clients say',
    'home.testi.q1':      '"Absolutely magnificent work. The team was professional, fast and the result completely transformed our living room. Highly recommended."',
    'home.testi.q2':      '"They redid the ceilings in our restaurant. The result is spectacular — our customers comment on it every visit. Excellent value for money."',
    'home.testi.q3':      '"Very satisfied with the installation in our reception hall. On time, clean work and a flawless finish. We\'ll definitely call them again."',

    /* HOME — CTA */
    'home.cta.eyebrow': 'Ready to transform your space?',
    'home.cta.h2':      'Get your free quote today',
    'home.cta.p':       'We serve Montreal, Laval, Longueuil, Brossard, North Shore and South Shore. Response within 24 hours.',
    'home.cta.btn1':    'Request a quote',
    'home.cta.btn2':    '📞 514-665-4452',

    /* FOOTER */
    'footer.nav.title':      'Navigation',
    'footer.services.title': 'Services',
    'footer.contact.title':  'Contact',

    /* SERVICES PAGE */
    'serv.page.eyebrow': 'What we do',
    'serv.page.h1':      'Our Services',
    'serv.page.p':       'Premium solutions to elevate every space — residential or commercial.',
    'serv.process.eyebrow': 'Our Process',
    'serv.process.h2':   'Simple, fast, flawless',
    'serv.process.s1.h': '01 — Free Consultation',
    'serv.process.s1.p': 'We visit your home or connect by video to assess your space and discuss your needs.',
    'serv.process.s2.h': '02 — Detailed Quote',
    'serv.process.s2.p': 'You receive a transparent quote within 24h, including finish options and timelines.',
    'serv.process.s3.h': '03 — Fast Installation',
    'serv.process.s3.p': 'Our technicians install in 1–2 days depending on size. Clean worksite, minimal dust.',
    'serv.process.s4.h': '04 — Delivery &amp; Warranty',
    'serv.process.s4.p': 'Final walkthrough with you. 10-year product warranty. After-sales service available.',
    'serv.cta.eyebrow': 'Start your project',
    'serv.cta.h2':      'Receive your free quote',
    'serv.cta.p':       'We respond within 24 hours. No commitment required.',

    /* GALLERY PAGE */
    'gal.page.eyebrow': 'Our Work',
    'gal.page.h1':      'Gallery',
    'gal.page.p':       'Browse our residential and commercial projects across Greater Montreal.',
    'filter.all':         'All projects',
    'filter.residential': 'Residential',
    'filter.commercial':  'Commercial',
    'filter.led':         'LED Lighting',
    'filter.wall':        'Decorative Walls',
    'gal.cta.eyebrow': 'Your project, our expertise',
    'gal.cta.h2':      'Have a project in mind?',
    'gal.cta.p':       'Contact us for a free consultation. We help you choose the ideal finish.',

    /* ABOUT PAGE */
    'about.page.eyebrow': 'Our Story',
    'about.page.h1':      'About Favorite Design',
    'about.page.p':       'Over 12 years of expertise in stretch ceilings and interior design in Montreal.',
    'about.mission.eyebrow': 'Our Mission',
    'about.mission.h2':      'Transforming spaces, elevating interiors',
    'about.benefits.eyebrow': 'Why Choose a Stretch Ceiling?',
    'about.benefits.h2':      'Unmatched advantages',
    'about.zone.eyebrow': 'Service Area',
    'about.zone.h2':      'We serve all of Greater Montreal',
    'about.cta.eyebrow': "Let's talk about your project",
    'about.cta.h2':      'A free consultation, no commitment',
    'about.cta.p':       'We guide you from choosing your finish all the way to final delivery.',

    /* CONTACT PAGE */
    'contact.page.eyebrow': 'Let\'s talk about your project',
    'contact.page.h1':      'Request a free quote',
    'contact.page.p':       'Fill out the form below or call us directly. We respond within 24 hours.',
    'contact.info.eyebrow': 'Get in touch',
    'contact.info.h2':      'We\'re here for you',
    'contact.info.p':       'Whether you have a residential or commercial project, our team is available to guide you from the first call to final delivery.',
    'contact.form.eyebrow': 'Free Quote',
    'contact.form.h3':      'Describe your project',
    'contact.faq.eyebrow':  'Frequently asked questions',
    'contact.faq.h2':       'Have questions?',

    /* COMMON CTAs */
    'common.cta.btn1': 'Request a quote',
    'common.cta.btn2': '📞 514-665-4452',
    'common.learnmore': 'Learn more',
    'common.viewgallery': 'View full gallery',
  }
};

/* ---- APPLY TRANSLATIONS ---- */
function applyLang(lang) {
  const t = T[lang];
  if (!t) return;

  // data-i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  // Nav links by href (no HTML change needed)
  const navMap = {
    'index.html':   'nav.home',
    'services.html':'nav.services',
    'galerie.html': 'nav.gallery',
    'a-propos.html':'nav.about',
    'contact.html': 'nav.contact',
  };
  document.querySelectorAll('.nav-links a, #mobileMenu a:not(.btn)').forEach(a => {
    const href = a.getAttribute('href');
    if (navMap[href] && t[navMap[href]]) a.textContent = t[navMap[href]];
  });
  document.querySelectorAll('.nav-cta, #mobileMenu .btn').forEach(el => {
    if (t['nav.cta']) el.textContent = t['nav.cta'];
  });

  // Footer nav links
  document.querySelectorAll('.footer-col ul a').forEach(a => {
    const href = a.getAttribute('href');
    if (navMap[href] && t[navMap[href]]) a.textContent = t[navMap[href]];
  });

  // html lang attribute
  document.documentElement.lang = lang;

  // Toggle button state
  document.querySelectorAll('.lang-opt').forEach(opt => {
    opt.classList.toggle('active', opt.dataset.lang === lang);
  });

  // Persist
  localStorage.setItem('fd-lang', lang);
}

function initLang() {
  const saved = localStorage.getItem('fd-lang') || 'fr';
  applyLang(saved);
}

// Toggle handler
document.addEventListener('DOMContentLoaded', () => {
  initLang();
  document.querySelectorAll('.lang-opt').forEach(opt => {
    opt.addEventListener('click', () => applyLang(opt.dataset.lang));
  });
});
