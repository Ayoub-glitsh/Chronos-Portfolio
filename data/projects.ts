import { IconType } from 'react-icons';
import { 
  FiFilm, 
  FiUsers, 
  FiMapPin, 
  FiTruck, 
  FiAlertTriangle, 
  FiSun, 
  FiMusic 
} from 'react-icons/fi';

export interface Project {
  id: number;
  title: string;
  year: string;
  description: string;
  category: string;
  icon: IconType;
  image: string;
  gradient: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Gestion de Musée Cinématographique",
    year: "2009",
    description: "Un système spécialisé pour l'archivage et la gestion d'artefacts cinématographiques historiques, assurant la préservation du patrimoine cinématographique grâce au suivi numérique et au catalogage de pointe.",
    category: "Patrimoine & Culture",
    icon: FiFilm,
    image: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?q=80&w=2070&auto=format&fit=crop",
    gradient: "from-blue-600/20 to-indigo-900/40"
  },
  {
    id: 2,
    title: "Plateforme de Gestion de Casting",
    year: "2010",
    description: "Connecter le talent à l'opportunité. Une plateforme robuste conçue pour que les directeurs de casting puissent repérer, gérer et planifier les auditions pour des productions cinématographiques de grande envergure.",
    category: "Cinéma & Casting",
    icon: FiUsers,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2076&auto=format&fit=crop",
    gradient: "from-orange-600/20 to-red-900/40"
  },
  {
    id: 3,
    title: "Portail de Promotion Touristique",
    year: "2012",
    description: "Une expérience numérique immersive mettant en valeur les monuments locaux et les trésors culturels. Conçu pour stimuler l'engagement international grâce à une narration visuelle époustouflante.",
    category: "Tourisme & Promotion",
    icon: FiMapPin,
    image: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=1974&auto=format&fit=crop",
    gradient: "from-emerald-600/20 to-teal-900/40"
  },
  {
    id: 4,
    title: "Système de Gestion de Location de Voitures",
    year: "2014",
    description: "Simplification de la logistique pour le secteur de la mobilité. Une suite complète pour le suivi de la flotte, la gestion des réservations et la facturation automatisée.",
    category: "Transport & Mobilité",
    icon: FiTruck,
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=2070&auto=format&fit=crop",
    gradient: "from-sky-600/20 to-blue-900/40"
  },
  {
    id: 5,
    title: "Système de Détection et d'Alerte Incendie",
    year: "2016",
    description: "La sécurité par l'innovation. Un système de surveillance alimenté par l'IA qui détecte les anomalies thermiques en temps réel, fournissant des alertes instantanées aux premiers secours.",
    category: "Sécurité & Prévention",
    icon: FiAlertTriangle,
    image: "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?q=80&w=2070&auto=format&fit=crop",
    gradient: "from-rose-600/20 to-red-900/40"
  },
  {
    id: 6,
    title: "Plateforme de Coopérative Agricole",
    year: "2023",
    description: "Responsabiliser les agriculteurs grâce aux données. Un écosystème collaboratif pour le partage des ressources, la prévision des rendements et l'accès au marché.",
    category: "Agriculture & Coopératives",
    icon: FiSun,
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=2070&auto=format&fit=crop",
    gradient: "from-green-600/20 to-emerald-900/40"
  },
  {
    id: 7,
    title: "Application de Gestion de Centre Culturel",
    year: "2024",
    description: "Un hub central pour les arts. Facilitant la programmation d'événements, l'engagement des membres et la gestion des installations pour des institutions culturelles dynamiques.",
    category: "Culture & Art",
    icon: FiMusic,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    gradient: "from-purple-600/20 to-fuchsia-900/40"
  }
];
