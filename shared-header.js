(function () {
  const STYLE_ID = "neo-header-style";
  const HEADER_ID = "neo-header";
  const scriptUrl = document.currentScript
    ? new URL(document.currentScript.src, window.location.href)
    : new URL("./shared-header.js", window.location.href);

  const resolve = (path) => new URL(path, scriptUrl).pathname;

  const styleContent = `
  :root {
    --azul-base: #01002E;
    --azul-neon: #29ABE2;
    --violeta-profundo: #0b0438;
    --borde-neon: rgba(41, 171, 226, 0.35);
    --texto-claro: #f8fbff;
  }

  html { scroll-behavior: smooth; }

  header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    padding: 14px 36px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: transparent;
    border-bottom: 1px solid transparent;
    box-shadow: none;
    backdrop-filter: none;
    z-index: 1000;
    transition: background 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease, backdrop-filter 0.35s ease;
    overflow: visible;
  }

  header.scrolled {
    background: linear-gradient(120deg, rgba(5, 3, 38, 0.9), rgba(6, 17, 66, 0.7));
    border-bottom: 1px solid var(--borde-neon);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(14px);
  }

  header .logo-link img {
    width: 72px;
    height: auto;
  }

  .ia-orb {
    position: relative;
    display: flex;
    align-items: center;
    gap: 18px;
    z-index: 1100;
  }

  .orb {
    position: relative;
    width: 68px;
    height: 68px;
    border-radius: 50%;
    border: 1px solid var(--borde-neon);
    background: radial-gradient(circle at 30% 30%, rgba(41, 171, 226, 0.5), rgba(1, 0, 46, 0.9));
    box-shadow:
      0 0 25px rgba(41, 171, 226, 0.55),
      inset 0 0 20px rgba(255, 255, 255, 0.08);
    cursor: pointer;
    overflow: hidden;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
    color: var(--texto-claro);
    text-transform: uppercase;
    letter-spacing: 1px;
    font-weight: 700;
  }

  .orb::before {
    content: "";
    position: absolute;
    inset: -18%;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(41, 171, 226, 0.35), transparent 60%);
    filter: blur(22px);
    opacity: 0.9;
    animation: pulse 3s ease-in-out infinite;
  }

  .orb::after {
    content: "";
    position: absolute;
    inset: 22%;
    border-radius: 50%;
    background: linear-gradient(140deg, rgba(255, 255, 255, 0.28), rgba(41, 171, 226, 0.12));
    filter: blur(1px);
  }

  .orb:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow:
      0 0 35px rgba(41, 171, 226, 0.6),
      inset 0 0 24px rgba(255, 255, 255, 0.1);
  }

  .orb span {
    position: relative;
    z-index: 1;
    font-size: 12px;
  }

  .orbit-nav {
    position: absolute;
    top: calc(100% + 14px);
    right: 0;
    transform: translateY(0) scale(0.65);
    transform-origin: top right;
    display: flex;
    align-items: stretch;
    gap: 12px;
    padding: 16px;
    background: rgba(3, 5, 40, 0.8);
    border-radius: 18px;
    border: 1px solid var(--borde-neon);
    box-shadow: 0 20px 45px rgba(0, 0, 0, 0.55);
    opacity: 0;
    pointer-events: none;
    visibility: hidden;
    transition: opacity 0.35s ease, transform 0.35s ease;
    min-width: 320px;
    z-index: 1200;
  }

  .ia-orb.active .orbit-nav {
    opacity: 1;
    transform: translateY(0) scale(1);
    pointer-events: auto;
    visibility: visible;
  }

  .orbit-nav a,
  .orbit-group-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 8px;
    padding: 12px 14px;
    flex: 1 1 150px;
    min-width: 150px;
    height: 48px;
    border-radius: 14px;
    text-decoration: none;
    color: var(--texto-claro);
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.07), rgba(41, 171, 226, 0.12));
    border: 1px solid rgba(255, 255, 255, 0.16);
    font-weight: 700;
    letter-spacing: 0.5px;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
    transition: all 0.25s ease;
    cursor: pointer;
  }

  .orbit-nav a:hover,
  .orbit-group-toggle:hover {
    color: var(--azul-neon);
    border-color: rgba(41, 171, 226, 0.55);
    box-shadow: 0 0 18px rgba(41, 171, 226, 0.45), 0 6px 18px rgba(0, 0, 0, 0.45);
    transform: translateY(-2px);
  }

  .orbit-group {
    position: relative;
    display: flex;
    align-items: stretch;
    flex: 1 1 150px;
  }

  .orbit-group-toggle {
    width: 100%;
    background: linear-gradient(135deg, rgba(41, 171, 226, 0.18), rgba(255, 255, 255, 0.1));
    border: 1px solid rgba(255, 255, 255, 0.16);
    margin: 0;
    padding: 12px 14px;
    height: 48px;
    min-width: 150px;
    appearance: none;
  }

  .orbit-submenu {
    display: none;
    position: absolute;
    left: 50%;
    top: calc(100% + 10px);
    transform: translateX(-50%);
    width: min(420px, 70vw);
    background: rgba(6, 8, 58, 0.92);
    border: 1px solid var(--borde-neon);
    border-radius: 14px;
    padding: 12px;
    box-shadow: 0 20px 45px rgba(0, 0, 0, 0.5);
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
    z-index: 12;
  }

  .orbit-group.open .orbit-submenu {
    display: grid;
  }

  .orbit-submenu a {
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.15);
    font-weight: 600;
    padding: 10px;
    height: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-align: center;
  }

  #menu-overlay {
    position: fixed;
    inset: 0;
    background: radial-gradient(circle at 30% 20%, rgba(41, 171, 226, 0.12), transparent 40%),
                radial-gradient(circle at 70% 70%, rgba(255, 255, 255, 0.06), transparent 38%),
                rgba(0, 0, 0, 0.55);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.25s ease;
    z-index: 900;
  }

  #menu-overlay.visible {
    opacity: 1;
    pointer-events: auto;
  }

  /* ===== RESPONSIVE ===== */
  @media (max-width: 900px) {
    header {
      padding: 12px 20px;
      justify-content: center;
    }

    header .logo-link img {
      width: 64px;
    }

    .orbit-nav {
      position: fixed;
      top: 76px;
      left: 0;
      right: 0;
      transform: none;
      width: 100vw;
      max-width: 100vw;
      flex-direction: column;
      flex-wrap: nowrap;
      justify-content: flex-start;
      text-align: center;
      gap: 12px;
      padding: 18px 16px;
      border-radius: 0 0 16px 16px;
      max-height: calc(100vh - 90px);
      overflow-y: auto;
      visibility: hidden;
    }

    .ia-orb.active .orbit-nav {
      transform: none;
      visibility: visible;
    }

    .orbit-submenu {
      display: none !important;
      height: 0;
      padding: 0;
      margin: 0;
      border: none;
      position: relative;
      left: 0;
      transform: none;
      top: 0;
      width: 100%;
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 640px) {
    header {
      padding: 10px 14px;
    }

    .ia-orb {
      width: 100%;
      justify-content: center;
    }

    .orb {
      width: 60px;
      height: 60px;
    }

    .orbit-nav {
      top: 70px;
      gap: 10px;
      width: 100vw;
      padding: 18px 16px;
      z-index: 1300;
      visibility: hidden;
    }

    .ia-orb.active .orbit-nav {
      transform: none;
      visibility: visible;
    }
  }

  @keyframes pulse {
    0%, 100% { box-shadow: 0 0 15px rgba(41, 171, 226, 0.6); }
    50% { box-shadow: 0 0 28px rgba(41, 171, 226, 0.85); }
  }
  `;

  if (!document.getElementById(STYLE_ID)) {
    const styleEl = document.createElement("style");
    styleEl.id = STYLE_ID;
    styleEl.textContent = styleContent;
    document.head.appendChild(styleEl);
  }

  const headerHtml = `
  <header id="${HEADER_ID}">
    <div class="logo">
      <a href="${resolve("./index.html")}" class="logo-link">
        <img src="${resolve("./img/BLANCO.png")}" alt="Logo Ingenierias S.A.S">
      </a>
    </div>

    <div class="ia-orb" id="neo-orb">
      <button class="orb" aria-label="Abrir menu">
        <span>☰</span>
      </button>
      <nav class="orbit-nav">
        <a href="${resolve("./index.html")}">Inicio</a>
        <a href="${resolve("./index.html")}#quienes-somos">Quienes Somos</a>
        <div class="orbit-group">
          <button class="orbit-group-toggle" type="button" data-target="servicios-inicio">Servicios</button>
          <div class="orbit-submenu">
            <a href="${resolve("./servicios/analitica.html")}">Analitica</a>
            <a href="${resolve("./servicios/basededatos.html")}">Base de Datos</a>
            <a href="${resolve("./servicios/ciberseguridad.html")}">Ciberseguridad</a>
            <a href="${resolve("./servicios/inteligencia.html")}">Inteligencia Artificial</a>
            <a href="${resolve("./servicios/videojuegos.html")}">Videojuegos</a>
            <a href="${resolve("./servicios/metaverso.html")}">Metaverso</a>
            <a href="${resolve("./servicios/realidadvirtual.html")}">Realidad Virtual</a>
            <a href="${resolve("./servicios/programacion.html")}">Programacion</a>
          </div>
        </div>
        <a href="${resolve("./somos/perfiles.html")}">Perfiles</a>
        <a href="${resolve("./blog.html")}">Blog</a>
        <a href="${resolve("./inicio/Contacto.html")}">Contactanos</a>
      </nav>
    </div>

    <div id="menu-overlay"></div>
  </header>
  `;

  const mountHeader = () => {
    const existing = document.querySelector("header");
    if (existing) {
      existing.outerHTML = headerHtml;
    } else {
      document.body.insertAdjacentHTML("afterbegin", headerHtml);
    }
  };

  const initMenuLogic = () => {
    const orbWrapper = document.querySelector(".ia-orb");
    const orbButton = document.querySelector(".orb");
    const overlay = document.getElementById("menu-overlay");
    const orbitLinks = document.querySelectorAll(".orbit-nav a");
    const serviceGroup = document.querySelector(".orbit-group");
    const serviceToggle = document.querySelector(".orbit-group-toggle");
    const submenu = document.querySelector(".orbit-submenu");

    const closeMenu = () => {
      orbWrapper?.classList.remove("active");
      serviceGroup?.classList.remove("open");
      document.body.classList.remove("menu-open");
      document.body.style.overflow = "";
      overlay?.classList.remove("visible");
    };

    const openMenu = () => {
      orbWrapper?.classList.add("active");
      document.body.classList.add("menu-open");
      document.body.style.overflow = "hidden";
      overlay?.classList.add("visible");
    };

    const toggleMenu = () => {
      const isActive = orbWrapper?.classList.contains("active");
      if (isActive) closeMenu();
      else openMenu();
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

      if (window.innerWidth <= 900) {
        const targetId = serviceToggle.getAttribute("data-target");
        const target = targetId ? document.getElementById(targetId) : null;
        closeMenu();
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        } else {
          window.location.href = "/index.html#servicios-inicio";
        }
        return;
      }

      const isOpen = serviceGroup?.classList.toggle("open");
      if (isOpen && submenu) {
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
              if (entry.isIntersecting) header.classList.remove("scrolled");
              else header.classList.add("scrolled");
            });
          },
          { threshold: 0.1 }
        );
        heroObserver.observe(hero);
      } else {
        const updateHeaderOnScrollFallback = () => {
          if (window.scrollY > 10) header.classList.add("scrolled");
          else header.classList.remove("scrolled");
        };
        updateHeaderOnScrollFallback();
        window.addEventListener("scroll", updateHeaderOnScrollFallback);
      }
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    mountHeader();
    initMenuLogic();
  });
})();
