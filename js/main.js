(function () {
  'use strict';

  var STORAGE_KEY = 'portfolio_lang';

  var dict = {
    en: {
      skip: 'Skip to content',
      nav_about: 'About', nav_skills: 'Skills', nav_projects: 'Projects',
      nav_services: 'Services', nav_contact: 'Contact',
      hero_eyebrow: 'Web Application Development (DAW) student · Madrid',
      hero_lead: 'Junior web developer building websites for local shops and restaurants. Motivated, practical and quick to learn.',
      hero_cta1: 'See my projects', hero_cta2: 'Contact me',
      hero_status: 'Looking for an FCT internship and junior or part-time web/IT roles in Spain.',
      about_title: 'About me',
      about_p1: 'I am an international student in the intensive Higher Vocational program in Web Application Development (DAW) at IES Clara del Rey in Madrid. I study markup languages, Java, server-side web development, deployment and web interface design.',
      about_p2: 'Before moving to Spain I managed a pharmacy (stock, sales, customer service and its computers). That taught me responsibility, attention to detail and how to solve real problems for real people.',
      about_p3: 'I build websites with AI assistance: I gather the requirements, write the prompts, test, correct and decide. My JavaScript level is basic: I can read and modify code. I am learning every day.',
      lang_title: 'Languages',
      lang_list: 'Arabic (native), English (C1), French (B2), Spanish (A2, improving)',
      skills_title: 'Skills',
      sk_web: 'Web', basic: 'basic', sk_resp: 'responsive design',
      sk_prog: 'Programming', sk_uni: 'university coursework',
      sk_tools: 'Tools & deployment',
      sk_it: 'IT support', sk_it_p: 'PC assembly and basic troubleshooting, hardware configuration',
      sk_soft: 'Working style', sk_soft_p: 'Customer service, inventory control, teamwork, structured problem solving',
      sk_learn: 'Currently learning', sk_learn_p: 'Java, web development, Linux, cybersecurity, Spanish',
      proj_title: 'Projects',
      proj_note: 'Built with AI assistance (Antigravity). Public repositories are demos or starters; client work stays private.',
      p1_desc: 'Ordering system with dish modifiers, kitchen display and reporting. Reusable base for restaurants.',
      p2_desc: 'E-commerce base for small clothing shops with variant stock and online checkout.',
      p3_desc: 'Bilingual landing page for a fictional bakery with live opening hours and WhatsApp orders.',
      repo_link: 'View repository', proj_all: 'See all repositories on GitHub',
      serv_title: 'Services: websites for local businesses',
      serv_1: 'Landing pages and complete websites for shops and restaurants in Madrid',
      serv_2: 'Reusable website foundations by business type (restaurants, clothing, appointment-based services)',
      serv_3: 'Custom features and simple dashboards for business owners',
      serv_4: 'Deployment on Netlify and Systeme.io',
      serv_5: 'Post-sale support for changes and maintenance',
      serv_price: 'Custom pricing based on project requirements. Quotes available on request.',
      contact_title: 'Contact',
      contact_p: 'The best way to reach me is LinkedIn or GitHub.'
    },
    es: {
      skip: 'Saltar al contenido',
      nav_about: 'Sobre mí', nav_skills: 'Habilidades', nav_projects: 'Proyectos',
      nav_services: 'Servicios', nav_contact: 'Contacto',
      hero_eyebrow: 'Estudiante de Desarrollo de Aplicaciones Web (DAW) · Madrid',
      hero_lead: 'Desarrollador web junior que crea webs para comercios y restaurantes locales. Motivado, práctico y con ganas de aprender rápido.',
      hero_cta1: 'Ver mis proyectos', hero_cta2: 'Contacto',
      hero_status: 'Busco prácticas FCT y puestos junior o a tiempo parcial de web/IT en España.',
      about_title: 'Sobre mí',
      about_p1: 'Soy estudiante internacional del ciclo formativo de grado superior intensivo en Desarrollo de Aplicaciones Web (DAW) en el IES Clara del Rey, en Madrid. Estudio lenguajes de marcas, Java, desarrollo web en servidor, despliegue y diseño de interfaces web.',
      about_p2: 'Antes de venir a España dirigí una farmacia (stock, ventas, atención al cliente y sus ordenadores). Eso me enseñó responsabilidad, atención al detalle y a resolver problemas reales de personas reales.',
      about_p3: 'Creo webs con ayuda de IA: recojo los requisitos, escribo los prompts, pruebo, corrijo y decido. Mi nivel de JavaScript es básico: sé leer y modificar código. Aprendo cada día.',
      lang_title: 'Idiomas',
      lang_list: 'Árabe (nativo), inglés (C1), francés (B2), español (A2, mejorando)',
      skills_title: 'Habilidades',
      sk_web: 'Web', basic: 'básico', sk_resp: 'diseño adaptable (responsive)',
      sk_prog: 'Programación', sk_uni: 'asignaturas universitarias',
      sk_tools: 'Herramientas y despliegue',
      sk_it: 'Soporte informático', sk_it_p: 'Montaje de PCs y resolución básica de averías, configuración de hardware',
      sk_soft: 'Forma de trabajar', sk_soft_p: 'Atención al cliente, control de inventario, trabajo en equipo, resolución estructurada de problemas',
      sk_learn: 'Aprendiendo ahora', sk_learn_p: 'Java, desarrollo web, Linux, ciberseguridad, español',
      proj_title: 'Proyectos',
      proj_note: 'Creados con ayuda de IA (Antigravity). Los repositorios públicos son demos o plantillas; el trabajo para clientes se mantiene privado.',
      p1_desc: 'Sistema de pedidos con modificadores de platos, pantalla de cocina e informes. Base reutilizable para restaurantes.',
      p2_desc: 'Base de e-commerce para tiendas de ropa pequeñas con stock por variante y pago online.',
      p3_desc: 'Landing bilingüe para una panadería ficticia con horario en tiempo real y pedidos por WhatsApp.',
      repo_link: 'Ver repositorio', proj_all: 'Ver todos los repositorios en GitHub',
      serv_title: 'Servicios: webs para negocios locales',
      serv_1: 'Landing pages y webs completas para comercios y restaurantes de Madrid',
      serv_2: 'Bases web reutilizables por tipo de negocio (restaurantes, ropa, servicios con cita)',
      serv_3: 'Funciones a medida y paneles sencillos para el dueño del negocio',
      serv_4: 'Despliegue en Netlify y Systeme.io',
      serv_5: 'Soporte posventa para cambios y mantenimiento',
      serv_price: 'Presupuestos a medida según las necesidades de cada proyecto. Consulta sin compromiso.',
      contact_title: 'Contacto',
      contact_p: 'La mejor forma de contactarme es LinkedIn o GitHub.'
    }
  };

  function applyLang(lang) {
    var t = dict[lang] || dict.en;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) { el.textContent = t[key]; }
    });
    document.querySelectorAll('.lang-toggle button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
  }

  function initialLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'es') { return saved; }
    } catch (e) { /* ignore */ }
    return (navigator.language || 'en').toLowerCase().indexOf('es') === 0 ? 'es' : 'en';
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.lang-toggle button').forEach(function (b) {
      b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
    });
    var year = document.getElementById('year');
    if (year) { year.textContent = new Date().getFullYear(); }
    applyLang(initialLang());
  });
})();
