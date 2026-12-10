import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectService, Project } from '../../services/project.service';
import { ProjectCardComponent } from '../project-card/project-card.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ProjectCardComponent],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent implements OnInit {
  projects: Project[] = [];
  categories: string[] = ['Tous'];
  selectedCategory = 'Tous';
  isLoading = true;
  errorMessage = '';

  constructor(private projectService: ProjectService) { }

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.projectService.getProjects().subscribe({
      next: (data) => {
        if (data && data.length > 0) {
          // ✅ Données de l'API
          this.projects = data;
          console.log('✅ Projets chargés depuis l\'API:', data.length);
        } else {
          // ⚠️ API vide, utiliser les données mock
          this.projects = this.getMockProjects();
          console.log('⚠️ API vide, utilisation des données mock');
        }
        this.extractCategories();
        this.isLoading = false;
      },
      error: (error) => {
        // ❌ Erreur, utiliser les données mock
        console.log('❌ Erreur API, utilisation des données mock');
        this.projects = this.getMockProjects();
        this.extractCategories();
        this.isLoading = false;
      }
    });
  }

  // Extraire les catégories uniques des technologies
  extractCategories(): void {
    const allTechs = this.projects.flatMap(p => p.technologies);
    const uniqueCategories = ['Tous', ...new Set(allTechs.map(tech => 
      tech.split(' ')[0] // Prend le premier mot comme catégorie
    ))];
    this.categories = uniqueCategories.slice(0, 10); // Limiter à 10
  }

  filterProjects(category: string): void {
    this.selectedCategory = category;
  }

  get filteredProjects(): Project[] {
    if (this.selectedCategory === 'Tous') {
      return this.projects;
    }
    return this.projects.filter(p =>
      p.technologies.some(tech =>
        tech.toLowerCase().includes(this.selectedCategory.toLowerCase())
      )
    );
  }

  trackByProjectId(index: number, project: Project): string {
    return project._id || index.toString();
  }

  private getMockProjects(): Project[] {
  return [
    {
      _id: '1',
      title: 'Portfolio Personnel',
      description: 'Site portfolio créé avec Angular pour présenter mes projets et compétences.',
      imageUrl: 'assets/porfolio.png',
      technologies: ['Angular'],
      githubUrl: 'https://github.com/nirina3040/NirinaOlivier',
      liveUrl: 'https://youtu.be/8NUI1O6kbwY',
      featured: true,
      createdAt: new Date('2026-05-10')
    },
    {
      _id: '2',
      title: 'Gestion de Pharmacie',
      description: 'Application web complète de gestion de pharmacie permettant la gestion des médicaments, des stocks, des ventes, des factures et des demandes clients avec tableau de bord interactif, notifications en temps réel et export PDF.',
      imageUrl: 'assets/pharmacie.png', 
      technologies: ['Angular', 'Express', 'PostgreSQL'],
      githubUrl: 'https://github.com/nirina3040/pharmacie/',
      liveUrl: 'https://youtu.be/X5bmoUrgxOI',
      featured: false,
      createdAt: new Date('2024-05-13')
    },
    {
      _id: '3',
      title: 'Plateforme E-commerce Complète',
      description: 'Une plateforme e-commerce complète avec permettant la gestion de produits, panier d\'achat, commandes, paiement sécurisé et une interface d\'administration pour la gestion complète de la boutique en ligne.',
      imageUrl: 'assets/vitrine.png', 
      technologies: ['Angular', 'Express', 'PostgreSQL'],
      githubUrl: 'https://github.com/nirina3040/Vitrine',
      liveUrl: 'https://youtu.be/SmdkRE4x6dk',
      featured: false,
      createdAt: new Date('2024-03-10')
    },
    {
      _id: '4',
      title: 'Application Ford Algorithm',
      description: 'Outil web de recherche opérationnelle pour calculer et visualiser les chemins critiques dans un graphe de tâches via l\'algorithme de FORD',
      imageUrl: 'assets/ford.png', 
      technologies: ['Angular', 'Python'],
      githubUrl: 'https://github.com/nirina3040/FORD_MAX_MIN',
      liveUrl: 'https://youtu.be/og8jEWxqr4k',
      featured: true,
      createdAt: new Date('2026-04-10')
    },
    {
      _id: '5',
      title: 'Gestion de vokatra',
      description: 'Développement d\'une application web de gestion intégrée des ventes, collectes et paiements pour une église, permettant aux administrateurs, secrétaires, caissiers et collecteurs mobiles de gérer les activités, produits, transactions et dettes via des interfaces dédiées sur PC et mobile.',
      imageUrl: 'assets/vokatra.png',
      technologies: ['Angular', 'Express', 'PostgreSQL'],
      githubUrl: 'https://github.com/nirina3040/',
      liveUrl: 'https://www.youtube.com/watch?v=votre-video',
      featured: false,
      createdAt: new Date('2026-05-15')
    },
    {
      _id: '6',
      title: 'Motivation Education Prediction',
      description: 'Motivation Education Prediction est une application intelligente conçue pour aider les utilisateurs à améliorer leur motivation, leur apprentissage et leur prise de décision grâce à l\’analyse des données et à l\’intelligence artificielle',
      imageUrl: 'assets/apex.png',
      technologies: ['Flutter', 'Python'],
      githubUrl: 'https://github.com/RNO-Nirina-Olivier',
      liveUrl: 'https://youtu.be/bRSKyGKnd5A',
      featured: false,
      createdAt: new Date('2026-05-10')
    },
        {
      _id: '7',
      title: 'WiFi QR Analyzer',
      description: 'Le projet WiFi QR Analyzer est une application web développée avec Angular permettant de scanner et d\’analyser des QR Codes Wi-Fi afin d\’extraire automatiquement les informations du réseau (SSID, type de sécurité et mot de passe). Il offre une interface moderne et intuitive pour importer une image, avec affichage clair des résultats et gestion de l\’historique des scans',
      imageUrl: 'assets/wifi.png',
      technologies: ['Angular'],
      githubUrl: 'https://github.com/nirina3040/wifi',
      liveUrl: 'https://rno-wifi-qr-analyser.onrender.com/',
      featured: false,
      createdAt: new Date('2026-05-10')
    },
      {
    _id: '8',
    title: 'AlgoCode Test',
    description: 'AlgoCode Test est une plateforme web interactive dédiée à l\’entraînement et à l\’évaluation des compétences en algorithmique et en programmation C et C++. Elle permet aux utilisateurs de réaliser différents tests et exercices, de répondre aux questions proposées et d\’obtenir leurs résultats afin de suivre leur progression. La plateforme offre une interface simple et intuitive adaptée à l\’apprentissage et à l\’évaluation des connaissances en programmation.',
    imageUrl: 'assets/algocode.png',
    technologies: ['Angular', 'Express'],
    githubUrl: 'https://github.com/nirina3040/front_eduteur',
    liveUrl: 'https://rno-eduteur.onrender.com/',
    featured: false,
    createdAt: new Date('2026-09-08')
  },
  {
    _id: '9',
    title: 'Reseau de Petrie',
    description: 'Conception et modélisation d’un système automatisé de production, de stockage et de vissage des vis à l’aide d’un Réseau de Pétri permettant de coordonner la machine de production et les deux robots R1 et R2.',
    imageUrl: 'assets/rdp.png',
    technologies: ['Angular', 'Express'],
    githubUrl: 'https://github.com/nirina3040/',
    liveUrl: 'https://youtu.be/C-LIMCfbg-k',
    featured: false,
    createdAt: new Date('2026-09-08')
  },
  {
    _id: '10',
    title: 'JAVA HIBERNATE',
    description: 'Application web de gestion des salles de classe développée en Java avec Hibernate/MySQL, JSP et Bootstrap, incluant authentification par rôles, recherche instantanée, vue calendrier, export PDF et tableaux de bord statistiques',
    imageUrl: 'assets/hibernate.png',
    technologies: ['Java', 'JSP','Hibernate', 'MySQL'],
    githubUrl: 'https://github.com/nirina3040/',
    liveUrl: 'https://youtu.be/vlOaXHafKYc',
    featured: false,
    createdAt: new Date('2026-09-08')
  },
  {
    _id: '11',
    title: 'GESTION DE DOCUMENT',
    description: 'Gestion électronique des documents avec application mobile de numérisation',
    imageUrl: 'assets/document.png',
    technologies: ['Angular', 'Express', 'PostgreSQL'],
    githubUrl: 'https://github.com/nirina3040/',
    liveUrl: 'https://rno-documentation.onrender.com/',
    featured: false,
    createdAt: new Date('2026-09-16')
  },
  {
    _id: '12',
    title: 'PLATFORM WEB SIG',
    description: 'Application Android qui partage la dernière position GPS de l\'appareil, consultable en temps réel sur une plateforme web',
    imageUrl: 'assets/sig.png',
    technologies: ['Angular', 'Express', 'PostgreSQL'],
    githubUrl: 'https://github.com/nirina3040/',
    liveUrl: 'https://rno-websig.onrender.com/',
    featured: false,
    createdAt: new Date('2026-09-16')
  },
 {
    _id: '13',
    title: 'SOAP ET SOCKET',
    description: 'Tsenabiby est une application web développée avec Angular et Spring Boot permettant de gérer et de consulter des publications grâce aux services Web SOAP',
    imageUrl: 'assets/soap.png',
    technologies: ['Angular', 'Spring Boot'],
    githubUrl: 'https://github.com/nirina3040/',
    liveUrl: 'https://rno-soap-socket.onrender.com/',
    featured: false,
    createdAt: new Date('2026-09-16')
  },
    {
    _id: '14',
    title: 'DÉPÔT MÉDICAL',
    description: 'Application web PWA de gestion de dépôt médical et de pharmacie en gros (commandes, workflow logistique temps réel, gestion de stock FEFO, lots, inventaires, retours/avoirs, fournisseurs et facturation) développée avec Angular 17, Node.js/Express, Socket.IO et PostgreSQL.',
    imageUrl: 'assets/medical.png',
    technologies: ['Angular', 'Node.js', 'Express', 'Socket.IO', 'PostgreSQL'],
    githubUrl: 'https://github.com/nirina3040/depot_medical.git',
    liveUrl: 'https://youtu.be/FKkxIl0ekI0',
    featured: true,
    createdAt: new Date('2026-12-10')
  }
  ];
}
}