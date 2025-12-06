document.addEventListener("DOMContentLoaded", () => {
  // Menu orbital futurista
  const orbWrapper = document.querySelector(".ia-orb");
  const orbButton = document.querySelector(".orb");
  const overlay = document.getElementById("menu-overlay");
  const orbitLinks = document.querySelectorAll(".orbit-nav a");
  const serviceGroup = document.querySelector(".orbit-group");
  const serviceToggle = document.querySelector(".orbit-group-toggle");

  const closeMenu = () => {
    if (orbWrapper) orbWrapper.classList.remove("active");
    if (serviceGroup) serviceGroup.classList.remove("open");
    document.body.classList.remove("menu-open");
    document.body.style.overflow = "";
    if (overlay) overlay.classList.remove("visible");
  };

  const openMenu = () => {
    if (orbWrapper) orbWrapper.classList.add("active");
    document.body.classList.add("menu-open");
    document.body.style.overflow = "hidden";
    if (overlay) overlay.classList.add("visible");
  };

  const toggleMenu = () => {
    const isActive = orbWrapper?.classList.contains("active");
    if (isActive) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  orbButton?.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  overlay?.addEventListener("click", closeMenu);

  orbitLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  const handleOutsideSubmenu = (evt) => {
    if (serviceGroup && !serviceGroup.contains(evt.target)) {
      serviceGroup.classList.remove("open");
    }
  };

  serviceToggle?.addEventListener("click", (e) => {
    e.stopPropagation();

    // En movil, llevar directo a la seccion de servicios
    if (window.innerWidth <= 900) {
      const targetId = serviceToggle.getAttribute("data-target");
      const target = targetId ? document.getElementById(targetId) : null;
      closeMenu();
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    const isOpen = serviceGroup?.classList.toggle("open");
    if (isOpen) {
      document.addEventListener("click", handleOutsideSubmenu, { once: true });
    }
  });

  // Header transparente / solido
  const header = document.querySelector("header");
  const hero = document.querySelector(".hero");

  if (header) {
    if ("IntersectionObserver" in window && hero) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              header.classList.remove("scrolled");
            } else {
              header.classList.add("scrolled");
            }
          });
        },
        { threshold: 0.1 }
      );
      heroObserver.observe(hero);
    } else {
      const updateHeaderOnScrollFallback = () => {
        if (window.scrollY > 10) {
          header.classList.add("scrolled");
        } else {
          header.classList.remove("scrolled");
        }
      };
      updateHeaderOnScrollFallback();
      window.addEventListener("scroll", updateHeaderOnScrollFallback);
    }
  }

  // Contador animado (indicadores)
  const contadores = document.querySelectorAll(".contador");
  if (contadores.length > 0) {
    const animarContador = (el) => {
      const valorFinal = parseInt(el.getAttribute("data-valor"));
      const prefijo = el.getAttribute("data-prefijo") || "";
      const sufijo = el.getAttribute("data-sufijo") || "";
      if (isNaN(valorFinal)) return;

      let valorActual = 0;
      const duracion = 2000;
      const paso = Math.ceil(valorFinal / (duracion / 30));

      const intervalo = setInterval(() => {
        valorActual += paso;
        if (valorActual >= valorFinal) {
          valorActual = valorFinal;
          clearInterval(intervalo);
        }
        el.textContent = `${prefijo}${valorActual}${sufijo}`;
      }, 30);
    };

    const section = document.querySelector(".indicadores");
    if (section) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              contadores.forEach((el) => {
                if (!el.classList.contains("animado")) {
                  el.classList.add("animado");
                  animarContador(el);
                }
              });
              obs.unobserve(section);
            }
          });
        },
        { threshold: 0.3 }
      );
      observer.observe(section);
    } else {
      // Fallback si no existe la seccion
      contadores.forEach((el) => {
        if (!el.classList.contains("animado")) {
          el.classList.add("animado");
          animarContador(el);
        }
      });
    }
  }
    
  // ==========================
//   SELECTOR DE SERVICIOS
// ==========================

const descripciones = {
  analitica: {
    texto: "Procesamiento, visualización y análisis de datos para apoyar la toma de decisiones empresariales.",
    link: "servicios/analitica.html"
  },
  basedatos: {
    texto: "Diseño, administración y optimización de bases de datos seguras, confiables y escalables.",
    link: "servicios/basededatos.html"
  },
  ciberseguridad: {
    texto: "Protegemos tu infraestructura, redes y datos frente a amenazas y ataques cibernéticos.",
    link: "servicios/ciberseguridad.html"
  },
  ia: {
    texto: "Soluciones de Inteligencia Artificial para automatizar procesos y generar modelos predictivos.",
    link: "servicios/inteligencia.html"
  },
  videojuegos: {
    texto: "Desarrollo de videojuegos 2D y 3D, experiencias interactivas y prototipos jugables.",
    link: "servicios/videojuegos.html"
  },
  metaverso: {
    texto: "Creación de experiencias inmersivas y entornos virtuales dentro del metaverso.",
    link: "servicios/metaverso.html"
  },
  realidadvirtual: {
    texto: "Proyectos de Realidad Virtual para capacitación, simulación, educación y entretenimiento.",
    link: "servicios/realidadvirtual.html"
  },
  programacion: {
    texto: "Desarrollo de software a la medida, aplicaciones web y soluciones integrales de programación.",
    link: "servicios/programacion.html"
  }
};

const selectorServicios = document.getElementById("selector-servicios");
const descripcionServicio = document.getElementById("descripcion-servicio");
const botonLinkServicio = document.getElementById("link-servicio");
const imgServicio = document.getElementById("img-servicio");

// Rutas de las imágenes
const imagenesServicios = {
  analitica: "img/analitica.jpg",
  basedatos: "img/Bases-de-datos-como-Servicio-1.jpeg",
  ciberseguridad: "img/ciberseguridad4.jpg",
  ia: "img/IA3.jpg",
  videojuegos: "img/Video juegos4.jpg",
  metaverso: "img/metaverso.jpg",
  realidadvirtual: "img/Realidad virtual.jpg",
  programacion: "img/Programación2.jpg"
};

// Ajuste de ruta para programacion (evita caracteres extraños en el nombre del archivo)
imagenesServicios.programacion = "img/progrmacion.jpg";

if (selectorServicios && descripcionServicio && botonLinkServicio && imgServicio) {
  selectorServicios.addEventListener("change", () => {
    const clave = selectorServicios.value;
    const data = descripciones[clave];

    if (!data) return;

    // Descripción
    descripcionServicio.textContent = data.texto;

    // Enlace
    botonLinkServicio.href = data.link;

    // Imagen 🔥🔥🔥
    imgServicio.src = imagenesServicios[clave];
  });

  // Iniciar con el primer servicio
  selectorServicios.dispatchEvent(new Event("change"));
}
});
