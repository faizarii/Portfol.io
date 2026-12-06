/**
 * Portfolio Template Configuration
 * 
 * Customize all text, links, social channels, photo, and layout options below.
 */

import type { GalleryItem } from './components/ui/DragGallery';

export interface SocialLink {
  name: string;
  url: string;
}

export interface PortfolioConfig {
  ctaButton: {
    label: string;
    actionType: 'download' | 'link' | 'email';
    fileUrl?: string;
    downloadFileName?: string;
    link?: string;
    email?: string;
  };
  navLinks: Array<{
    label: string;
    url: string;
    isExternal?: boolean;
  }>;
  hero: {
    firstName: string; // e.g. "Faiz Ari"
    lastName: string;  // e.g. "Fadhilah"
    // Optional: add 3rd line if you prefer 3 separate lines
    thirdLine?: string;
  };
  avatar: {
    // Set to your photo path or URL (e.g., '/avatar.jpg' or 'https://...')
    // Leave empty ('') to show the sleek minimalist photo placeholder
    imageSrc: string;
    alt: string;
    // Position options: 'left' | 'bottom-right' | 'offset-right' | 'bottom-center' | 'hidden'
    position: 'left' | 'bottom-right' | 'offset-right' | 'bottom-center' | 'hidden';
  };
  lens: {
    enabled: boolean;
    size: number; // in pixels (e.g. 52)
  };
  footer: {
    leftText: {
      line1: string;
      line2: string;
    };
    rightText: {
      line1: string;
      line2: string;
    };
  };
  about: {
    heading: string;
    paragraphs: string[];
    focusAreas?: string[];
    gallery: GalleryItem[];
  };
  experiences: {
    heading: string;
    subtitle: string;
    items: ExperienceItem[];
  };
  projects: {
    heading: string;
    subtitle: string;
    items: ProjectItem[];
  };
  contactModal: {
    socials: SocialLink[];
  };
}

export interface ProjectItem {
  title: string;
  description: string;
  link: string;
  image: string;
  category?: string;
  fullDescription?: string;
  techStack?: string[];
  githubUrl?: string;
}

export interface ExperienceItem {
  timelineLabel: string;
  role: string;
  organization: string;
  organizationUrl?: string;
  description: string;
  highlights?: string[];
  skills?: string[];
  images?: Array<{
    src: string;
    alt: string;
  }>;
}

export const portfolioConfig: PortfolioConfig = {
  // Top-left Call to Action Button (Instant CV Download)
  ctaButton: {
    label: 'DOWNLOAD CV',
    actionType: 'download',
    fileUrl: '/Faiz_CV.pdf',
    downloadFileName: 'Faiz_Ari_Fadhilah_CV.pdf',
  },

  // Top-right Navigation Links
  navLinks: [
    {
      label: 'Home',
      url: '#hero',
    },
    {
      label: 'About',
      url: '#about',
    },
    {
      label: 'Experiences',
      url: '#experience',
    },
    {
      label: 'Projects',
      url: '#projects',
    },
  ],

  // Main Massive Display Name
  hero: {
    firstName: 'FAIZ ARI',
    lastName: 'FADHILAH',
  },

  // Interactive Inverting Lens (Cursor Follower)
  lens: {
    enabled: true,
    size: 56, // Cursor lens size in px
  },

  // Photo Container / Avatar Card
  avatar: {
    // Reference file from public folder as '/avatar.jpg' or an external URL
    imageSrc: 'https://res.cloudinary.com/iaurmiih/image/upload/v1788253366/avatar.jpg',
    alt: 'Faiz Ari Fadhilah profile picture',
    position: 'left', // 'left' | 'bottom-right' | 'offset-right' | 'bottom-center' | 'hidden'
  },

  // Bottom Metadata
  footer: {
    leftText: {
      line1: 'Undergraduate Student from BINUS University,',
      line2: 'majoring in Computer Science.',
    },
    rightText: {
      line1: 'Focused on Web Development,',
      line2: 'Machine Learning, and AI Engineering.',
    },
  },

  // About Me Section
  about: {
    heading: 'WHO AM I?',
    paragraphs: [
      'Hello, World! I\'m Faiz Ari Fadhilah, a Computer Science undergraduate at BINUS University. I have a strong interest in breaking down complex problems and turning them into practical, working systems.',
      'My main focus lies in Web Development, Machine Learning, and AI Engineering. I enjoy building reliable web applications and exploring how to integrate intelligent, data-driven features into them. I\'ve also competed in hackathons, which gave me hands-on experience in architecting software solutions and collaborating effectively under tight deadlines.',
      'Outside of my personal projects, I was actively involved in HIMTI, our campus computer science organization. During my time there, my main division was Web Development, though I also regularly stepped up as operational and logistics staff for various events. This experience gave me a solid balance between writing code and managing the technical execution behind the scenes.',
    ],
    focusAreas: [
      'React & Next.js',
      'TypeScript',
      'Python',
      'PyTorch',
      'Machine Learning',
      'AI Engineering',
      'Deep Learning',
    ],
    gallery: [
      { id: 1, image: 'https://res.cloudinary.com/iaurmiih/image/upload/f_auto,q_auto,w_800/v1788246800/gallery-1.jpg' },
      { id: 2, image: 'https://res.cloudinary.com/iaurmiih/image/upload/f_auto,q_auto,w_800/v1788246876/gallery-2.jpg' },
      { id: 3, image: 'https://res.cloudinary.com/iaurmiih/image/upload/f_auto,q_auto,w_800/v1788246800/gallery-3.jpg' },
      { id: 4, image: 'https://res.cloudinary.com/iaurmiih/image/upload/f_auto,q_auto,w_800/v1788246876/gallery-4.jpg' },
    ],
  },

  // Experiences & Timeline Section
  experiences: {
    heading: 'EXPERIENCES',
    subtitle: 'A timeline of experiences that shaped me into who I am today.',
    items: [
      {
        timelineLabel: 'Mar 2025 — Dec 2025',
        role: 'Equipment, Transportation, and Technical Staff',
        organization: 'HIMTI BINUS University',
        description: 'Assisted in managing equipment logistics, transportation, and on-site technical setups across multiple HIMTI events. Ensured smooth operations by coordinating physical resources, deploying necessary hardware, and providing real-time troubleshooting behind the scenes.',
        highlights: [
          'Managed equipment logistics and coordinated transportation across multiple events.',
          'Executed on-site technical setups and deployed necessary hardware.',
          'Provided real-time troubleshooting to ensure seamless event operations.',
        ],
        skills: ['Technical Support', 'Communication', 'Time Management'],
        images: [
          { src: 'https://res.cloudinary.com/iaurmiih/image/upload/f_auto,q_auto,w_600/v1788246800/gallery-1.jpg', alt: 'HISHOT 2025' },
          { src: 'https://res.cloudinary.com/iaurmiih/image/upload/f_auto,q_auto,w_600/v1788246800/gallery-3.jpg', alt: 'HILET 2025' },
        ],
      },
      {
        timelineLabel: 'May 2026 — Jun 2026',
        role: 'AI/ML Engineer',
        organization: 'TechnoScape x AD-INS Hackathon',
        description: 'Developed VolumeMate, an agricultural procurement PWA for TechnoScape 2026. Built its Python/FastAPI AI engine featuring an 80%+ accurate Gradient Boosting demand forecaster and a weather-driven algorithm to optimize bulk purchase timing and costs.',
        highlights: [
          'TechnoScape 2026 Hackathon Finalist for developing VolumeMate, a mobile-first agricultural procurement PWA.',
          'Built the backend AI engine and deployed a model with >80% accuracy for demand forecasting.',
          'Engineered a custom algorithm integrating weather data to optimize bulk purchase costs and procurement timelines.',
        ],
        skills: ['Problem Solving', 'AI/ML', 'Time Management'],
        images: [
          { src: 'https://res.cloudinary.com/iaurmiih/image/upload/f_auto,q_auto,w_600/image22', alt: 'Hackathon Documentation' },
          { src: 'https://res.cloudinary.com/iaurmiih/image/upload/f_auto,q_auto,w_600/v1788246663/hackathon-certificate.jpg', alt: 'Hackathon Certificate' },
        ],
      },
      {
        timelineLabel: 'Oct 2026 — Nov 2026',
        role: 'Equipment Staff',
        organization: 'ICPC Asia Jakarta 2026',
        description: 'Supported on-site equipment operations for The 2026 ICPC Asia Jakarta Onsite Regional Contest hosted by BINUS University. Assisted with equipment preparation and setup, working with the event team to support competition activities.',
        highlights: [
          'Assisted with equipment preparation and on-site setup for the contest.',
          'Worked with the event team to coordinate equipment needs during the competition.',
          'Helped organize and distribute equipment to support on-site contest operations.',
        ],
        skills: ['Equipment Handling', 'Teamwork', 'Communication'],
        images: [
          { src: 'https://res.cloudinary.com/iaurmiih/image/upload/v1796541406/IMG_5316.jpg', alt: 'Committee Documentation' },
          { src: 'https://res.cloudinary.com/iaurmiih/image/upload/v1796541556/Faiz_Ari_Fadhilah_-_Equipment_Staff_-_ICPC_2026_page-0001.jpg', alt: 'ICPC 2026 Certification of Achivement' },
        ],
      },
    ],
  },

  // Projects / Selected Work Section
  projects: {
    heading: 'MY PROJECTS',
    subtitle: 'A curation of software systems, AI pipelines, and interactive digital products.',
    items: [
      {
        title: 'PartnerHub',
        description: 'Event management and sponsorship platform for campus organizations and communities.',
        link: 'https://partnerhub.vercel.app/',
        githubUrl: 'https://github.com/LecyLecy/partnerhub/',
        category: 'Web Development',
        image: 'https://res.cloudinary.com/iaurmiih/image/upload/v1795169170/Pasted_2026-11-20_at_4.59.09_PM.jpg',
        fullDescription:
          'PartnerHub is an event management and sponsorship prototype developed for Venture Creation at BINUS University. As the Frontend Developer, I built interfaces for event setup, participant registration, committee recruitment, and optional QR entry/exit attendance using Next.js, React, and TypeScript. The sponsorship pages support rule-based matching, invitations, proposals, and benefit tracking. Connected workflows currently use browser-local demo data; production authentication, payments, and database-backed operations are still in progress.',
        techStack: [
          'Next.js',
          'React',
          'TypeScript',
          'Tailwind CSS',
          'CSS Modules',
        ],
      },
      {
        title: 'VolumeMate',
        description: 'AI-powered smart fertilizer procurement and demand forecasting platform.',
        link: '',
        githubUrl: 'https://github.com/OlanIsm/TechnoScape-2026-Hackathon/',
        category: 'AI & Machine Learning',
        image: 'https://github.com/user-attachments/assets/101ce318-0590-4438-8e7c-d7566b0f95c3',
        fullDescription:
          'VolumeMate is a smart procurement platform for agricultural cooperatives that digitizes fertilizer inventory, forecasts future demand, and optimizes collective purchasing. As the AI/ML Engineer, I built VolumeMind: a FastAPI-based intelligence engine powered by a Random Forest model that predicts monthly fertilizer demand from historical transactions, rainfall, and planting-season data, then recommends cost-efficient purchase volumes by evaluating supplier price tiers.',
        techStack: [
          'Python',
          'FastAPI',
          'Scikit-learn',
          'Pandas',
          'Random Forest',
          'Joblib',
        ],
      },
      {
        title: 'Colr',
        description: 'Deep Learning image colorization using Pix2Pix cGAN.',
        link: 'https://colr-ai.streamlit.app/',
        githubUrl: 'https://github.com/faizarii/Colr',
        category: 'Deep Learning',
        image: 'https://res.cloudinary.com/iaurmiih/image/upload/v1788247121/Screenshot_2026-09-01_141805.png',
        fullDescription:
          'Colr is an automatic deep learning image colorization system that converts grayscale photos into realistic color images using a Pix2Pix cGAN architecture. Built with PyTorch and leveraging a pre-trained ResNet-18 backbone for semantic feature extraction, the model accurately predicts context-aware colors across complex scenes. The entire pipeline is deployed through an interactive Streamlit web application, allowing users to run inference and view side-by-side before-and-after comparisons instantly.',
        techStack: [
          'Python',
          'PyTorch',
          'Torchvision',
          'Streamlit',
          'Pix2Pix',
          'Scikit-Image',
          'Numpy',
        ],
      },
      {
        title: 'Particle Toggler',
        description: 'Client-side Minecraft mod to easily toggle all particle and weather effects.',
        link: 'https://modrinth.com/mod/particle-toggler',
        githubUrl: 'https://github.com/faizarii/Particle-Toggler',
        category: 'Java',
        image: 'https://res.cloudinary.com/iaurmiih/image/upload/v1788247819/Screenshot_2026-08-19_113922.png',
        fullDescription:
          'Particle Toggler is a client-side Minecraft performance and customization mod built in Java using the Fabric API and Mixins to give players granular control over in-game visual clutter. It allows users to selectively toggle every particle type and weather element in the game—including rain, snow, splashes, thunder audio, and storm fog—either individually or in bulk. Featuring a responsive, tabbed in-game GUI with real-time search, interactive chat commands with tab auto-completion, and automatic JSON configuration persistence, the mod enhances FPS and visibility while maintaining a clean, native user experience.',
        techStack: [
          'Java',
          'Fabric API',
          'Gradle',
          'Mixins',
        ],
      },
      {
        title: 'Labora',
        description: 'Virtual science laboratory with interactive experiments and teacher assignments.',
        link: 'https://labora-mu.vercel.app',
        githubUrl: 'https://github.com/OlanIsm/labora',
        category: 'Web Development',
        image: 'https://res.cloudinary.com/iaurmiih/image/upload/v1791175118/labora_landing_page.png',
        fullDescription:
          'Labora is a browser-based virtual science laboratory where students explore chemistry, physics, and biology through interactive simulations and guided experiments. Students can manipulate virtual equipment, adjust variables, record observations, and answer questions with feedback. Teachers can create assignments for classes or individual students, review completion and results, and export reports as CSV. Built with Next.js, React, TypeScript, and Supabase, the application supports student and teacher demo modes alongside authenticated accounts with saved progress, notes, and server-calculated grades.',
        techStack: [
          'Next.js',
          'React',
          'TypeScript',
          'CSS',
          'dnd-kit',
          'Supabase',
          'PostgreSQL',
        ],
      },
      {
        title: 'Portfol.io',
        description: 'Personal developer portfolio showcasing interactive frontend craft, AI projects, and experience.',
        link: 'https://github.com/faizarii',
        githubUrl: 'https://github.com/faizarii',
        category: 'Web Development',
        image: 'https://res.cloudinary.com/iaurmiih/image/upload/v1788259683/Screenshot_2026-09-01_174731.png',
        fullDescription:
          'Portfol.io is a modern personal developer portfolio designed and engineered to showcase software projects, hackathon accomplishments, and technical experiences. Built with React 19, TypeScript, Tailwind CSS, and Framer Motion, the site features kinetic pinned scroll sequences, high-voltage electric contrast typography, custom cursor lens interactions, and fluid responsive layouts across all screen sizes.',
        techStack: [
          'React',
          'TypeScript',
          'Tailwind CSS',
          'Framer Motion',
          'Vite',
          'Lenis Scroll',
        ],
      },
    ],
  },

  // Footer social links
  contactModal: {
    socials: [
      {
        name: 'GitHub',
        url: 'https://github.com/faizarii',
      },
      {
        name: 'LinkedIn',
        url: 'https://linkedin.com/in/faiz-ari-fadhilah',
      },
      {
        name: 'Instagram',
        url: 'https://instagram.com/faizarii',
      },
      {
        name: 'Email',
        url: 'mailto:faiz.arifadhilah@gmail.com',
      },
    ],
  },
};
