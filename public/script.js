document.addEventListener('DOMContentLoaded', () => {
    // Selección de elementos del DOM
    const themeToggleBtn = document.getElementById('theme-toggle');
    const moonIcon = document.getElementById('moon-icon');
    const sunIcon = document.getElementById('sun-icon');

    // Función para aplicar un tema específico
    const applyTheme = (theme) => {
        if (theme === 'dark') {
            document.body.classList.add('dark-theme');
            moonIcon.classList.add('hidden');
            sunIcon.classList.remove('hidden');
        } else {
            document.body.classList.remove('dark-theme');
            moonIcon.classList.remove('hidden');
            sunIcon.classList.add('hidden');
        }
    };

    // 1. Comprobar si hay un tema guardado en localStorage
    const savedTheme = localStorage.getItem('theme');

    // 2. Comprobar la preferencia de color del sistema operativo del usuario
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    // 3. Inicializar el tema basado en lo guardado o la preferencia del sistema
    if (savedTheme) {
        applyTheme(savedTheme);
    } else if (prefersDark) {
        applyTheme('dark');
    } else {
        applyTheme('light'); // Por defecto a claro si no hay preferencia
    }

    // 4. Lógica para el botón de cambio de tema
    themeToggleBtn.addEventListener('click', () => {
        const isDarkMode = document.body.classList.contains('dark-theme');
        const newTheme = isDarkMode ? 'light' : 'dark';

        // Aplicar el nuevo tema
        applyTheme(newTheme);

        // Guardar la nueva preferencia del usuario
        localStorage.setItem('theme', newTheme);

        // Redibujar estrellas para que cambien de color si es necesario
        setTimeout(drawStars, 50);
    });

    // --- EFECTO MÁQUINA DE ESCRIBIR ---
    const textToType = "Jorge Argüello.";
    const typewriterText = document.getElementById('typewriter-text');
    let i = 0;
    let isDeleting = false;
    let typewriterTimeout;

    function typeWriter() {
        if (!isDeleting && i < textToType.length) {
            // Escribiendo
            typewriterText.textContent += textToType.charAt(i);
            i++;
            typewriterTimeout = setTimeout(typeWriter, 100); // Velocidad al escribir
        } else if (isDeleting && i > 0) {
            // Borrando
            typewriterText.textContent = textToType.substring(0, i - 1);
            i--;
            typewriterTimeout = setTimeout(typeWriter, 50); // Velocidad al borrar
        } else if (isDeleting && i === 0) {
            // Terminó de borrar, ahora vuelve a escribir la nueva palabra
            isDeleting = false;
            typewriterTimeout = setTimeout(typeWriter, 500);
        }
        // Si no está borrando y ya terminó de escribir, la animación se detiene (no hay setTimeout).
    }

    // Iniciar la animación al entrar a la página
    typewriterTimeout = setTimeout(typeWriter, 500);

    function retype() {
        clearTimeout(typewriterTimeout);
        isDeleting = true;
        typeWriter();
    }

    // --- ANIMACIÓN DE ESTRELLAS (CANVAS PARALLAX) ---
    const canvas = document.getElementById('space-canvas');
    const ctx = canvas.getContext('2d');
    let stars = [];

    function initStars() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        stars = [];

        // Crear 150 estrellas aleatorias
        for (let j = 0; j < 150; j++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 1.5,
                alpha: Math.random()
            });
        }
    }

    function drawStars() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const isDarkMode = document.body.classList.contains('dark-theme');

        stars.forEach(star => {
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            // El color de la estrella depende del modo actual
            ctx.fillStyle = isDarkMode
                ? `rgba(255, 255, 255, ${star.alpha})` // Blanco en modo oscuro
                : `rgba(37, 99, 235, ${star.alpha * 0.5})`; // Azul tenue en modo claro
            ctx.fill();
        });
    }

    // Inicializar canvas y dibujar
    initStars();
    drawStars();

    // Redibujar estrellas si la ventana cambia de tamaño
    window.addEventListener('resize', () => {
        initStars();
        drawStars();
    });

    // Parallax effect al hacer scroll
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        // Movemos el canvas hacia abajo a una fracción de la velocidad de scroll
        // Esto crea el efecto de que las estrellas están muy lejos
        canvas.style.transform = `translateY(${scrollY * 0.3}px)`;
    });

    // --- LÓGICA DE TRADUCCIÓN ---
    const translations = {
        es: {
            nav_inicio: "Inicio",
            nav_proyectos: "Proyectos",
            nav_contacto: "Contacto",
            hero_hello: "Hola, soy",
            hero_desc: "Desarrollador de Software. Con experiencia en: Python, Dart y Flutter, React, Laravel, Unity y C#.",
            hero_btn: "Ver mis proyectos",
            projects_title: "Mis Proyectos",
            project_btn: "Ver Proyecto",
            footer_title: "¿Trabajamos juntos?",
            footer_desc: "Envíame un correo a <a href=\"mailto:jorgeargzun26@gmail.com\" class=\"highlight\">jorgeargzun26@gmail.com</a> o búscame en mis redes."
        },
        en: {
            nav_inicio: "Home",
            nav_proyectos: "Projects",
            nav_contacto: "Contact",
            hero_hello: "Hi, I'm",
            hero_desc: "Software Developer. With experience in: Python, Dart & Flutter, React, Laravel, Unity and C#.",
            hero_btn: "View my projects",
            projects_title: "My Projects",
            project_btn: "View Project",
            footer_title: "Let's work together?",
            footer_desc: "Send me an email at <a href=\"mailto:jorgeargzun26@gmail.com\" class=\"highlight\">jorgeargzun26@gmail.com</a> or find me on my networks."
        }
    };

    const langToggleBtn = document.getElementById('lang-toggle');
    const langText = document.getElementById('lang-text');
    let currentLang = localStorage.getItem('lang') || 'es';

    function setLanguage(lang) {
        currentLang = lang;
        langText.textContent = lang === 'es' ? 'EN' : 'ES';

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        // Actualizar textos con HTML
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const key = el.getAttribute('data-i18n-html');
            if (translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });

        localStorage.setItem('lang', lang);
    }

    // Inicializar idioma
    setLanguage(currentLang);

    langToggleBtn.addEventListener('click', () => {
        const newLang = currentLang === 'es' ? 'en' : 'es';
        setLanguage(newLang);
        // Borrar el texto actual y volver a escribirlo al cambiar de idioma
        retype();
    });

    // --- CORRECCIÓN DEL SCROLL PARA INICIO ---
    // Evita el 'bajón' provocado por el scroll-padding-top al ir a Inicio
    const inicioLink = document.querySelector('a[href="#inicio"]');
    if (inicioLink) {
        inicioLink.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            history.pushState(null, null, '#inicio');
        });
    }
});
