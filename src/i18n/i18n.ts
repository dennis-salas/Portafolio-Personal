import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const lang =
  typeof window !== 'undefined' ? localStorage.getItem('lang') || 'es' : 'es';

i18n.use(initReactI18next).init({
  resources: {
    es: {
      translation: {
        greeting: "¡Hola soy Dennis Gabriela!",
        initialIntroduction: {
          experience:
            "Frontend Developer especializada en React con +3 años de experiencia.",
          technology:
            "Construyo interfaces modernas, responsivas y con pruebas. Me enfoco en rendimiento, accesibilidad y detalle.",
        },
        aboutMe: {
          title: "Acerca de mi",
          text: "Experiencia 3+ años creando interfaces frontend con React y su ecosistema (Redux, Zustand, React Router, React Query).",
          stack: {
            item1:
              "UI Libraries: Material UI · Styled Components · Bootstrap · Tailwind",
            item2: "Herramientas: Vite · Git · GitHub · Testing Library",
            item3: "En progreso: TypeScript · Node.js · AWS",
            item4:
              "Mi enfoque: Interfaces modernas, código escalable y buenas prácticas desde el primer commit",
          },
        },
        workingExperience: {
          title: "Experiencia laboral",
          experince1: {
            nameCompany: "Desarrollador Frontend – GSE (Colombia)",
            date: "Septiembre 2021 – Actualidad",
            functions: {
              item1:
                "Desarrollo de interfaces web con React y TypeScript, manteniendo código escalable y optimizado.",
              item2:
                "Integración de librerías UI como Material UI, Tailwind, Bootstrap y Styled Components.",
              item3:
                "Implementación de Redux, Context API y mejores prácticas en la gestión del estado global.",
              item4:
                "Aplicación de técnicas de rendimiento: lazy loading, fragmentación lógica de componentes y reducción de renders innecesarios.",
              item5:
                "Desarrollo de pruebas unitarias con Jest y Testing Library.",
              item6:
                "Colaboración continua con equipos de diseño y backend siguiendo flujos con Git, Pull Requests y revisiones de código.",
            },
          },
          experince2: {
            nameCompany:
              "Desarrollador Frontend (Trainee) – Academia Geek (Bootcamp)",
            date: "Mayo 2021 – Agosto 2021 · 4 meses",
            functions: {
              item1:
                "Formación intensiva en desarrollo web con enfoque en React.js.",
              item2:
                "Construcción de proyectos aplicando herramientas modernas como JavaScript ES6+, HTML5, CSS3 y consumo de APIs REST.",
              item3:
                "Aplicación de metodologías de resolución de problemas con Design Thinking.",
              item4:
                "Trabajo en equipo bajo metodologías ágiles, desarrollando productos desde la ideación hasta el despliegue.",
            },
          },
        },
        certifications: {
          title: "Certificaciones",
          items: [
            {
              name: "React PRO: Lleva tus bases al siguiente nivel",
              date: "01 de julio de 2025",
              platform: "Udemy",
              file: "Certificado-Curso-deReactPRO.pdf"
            },
            {
              name: "Curso Profesional de React",
              date: "11 de abril de 2024",
              platform: "Código Facilito",
              file: "Certificado-Curso-profesional-de-React.pdf"
            },
            {
              name: "Curso Unit Testing en React",
              date: "marzo de 2024",
              platform: "Código Facilito",
              file: "Certificado-Curso-de-unit-testing-en-React.pdf"
            },
            {
              name: "Curso Profesional de Git",
              date: "septiembre de 2024",
              platform: "Código Facilito",
              file: "Certificado-Curso-profesional-de-Git.pdf"
            },
            {
              name: "Desarrollo Frontend en ReactJS y Design Thinking",
              date: "20 de septiembre de 2021",
              platform: "Academia Geek (Bootcamp)",
              file: "DennisGabrielaSalasAcedmiaGeek.pdf"
            },
          ],
        },
        contact: "Contáctame",
        navbar: {
          home: "Inicio",
          aboutMe: "Acerca de mí",
          experience: "Experiencia",
          projects: "Proyectos",
          certifications: "Certificaciones",
          contact: "Contacto",
        },
      },
    },
    en: {
      translation: {
        greeting: "Hi, I'm Dennis Gabriela!",
        initialIntroduction: {
          experience:
            "Frontend Developer specialized in React with +3 years of experience.",
          technology:
            "I build modern, responsive, and tested interfaces. I focus on performance, accessibility, and detail.",
        },
        aboutMe: {
          title: "About Me",
          text: "3+ years of experience building frontend interfaces with React and its ecosystem (Redux, Zustand, React Router, React Query).",
          stack: {
            item1:
              "UI Libraries: Material UI · Styled Components · Bootstrap · Tailwind",
            item2: "Tools: Vite · Git · GitHub · Testing Library",
            item3: "Currently learning: TypeScript · Node.js · AWS",
            item4:
              "My focus: Modern interfaces, scalable code, and best practices from the first commit",
          },
        },
        workingExperience: {
          title: "Work Experience",
          experince1: {
            nameCompany: "Frontend Developer – GSE (Colombia)",
            date: "September 2021 – Present",
            functions: {
              item1:
                "Developed web interfaces with React and TypeScript, maintaining scalable and optimized code.",
              item2:
                "Integrated UI libraries such as Material UI, Tailwind, Bootstrap, and Styled Components.",
              item3:
                "Implemented Redux, Context API, and best practices in global state management.",
              item4:
                "Applied performance techniques: lazy loading, component logic splitting, and reduction of unnecessary renders.",
              item5: "Built unit tests using Jest and Testing Library.",
              item6:
                "Collaborated continuously with design and backend teams following Git workflows, Pull Requests, and code reviews.",
            },
          },
          experince2: {
            nameCompany:
              "Frontend Developer (Trainee) – Academia Geek (Bootcamp)",
            date: "May 2021 – August 2021 · 4 months",
            functions: {
              item1:
                "Intensive training in web development with a focus on React.js.",
              item2:
                "Built projects using modern tools such as JavaScript ES6+, HTML5, CSS3, and REST API consumption.",
              item3:
                "Applied problem-solving methodologies using Design Thinking.",
              item4:
                "Worked in teams under agile methodologies, developing products from ideation to deployment.",
            },
          },
        },
        certifications: {
          title: "Certifications",
          items: [
            {
              name: "React PRO: Take your foundations to the next level",
              date: "July 1st, 2025",
              platform: "Udemy",
              file: "Certificado-Curso-deReactPRO.pdf"
            },
            {
              name: "Professional React Course",
              date: "April 11th, 2024",
              platform: "Código Facilito",
              file: "Certificado-Curso-profesional-de-React.pdf"
            },
            {
              name: "Unit Testing in React",
              date: "March 2024",
              platform: "Código Facilito",
              file: "Certificado-Curso-de-unit-testing-en-React.pdf"
            },
            {
              name: "Professional Git Course",
              date: "September 2024",
              platform: "Código Facilito",
              file: "Certificado-Curso-profesional-de-Git.pdf"
            },
            {
              name: "Frontend Development in ReactJS and Design Thinking",
              date: "September 20th, 2021",
              platform: "Academia Geek (Bootcamp)",
              file: "DennisGabrielaSalasAcedmiaGeek.pdf"
            },
          ],
        },
        contact: "Contact me",
        navbar: {
          home: "Home",
          aboutMe: "About Me",
          experience: "Experience",
          projects: "Projects",
          certifications: "Certifications",
          contact: "Contact",
        },
      },
    },
    fr: {
      translation: {
        greeting: "Salut, je suis Dennis Gabriela !",
        initialIntroduction: {
          experience:
            "Développeur Frontend spécialisé en React avec +3 ans d'expérience.",
          technology:
            "Je construis des interfaces modernes, réactives et testées. Je me concentre sur la performance, l'accessibilité et les détails.",
        },
        aboutMe: {
          title: "À propos de moi",
          text: "Plus de 3 ans d’expérience dans la création d’interfaces frontend avec React et son écosystème (Redux, Zustand, React Router, React Query).",
          stack: {
            item1:
              "Bibliothèques UI : Material UI · Styled Components · Bootstrap · Tailwind",
            item2: "Outils : Vite · Git · GitHub · Testing Library",
            item3: "En cours d’apprentissage : TypeScript · Node.js · AWS",
            item4:
              "Mon approche : Interfaces modernes, code évolutif et bonnes pratiques dès le premier commit",
          },
        },
        workingExperience: {
          title: "Expérience professionnelle",
          experince1: {
            nameCompany: "Développeur Frontend – GSE (Colombie)",
            date: "Septembre 2021 – Présent",
            functions: {
              item1:
                "Développement d’interfaces web avec React et TypeScript, en maintenant un code optimisé et évolutif.",
              item2:
                "Intégration de bibliothèques UI comme Material UI, Tailwind, Bootstrap et Styled Components.",
              item3:
                "Mise en œuvre de Redux, Context API et bonnes pratiques pour la gestion de l’état global.",
              item4:
                "Application de techniques de performance : chargement paresseux, séparation logique des composants et réduction des rendus inutiles.",
              item5:
                "Réalisation de tests unitaires avec Jest et Testing Library.",
              item6:
                "Collaboration continue avec les équipes design et backend en suivant les workflows Git, Pull Requests et revues de code.",
            },
          },
          experince2: {
            nameCompany:
              "Développeur Frontend (Stagiaire) – Academia Geek (Bootcamp)",
            date: "Mai 2021 – Août 2021 · 4 mois",
            functions: {
              item1:
                "Formation intensive en développement web avec un focus sur React.js.",
              item2:
                "Création de projets avec des outils modernes comme JavaScript ES6+, HTML5, CSS3 et consommation d’API REST.",
              item3:
                "Application de méthodologies de résolution de problèmes via le Design Thinking.",
              item4:
                "Travail en équipe avec des méthodes agiles, du concept jusqu’au déploiement.",
            },
          },
        },
        certifications: {
          title: "Certifications",
          items: [
            {
              name: "React PRO : Élevez vos bases à un niveau supérieur",
              date: "1er juillet 2025",
              platform: "Udemy",
              file: "Certificado-Curso-deReactPRO.pdf"
            },
            {
              name: "Cours professionnel de React",
              date: "11 avril 2024",
              platform: "Código Facilito",
              file: "Certificado-Curso-profesional-de-React.pdf"
            },
            {
              name: "Tests unitaires avec React",
              date: "mars 2024",
              platform: "Código Facilito",
              file: "Certificado-Curso-de-unit-testing-en-React.pdf"
            },
            {
              name: "Cours professionnel de Git",
              date: "septembre 2024",
              platform: "Código Facilito",
              file: "Certificado-Curso-profesional-de-Git.pdf"
            },
            {
              name: "Développement Frontend en ReactJS et Design Thinking",
              date: "20 septembre 2021",
              platform: "Academia Geek (Bootcamp)",
              file: "DennisGabrielaSalasAcedmiaGeek.pdf"
            },
          ],
        },
        contact: "Contactez-moi",
        navbar: {
          home: "Accueil",
          aboutMe: "À propos de moi",
          experience: "Expérience",
          projects: "Projets",
          certifications: "Certifications",
          contact: "Contact",
        },
      },
    },
  },
  lng: lang,
  fallbackLng: "es",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;