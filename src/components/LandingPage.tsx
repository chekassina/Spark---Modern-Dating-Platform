/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Flame, ShieldCheck, Heart, MessageSquare, Sparkles, Languages, Users, Lock, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface LandingPageProps {
  onStartSignUp: () => void;
  onStartLogin: () => void;
}

const translations: Record<string, {
  login: string;
  signup: string;
  premiumMatchmaking: string;
  meetReal: string;
  peopleNearYou: string;
  heroDesc: string;
  createAccount: string;
  loginToSpark: string;
  realUsers: string;
  secureEncryption: string;
  howItWorks: string;
  howItWorksDesc: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  safetyFirst: string;
  peaceOfMind: string;
  safetyDesc: string;
  safetyTips: Array<{ title: string; desc: string }>;
  verifiedCommunity: string;
  verifiedCommunityDesc: string;
  joinSafeDating: string;
  successStories: string;
  successStoriesDesc: string;
  testimonials: Array<{ name: string; story: string; image: string; location: string }>;
  goUnlimited: string;
  premiumTitle: string;
  premiumDesc: string;
  viewPremium: string;
  rightsReserved: string;
  safetyCenter: string;
  privacyPolicy: string;
  termsOfService: string;
  cookiePolicy: string;
  faq: string;
  contactUs: string;
}> = {
  English: {
    login: "Log In",
    signup: "Sign Up",
    premiumMatchmaking: "Premium Matchmaking Engine",
    meetReal: "Meet Real",
    peopleNearYou: "People Near You.",
    heroDesc: "Ready to swipe right on your next adventure? Meet genuine, selfie-verified singles who share your passions, values, and relationship goals.",
    createAccount: "Create Account",
    loginToSpark: "Log In to Spark",
    realUsers: "100% Real Users",
    secureEncryption: "SSL Secure Encryption",
    howItWorks: "How Spark Works",
    howItWorksDesc: "Our matching interface is optimized for genuine conversations and high success rates.",
    step1Title: "Create a Profile",
    step1Desc: "Add beautiful photos, select your unique interests, state your relationship goals, and verify your account in minutes.",
    step2Title: "Swipe & Match",
    step2Desc: "Swipe right to like a profile, left to pass. If they like you back, it's a Match! Our compatibility score highlights commonalities.",
    step3Title: "Start Talking",
    step3Desc: "Unlock instant private messaging. Exchange text, emojis, and simulated images in a secure environment.",
    safetyFirst: "Safety & Security First",
    peaceOfMind: "Your Peace of Mind is Our Top Priority",
    safetyDesc: "Dating should be fun and secure. That's why Spark incorporates industry-leading safety tools to detect bad actors, fake listings, and maintain a respectful community.",
    safetyTips: [
      {
        title: "Selfie Verification",
        desc: "Our users take a quick real-time selfie to earn a blue checkmark, ensuring you only talk to real people."
      },
      {
        title: "Encrypted Messaging",
        desc: "All personal chats and shared pictures are fully secured and can be reported or blocked instantly."
      },
      {
        title: "No-Tolerance Anti-Spam",
        desc: "Our automated systems and 24/7 admin moderators quickly catch and ban bots and fake profiles."
      }
    ],
    verifiedCommunity: "Verified Community",
    verifiedCommunityDesc: "Over 82% of Spark profiles undergo multi-factor photo or phone verification. Look for the blue checkmark!",
    joinSafeDating: "Join Safe Dating Now",
    successStories: "Spark Success Stories",
    successStoriesDesc: "Real people, real matches, and lifetime connections born right here on Spark.",
    testimonials: [
      {
        name: "Marcus & Sarah",
        story: "We matched over our mutual love for sourdough bread and UX design. Two years later, we are engaged! Thank you for making it so easy to meet genuine people nearby.",
        image: "https://images.unsplash.com/photo-1516575307446-5fcd979248a7?auto=format&fit=crop&w=400&q=80",
        location: "San Francisco, CA"
      },
      {
        name: "David & Sofia",
        story: "I liked his architectural sketches and he liked my gallery curator bio. Our first date was at SFMOMA, and we've been inseparable ever since. Real connections do happen!",
        image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
        location: "Sausalito, CA"
      }
    ],
    goUnlimited: "Go Unlimited with Spark Premium",
    premiumTitle: "See Who Likes You & Get Unlimited Swipes",
    premiumDesc: "Unlock the full dating potential. Priority inbox placement, advanced filters, see profile visitors, and match instantly.",
    viewPremium: "View Premium Membership Options",
    rightsReserved: "All rights reserved.",
    safetyCenter: "Safety Center",
    privacyPolicy: "Privacy Policy",
    termsOfService: "Terms of Service",
    cookiePolicy: "Cookie Policy",
    faq: "FAQ",
    contactUs: "Contact Us"
  },
  Spanish: {
    login: "Iniciar Sesión",
    signup: "Registrarse",
    premiumMatchmaking: "Motor de Emparejamiento Premium",
    meetReal: "Conoce Gente",
    peopleNearYou: "Real Cerca de Ti.",
    heroDesc: "¿Listo para deslizar a la derecha en tu próxima aventura? Conoce a personas solteras genuinas y con selfis verificadas que comparten tus pasiones, valores y objetivos de relación.",
    createAccount: "Crear Cuenta",
    loginToSpark: "Iniciar Sesión en Spark",
    realUsers: "Usuarios 100% Reales",
    secureEncryption: "Encriptación Segura SSL",
    howItWorks: "Cómo Funciona Spark",
    howItWorksDesc: "Nuestra interfaz de emparejamiento está optimizada para conversaciones genuinas y altas tasas de éxito.",
    step1Title: "Crea un Perfil",
    step1Desc: "Sube fotos hermosas, selecciona tus intereses únicos, indica tus metas de relación y verifica tu cuenta en minutos.",
    step2Title: "Desliza y Conecta",
    step2Desc: "Desliza a la derecha si te gusta un perfil, o a la izquierda para pasar. Si también les gustas, ¡es una coincidencia! Nuestra puntuación de compatibilidad destaca los puntos en común.",
    step3Title: "Empieza a Hablar",
    step3Desc: "Desbloquea mensajería privada instantánea. Intercambia mensajes de texto, emojis e imágenes simuladas en un entorno seguro.",
    safetyFirst: "Seguridad y Confianza Primero",
    peaceOfMind: "Tu Tranquilidad es Nuestra Máxima Prioridad",
    safetyDesc: "Tener citas debe ser divertido y seguro. Es por eso que Spark incorpora herramientas de seguridad líderes en la industria para detectar malos actores, perfiles falsos y mantener una comunidad respetuosa.",
    safetyTips: [
      {
        title: "Verificación de Selfis",
        desc: "Nuestros usuarios se toman una selfi rápida en tiempo real para obtener una marca de verificación azul, asegurando que hables con personas reales."
      },
      {
        title: "Mensajería Encriptada",
        desc: "Todos los chats personales y las fotos compartidas están completamente protegidos y se pueden reportar o bloquear al instante."
      },
      {
        title: "Cero Tolerancia al Spam",
        desc: "Nuestros sistemas automatizados y moderadores administradores 24/7 detectan y eliminan rápidamente bots y perfiles falsos."
      }
    ],
    verifiedCommunity: "Comunidad Verificada",
    verifiedCommunityDesc: "Más del 82% de los perfiles de Spark pasan por verificación de fotos o de teléfono de múltiples factores. ¡Busca la marca de verificación azul!",
    joinSafeDating: "Únete a Citas Seguras Ahora",
    successStories: "Historias de Éxito de Spark",
    successStoriesDesc: "Personas reales, parejas reales y conexiones de por vida nacidas aquí mismo en Spark.",
    testimonials: [
      {
        name: "Marcus y Sarah",
        story: "Coincidimos por nuestro amor mutuo por el pan de masa madre y el diseño UX. ¡Dos años después, estamos comprometidos! Gracias por hacer tan fácil conocer gente genuina cerca.",
        image: "https://images.unsplash.com/photo-1516575307446-5fcd979248a7?auto=format&fit=crop&w=400&q=80",
        location: "San Francisco, CA"
      },
      {
        name: "David y Sofia",
        story: "Me gustaron sus bocetos de arquitectura y a él mi biografía de curadora de galerías. Nuestra primera cita fue en el SFMOMA y desde entonces hemos sido inseparables. ¡Las conexiones reales sí ocurren!",
        image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
        location: "Sausalito, CA"
      }
    ],
    goUnlimited: "Sé Ilimitado con Spark Premium",
    premiumTitle: "Mira Quién Te Gusta y Obtén Deslizamientos Ilimitados",
    premiumDesc: "Desbloquea todo el potencial de las citas. Ubicación de bandeja de entrada prioritaria, filtros avanzados, ver visitantes del perfil y emparejar al instante.",
    viewPremium: "Ver Opciones de Membresía Premium",
    rightsReserved: "Todos los derechos reservados.",
    safetyCenter: "Centro de Seguridad",
    privacyPolicy: "Política de Privacidad",
    termsOfService: "Términos de Servicio",
    cookiePolicy: "Política de Cookies",
    faq: "Preguntas Frecuentes",
    contactUs: "Contáctanos"
  },
  French: {
    login: "Connexion",
    signup: "S'inscrire",
    premiumMatchmaking: "Moteur de Matchmaking Premium",
    meetReal: "Rencontrez de",
    peopleNearYou: "Vraies Personnes Près de Vous.",
    heroDesc: "Prêt à swiper vers la droite pour votre prochaine aventure ? Rencontrez des célibataires authentiques, vérifiés par selfie, qui partagent vos passions, vos valeurs et vos objectifs relationnels.",
    createAccount: "Créer un Compte",
    loginToSpark: "Se Connecter à Spark",
    realUsers: "100% Vrais Utilisateurs",
    secureEncryption: "Cryptage Sécurisé SSL",
    howItWorks: "Comment Fonctionne Spark",
    howItWorksDesc: "Notre interface de mise en relation est optimisée pour des conversations authentiques et des taux de réussite élevés.",
    step1Title: "Créez un Profil",
    step1Desc: "Ajoutez de superbes photos, sélectionnez vos intérêts uniques, indiquez vos objectifs relationnels et vérifiez votre compte en quelques minutes.",
    step2Title: "Swipez & Matchez",
    step2Desc: "Swipez vers la droite pour aimer un profil, vers la gauche pour passer. Si c'est réciproque, c'est un Match ! Notre score de compatibilité met en avant vos points communs.",
    step3Title: "Commencez à Discuter",
    step3Desc: "Débloquez la messagerie privée instantanée. Échangez des textes, des emojis et des images simulées dans un environnement sécurisé.",
    safetyFirst: "La Sécurité Avant Tout",
    peaceOfMind: "Votre Tranquillité d'Esprit est Notre Priorité Absolue",
    safetyDesc: "Les rencontres doivent être amusantes et sécurisées. C'est pourquoi Spark intègre des outils de sécurité de pointe pour détecter les mauvais acteurs, les faux profils et maintenir une communauté respectueuse.",
    safetyTips: [
      {
        title: "Vérification par Selfie",
        desc: "Nos utilisateurs prennent un selfie rapide en temps réel pour obtenir un badge bleu de vérification, garantissant que vous ne parlez qu'à de vraies personnes."
      },
      {
        title: "Messagerie Chiffrée",
        desc: "Tous vos chats personnels et photos partagées sont entièrement sécurisés et peuvent être signalés ou bloqués instantanément."
      },
      {
        title: "Anti-Spam Tolérance Zéro",
        desc: "Nos systèmes automatisés et nos modérateurs disponibles 24h/24 et 7j/7 détectent et bannissent rapidement les bots et les faux profils."
      }
    ],
    verifiedCommunity: "Communauté Vérifiée",
    verifiedCommunityDesc: "Plus de 82% des profils Spark font l'objet d'une vérification photo ou téléphonique multi-facteurs. Recherchez le coche bleu !",
    joinSafeDating: "Rejoignez des Rencontres Sécurisées",
    successStories: "Histoires de Réussite Spark",
    successStoriesDesc: "De vraies personnes, de vrais couples et des connexions pour la vie nées ici même sur Spark.",
    testimonials: [
      {
        name: "Marcus et Sarah",
        story: "Nous avons matché grâce à notre amour mutuel pour le pain au levain et le design UX. Deux ans plus tard, nous sommes fiancés ! Merci de rendre les rencontres si simples.",
        image: "https://images.unsplash.com/photo-1516575307446-5fcd979248a7?auto=format&fit=crop&w=400&q=80",
        location: "San Francisco, CA"
      },
      {
        name: "David et Sofia",
        story: "J'ai aimé ses croquis d'architecture et il a aimé ma bio de conservatrice de galerie. Notre premier rendez-vous était au SFMOMA, et nous ne nous sommes plus quittés depuis. Les vraies connexions existent !",
        image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
        location: "Sausalito, CA"
      }
    ],
    goUnlimited: "Passez à l'Illimité avec Spark Premium",
    premiumTitle: "Découvrez Qui Vous Apprécie & Obtenez des Swipes Illimités",
    premiumDesc: "Libérez tout le potentiel des rencontres. Placement prioritaire de la boîte de réception, filtres avancés, visites de profil visibles et match instantané.",
    viewPremium: "Voir les Options d'Abonnement Premium",
    rightsReserved: "Tous droits réservés.",
    safetyCenter: "Centre de Sécurité",
    privacyPolicy: "Politique de Confidentialité",
    termsOfService: "Conditions d'Utilisation",
    cookiePolicy: "Politique relative aux Cookies",
    faq: "FAQ",
    contactUs: "Nous Contacter"
  },
  German: {
    login: "Einloggen",
    signup: "Registrieren",
    premiumMatchmaking: "Premium-Vermittlungssystem",
    meetReal: "Triff echte",
    peopleNearYou: "Menschen in deiner Nähe.",
    heroDesc: "Bereit für das nächste Abenteuer? Triff echte, per Selfie verifizierte Singles, die deine Leidenschaften, Werte und Beziehungsziele teilen.",
    createAccount: "Konto Erstellen",
    loginToSpark: "Bei Spark Einloggen",
    realUsers: "100% Echte Nutzer",
    secureEncryption: "SSL-Verschlüsselung",
    howItWorks: "So Funktioniert Spark",
    howItWorksDesc: "Unsere Benutzeroberfläche ist für echte Gespräche und hohe Erfolgsquoten optimiert.",
    step1Title: "Profil Erstellen",
    step1Desc: "Füge schöne Fotos hinzu, wähle deine Interessen aus, gib deine Beziehungsziele an und verifiziere dein Konto in wenigen Minuten.",
    step2Title: "Swipen & Matchen",
    step2Desc: "Swipe nach rechts für ein Like, nach links zum Überspringen. Wenn du auch gemocht wirst, ist es ein Match! Unser Kompatibilitätswert zeigt Gemeinsamkeiten auf.",
    step3Title: "Gespräch Starten",
    step3Desc: "Schalte sofortiges privates Messaging frei. Tausche Texte, Emojis und simulierte Bilder in einer sicheren Umgebung aus.",
    safetyFirst: "Sicherheit & Vertrauen Zuerst",
    peaceOfMind: "Deine Sorgenfreiheit ist Unsere Höchste Priorität",
    safetyDesc: "Dating soll Spaß machen und sicher sein. Deshalb integriert Spark branchenführende Sicherheitswerkzeuge, um betrügerische Aktivitäten zu erkennen und eine respektvolle Community zu wahren.",
    safetyTips: [
      {
        title: "Selfie-Verifizierung",
        desc: "Unsere Nutzer machen ein schnelles Selfie in Echtzeit, um ein blaues Häkchen zu erhalten. So sprichst du nur mit echten Menschen."
      },
      {
        title: "Verschlüsselte Chats",
        desc: "Alle persönlichen Chats und geteilten Bilder sind vollständig gesichert und können sofort gemeldet oder blockiert werden."
      },
      {
        title: "Keine Toleranz für Spam",
        desc: "Unsere automatisierten Systeme und 24/7-Administratoren sperren Bots und gefälschte Profile im Handumdrehen."
      }
    ],
    verifiedCommunity: "Verifizierte Community",
    verifiedCommunityDesc: "Über 82% der Spark-Profile durchlaufen eine Multi-Faktor-Foto- oder Telefonverifizierung. Achte auf das blaue Häkchen!",
    joinSafeDating: "Jetzt Sicher Daten",
    successStories: "Erfolgsgeschichten von Spark",
    successStoriesDesc: "Echte Menschen, echte Matches und lebenslange Verbindungen, die hier auf Spark entstanden sind.",
    testimonials: [
      {
        name: "Marcus & Sarah",
        story: "Wir haben uns über unsere gemeinsame Liebe zu Sauerteigbrot und UX-Design gefunden. Zwei Jahre später sind wir verlobt! Danke, dass es so einfach ist, echte Menschen zu treffen.",
        image: "https://images.unsplash.com/photo-1516575307446-5fcd979248a7?auto=format&fit=crop&w=400&q=80",
        location: "San Francisco, CA"
      },
      {
        name: "David & Sofia",
        story: "Mir gefielen seine Architekturskizzen und ihm gefiel meine Kuratorinnen-Bio. Unser erstes Date was im SFMOMA und seitdem sind wir unzertrennlich. Echte Verbindungen gibt es wirklich!",
        image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
        location: "Sausalito, CA"
      }
    ],
    goUnlimited: "Grenzenlos mit Spark Premium",
    premiumTitle: "Sieh, wer dich mag & erhalte unbegrenzt Swipes",
    premiumDesc: "Schöpfe das volle Dating-Potenzial aus. Priorisierter Posteingang, erweiterte Filter, Profilbesucher sehen und sofort matchen.",
    viewPremium: "Premium-Optionen Anzeigen",
    rightsReserved: "Alle Rechte vorbehalten.",
    safetyCenter: "Sicherheitscenter",
    privacyPolicy: "Datenschutzrichtlinie",
    termsOfService: "Nutzungsbedingungen",
    cookiePolicy: "Cookie-Richtlinie",
    faq: "FAQ",
    contactUs: "Kontaktieren Sie uns"
  }
};

export default function LandingPage({ onStartSignUp, onStartLogin }: LandingPageProps) {
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [showLangMenu, setShowLangMenu] = useState(false);

  // Retrieve translation dictionary for selected language
  const t = translations[selectedLanguage] || translations.English;

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-pink-500 selection:text-white" id="landing-container">
      {/* Dynamic Animated Particle/Gradients Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(254,60,114,0.06),transparent_45%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,120,84,0.06),transparent_45%)] pointer-events-none" />

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200 px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2 cursor-pointer">
          <Flame className="w-8 h-8 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-400 fill-pink-500" />
          <span className="text-2xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-400">
            spark
          </span>
        </div>

        <div className="flex items-center space-x-4">
          {/* Language Selector */}
          <div className="relative">
            <button 
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="hidden md:flex items-center space-x-1.5 text-sm font-medium text-slate-600 hover:text-pink-600 transition bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-full cursor-pointer"
            >
              <Languages className="w-4 h-4" />
              <span>{selectedLanguage}</span>
            </button>
            {showLangMenu && (
              <div className="absolute right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-2xl p-1 w-36 z-50 text-sm">
                {['English', 'Spanish', 'French', 'German'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setSelectedLanguage(lang);
                      setShowLangMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-800 transition cursor-pointer"
                  >
                    {lang}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button 
            onClick={onStartLogin}
            className="text-sm font-semibold text-slate-600 hover:text-pink-600 transition cursor-pointer"
            id="nav-login-btn"
          >
            {t.login}
          </button>
          
          <button 
            onClick={onStartSignUp}
            className="text-sm font-bold bg-gradient-to-r from-pink-500 to-orange-400 hover:opacity-95 active:scale-95 text-white transition px-5 py-2 rounded-full shadow-lg shadow-pink-500/10 cursor-pointer"
            id="nav-signup-btn"
          >
            {t.signup}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-4 md:px-8 pt-12 pb-24 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 text-left">
        <div className="flex-1 space-y-6 text-center lg:text-left z-10">
          <div className="inline-flex items-center space-x-2 bg-pink-500/10 border border-pink-500/10 px-3 py-1 rounded-full text-xs font-bold text-pink-600 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 fill-pink-500/10" />
            <span>{t.premiumMatchmaking}</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none text-slate-800">
            {t.meetReal} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-400">
              {t.peopleNearYou}
            </span>
          </h1>

          <p className="text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
            {t.heroDesc}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
            <button
              onClick={onStartSignUp}
              className="w-full sm:w-auto text-lg font-extrabold bg-gradient-to-r from-pink-500 to-orange-400 px-8 py-4 rounded-full shadow-xl shadow-pink-500/15 hover:shadow-pink-500/25 hover:scale-[1.02] active:scale-95 transition flex items-center justify-center space-x-2 cursor-pointer text-white"
              id="hero-create-acc-btn"
            >
              <span>{t.createAccount}</span>
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              onClick={onStartLogin}
              className="w-full sm:w-auto text-lg font-bold bg-slate-100 hover:bg-slate-200 border border-slate-200 px-8 py-4 rounded-full transition flex items-center justify-center cursor-pointer text-slate-800"
              id="hero-login-btn"
            >
              {t.loginToSpark}
            </button>
          </div>

          <div className="flex items-center justify-center lg:justify-start space-x-6 text-xs text-slate-500 pt-6">
            <div className="flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>{t.realUsers}</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Lock className="w-4 h-4 text-emerald-600" />
              <span>{t.secureEncryption}</span>
            </div>
          </div>
        </div>

        {/* Hero Interactive UI Grid Mockup */}
        <div className="flex-1 relative w-full max-w-md lg:max-w-none mx-auto">
          <div className="relative z-10 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="relative group overflow-hidden rounded-3xl border border-slate-200 aspect-[3/4] bg-slate-50 shadow-xl transition hover:border-pink-500/30">
                <img 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80" 
                  alt="Sarah" 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex flex-col justify-end p-4 text-white text-left">
                  <div className="flex items-center space-x-1.5">
                    <span className="font-bold text-lg">Sarah, 26</span>
                    <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full inline-block animate-pulse" />
                  </div>
                  <p className="text-xs text-slate-200">UX Designer • 4 miles</p>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-3xl border border-slate-200 aspect-[3/3] bg-slate-50 shadow-xl transition hover:border-pink-500/30">
                <img 
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80" 
                  alt="Marcus" 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex flex-col justify-end p-4 text-white text-left">
                  <div className="flex items-center space-x-1.5">
                    <span className="font-bold text-base">Marcus, 28</span>
                    <span className="text-xs bg-sky-500 text-white px-1.5 py-0.5 rounded-md font-black">PREMIUM</span>
                  </div>
                  <p className="text-xs text-slate-200">Software Engineer</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-8">
              <div className="relative group overflow-hidden rounded-3xl border border-slate-200 aspect-[3/3] bg-slate-50 shadow-xl transition hover:border-pink-500/30">
                <img 
                  src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80" 
                  alt="Elena" 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex flex-col justify-end p-4 text-white text-left">
                  <span className="font-bold text-base">Elena, 24</span>
                  <p className="text-xs text-slate-200">Music Teacher</p>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-3xl border border-slate-200 aspect-[3/4] bg-slate-50 shadow-xl transition hover:border-pink-500/30">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" 
                  alt="Chloe" 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex flex-col justify-end p-4 text-white text-left">
                  <div className="flex items-center space-x-1.5">
                    <span className="font-bold text-lg">Chloe, 27</span>
                    <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full inline-block animate-pulse" />
                  </div>
                  <p className="text-xs text-slate-200">PhD Researcher</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Subtle Decorative elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-pink-500/5 blur-3xl rounded-full -z-10" />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-slate-50 border-y border-slate-200 py-24 px-4 md:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-black text-slate-800">{t.howItWorks}</h2>
            <p className="text-slate-500 max-w-md mx-auto">
              {t.howItWorksDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="bg-white border border-slate-200 p-8 rounded-3xl space-y-4 relative overflow-hidden group hover:border-pink-500/20 hover:shadow-lg transition duration-300">
              <div className="w-12 h-12 rounded-2xl bg-pink-500/10 flex items-center justify-center text-pink-600 font-black text-xl">
                1
              </div>
              <h3 className="text-xl font-bold flex items-center space-x-2 text-slate-800">
                <Users className="w-5 h-5 text-pink-500" />
                <span>{t.step1Title}</span>
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {t.step1Desc}
              </p>
            </div>

            <div className="bg-white border border-slate-200 p-8 rounded-3xl space-y-4 relative overflow-hidden group hover:border-orange-500/20 hover:shadow-lg transition duration-300">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-600 font-black text-xl">
                2
              </div>
              <h3 className="text-xl font-bold flex items-center space-x-2 text-slate-800">
                <Heart className="w-5 h-5 text-orange-500 fill-orange-500/20" />
                <span>{t.step2Title}</span>
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {t.step2Desc}
              </p>
            </div>

            <div className="bg-white border border-slate-200 p-8 rounded-3xl space-y-4 relative overflow-hidden group hover:border-pink-500/20 hover:shadow-lg transition duration-300">
              <div className="w-12 h-12 rounded-2xl bg-pink-500/10 flex items-center justify-center text-pink-600 font-black text-xl">
                3
              </div>
              <h3 className="text-xl font-bold flex items-center space-x-2 text-slate-800">
                <MessageSquare className="w-5 h-5 text-pink-500" />
                <span>{t.step3Title}</span>
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {t.step3Desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Safety & Trust Section */}
      <section className="py-24 px-4 md:px-8 max-w-5xl mx-auto text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/10 px-3 py-1 rounded-full text-xs font-bold text-emerald-600 uppercase tracking-widest">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t.safetyFirst}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-800">
              {t.peaceOfMind}
            </h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              {t.safetyDesc}
            </p>
            <div className="space-y-4">
              {t.safetyTips.map((tip, idx) => (
                <div key={idx} className="flex items-start space-x-3 bg-slate-50 border border-slate-200 p-4 rounded-2xl">
                  <div className="w-5 h-5 rounded bg-emerald-500/15 flex items-center justify-center shrink-0 text-emerald-600 font-bold mt-0.5 text-xs">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{tip.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed mt-0.5">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-pink-500/10 blur-3xl rounded-full" />
            <div className="relative z-10 bg-gradient-to-tr from-pink-500 to-orange-400 p-8 rounded-[40px] shadow-2xl max-w-sm text-center space-y-6 text-white">
              <ShieldCheck className="w-16 h-16 text-white mx-auto filter drop-shadow-md" />
              <div className="space-y-2">
                <h3 className="text-2xl font-black">{t.verifiedCommunity}</h3>
                <p className="text-sm text-white/95 leading-relaxed">
                  {t.verifiedCommunityDesc}
                </p>
              </div>
              <button
                onClick={onStartSignUp}
                className="w-full font-bold bg-white text-slate-800 px-6 py-3 rounded-full hover:bg-slate-50 active:scale-95 transition cursor-pointer shadow-md"
              >
                {t.joinSafeDating}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-slate-50 border-t border-slate-200 py-24 px-4 md:px-8">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-black text-slate-800">{t.successStories}</h2>
            <p className="text-slate-500 max-w-md mx-auto">
              {t.successStoriesDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t.testimonials.map((tItem, idx) => (
              <div key={idx} className="bg-white border border-slate-200 p-8 rounded-3xl flex flex-col md:flex-row gap-6 items-center md:items-start text-left shadow-sm">
                <img 
                  src={tItem.image} 
                  alt={tItem.name} 
                  className="w-24 h-24 rounded-2xl object-cover border-2 border-pink-500/20 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="space-y-3 text-center md:text-left">
                  <p className="text-slate-600 italic text-sm leading-relaxed">
                    "{tItem.story}"
                  </p>
                  <div>
                    <h4 className="font-extrabold text-pink-600">{tItem.name}</h4>
                    <p className="text-xs text-slate-400">{tItem.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Membership Banner */}
      <section className="py-24 px-4 md:px-8 max-w-4xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center space-x-1 bg-gradient-to-r from-amber-500/10 to-pink-500/10 border border-amber-500/20 px-4 py-1.5 rounded-full text-xs font-black text-amber-600 uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>{t.goUnlimited}</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-black leading-tight max-w-2xl mx-auto text-slate-800">
          {t.premiumTitle}
        </h2>
        <p className="text-slate-500 max-w-lg mx-auto text-base leading-relaxed">
          {t.premiumDesc}
        </p>
        <button
          onClick={onStartSignUp}
          className="bg-gradient-to-r from-pink-500 via-orange-400 to-amber-500 font-extrabold text-white text-lg px-8 py-4 rounded-full shadow-2xl hover:opacity-95 hover:scale-[1.02] active:scale-95 transition cursor-pointer"
        >
          {t.viewPremium}
        </button>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-12 px-4 md:px-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div className="space-y-2">
            <div className="flex items-center justify-center md:justify-start space-x-2">
              <Flame className="w-5 h-5 text-pink-500 fill-pink-500" />
              <span className="font-extrabold text-sm text-slate-800">spark</span>
            </div>
            <p>© 2026 Spark Interactive, LLC. {t.rightsReserved}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className="hover:text-pink-600 transition">{t.safetyCenter}</a>
            <a href="#" className="hover:text-pink-600 transition">{t.privacyPolicy}</a>
            <a href="#" className="hover:text-pink-600 transition">{t.termsOfService}</a>
            <a href="#" className="hover:text-pink-600 transition">{t.cookiePolicy}</a>
            <a href="#" className="hover:text-pink-600 transition">{t.faq}</a>
            <a href="#" className="hover:text-pink-600 transition">{t.contactUs}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
