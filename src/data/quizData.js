// Quiz data for ISO 27001:2022 requirements
// Each question has:
// - id: question number
// - text: the requirement statement
// - isRequirement: whether it IS a real requirement of ISO 27001:2022
// - article: correct article (if isRequirement is true)
// - paragraphs: array of correct paragraph path (if applicable)
// - explanation: explanation in French

export const articleOptions = [
  "4 Contexte",
  "5 Leadership",
  "6 Planification",
  "7 Support",
  "8 Réalisation",
  "9 Performance",
  "10 Amélioration",
  "A.5 Mesures organisationnelles",
  "A.6 Mesures liées aux personnes",
  "A.7 Mesures physiques",
  "A.8 Mesures technologiques",
];

export const paragraphOptions = {
  "4 Contexte": [
    "4.1 L'organisation et son contexte",
    "4.2 Parties intéressées",
    "4.3 Domaine d'application",
    "4.4 SMSI",
  ],
  "5 Leadership": [
    "5.1 Leadership et engagement",
    "5.2 Politique",
    "5.3 Rôles, responsabilités et autorités",
  ],
  "6 Planification": [
    "6.1 Actions face aux risques et opportunités",
    "6.2 Objectifs de sécurité de l'information",
    "6.3 Planification des changements",
  ],
  "6.1 Actions face aux risques et opportunités": [
    "6.1.1 Généralités",
    "6.1.2 Appréciation des risques",
    "6.1.3 Traitement des risques",
  ],
  "7 Support": [
    "7.1 Ressources",
    "7.2 Compétence",
    "7.3 Sensibilisation",
    "7.4 Communication",
    "7.5 Informations documentées",
  ],
  "7.5 Informations documentées": [
    "7.5.1 Généralités",
    "7.5.2 Création et mise à jour",
    "7.5.3 Maîtrise des informations documentées",
  ],
  "8 Réalisation": [
    "8.1 Planification et maîtrise opérationnelles",
    "8.2 Appréciation des risques",
    "8.3 Traitement des risques",
  ],
  "9 Performance": [
    "9.1 Inspection, analyse et évaluation",
    "9.2 Audit interne",
    "9.3 Revue de direction",
  ],
  "9.2 Audit interne": [
    "9.2.1 Généralités",
    "9.2.2 Programme d'audit interne",
  ],
  "9.3 Revue de direction": [
    "9.3.1 Généralités",
    "9.3.2 Éléments d'entrée",
    "9.3.3 Résultats de la revue de direction",
  ],
  "10 Amélioration": [
    "10.1 Amélioration continue",
    "10.2 Non-conformité et action corrective",
  ],
};

export const quizQuestions = [
  {
    id: 1,
    text: "Des accords de confidentialité ou de non-divulgation doivent être identifiés, documentés, régulièrement révisés et signés",
    isRequirement: true,
    article: "A.6 Mesures liées aux personnes",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.6 « Mesures liées aux personnes ». La mesure A.6.6 concerne les accords de confidentialité ou de non-divulgation qui doivent refléter les besoins de l'organisme en matière de protection des informations.",
  },
  {
    id: 2,
    text: "Des copies de sauvegarde de l'information, des logiciels et des systèmes doivent être conservées et testées régulièrement",
    isRequirement: true,
    article: "A.8 Mesures technologiques",
    paragraphs: [],
    explanation:
      "Cette exigence relève de l'Annexe A.8 « Mesures technologiques ». La mesure A.8.13 traite de la sauvegarde des informations : des copies de sauvegarde doivent être tenues à jour et testées régulièrement conformément à la politique de sauvegarde convenue.",
  },
  {
    id: 3,
    text: "Des mesures de sécurité physique pour les bureaux, les salles et les installations doivent être conçues et mises en œuvre",
    isRequirement: true,
    article: "A.7 Mesures physiques",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.7 « Mesures physiques ». La mesure A.7.3 porte sur la sécurité des bureaux, des salles et des installations pour empêcher tout accès physique non autorisé, tout dommage ou toute interférence.",
  },
  {
    id: 4,
    text: "Des principes de codage sécurisé doivent être appliqués au développement des logiciels",
    isRequirement: true,
    article: "A.8 Mesures technologiques",
    paragraphs: [],
    explanation:
      "Cette exigence relève de l'Annexe A.8 « Mesures technologiques ». La mesure A.8.28 exige que des principes d'ingénierie de la sécurité des systèmes soient établis, documentés, tenus à jour et appliqués, incluant le codage sécurisé.",
  },
  {
    id: 5,
    text: "Des procédures et des mesures doivent être mises en œuvre pour gérer de manière sécurisée l'installation de logiciels",
    isRequirement: true,
    article: "A.8 Mesures technologiques",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.8 « Mesures technologiques ». La mesure A.8.19 concerne l'installation de logiciels sur les systèmes opérationnels, qui doit être gérée de manière sécurisée avec des procédures appropriées.",
  },
  {
    id: 6,
    text: "Des processus pour les tests de sécurité doivent être définis et mis en œuvre au cours du cycle de vie de développement",
    isRequirement: true,
    article: "A.8 Mesures technologiques",
    paragraphs: [],
    explanation:
      "Cette exigence relève de l'Annexe A.8 « Mesures technologiques ». La mesure A.8.29 exige que des processus de test de sécurité soient définis et mis en œuvre pendant le cycle de développement pour valider le respect des exigences de sécurité.",
  },
  {
    id: 7,
    text: "Des règles d'utilisation correcte et des procédures de traitement des informations doivent être identifiées, documentées et mises en œuvre",
    isRequirement: true,
    article: "A.5 Mesures organisationnelles",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.5 « Mesures organisationnelles ». La mesure A.5.10 porte sur l'utilisation correcte de l'information et des actifs associés : les règles d'utilisation acceptable doivent être identifiées, documentées et mises en œuvre.",
  },
  {
    id: 8,
    text: "Des règles visant à contrôler l'accès physique et logique doivent être définies et mises en œuvre",
    isRequirement: true,
    article: "A.5 Mesures organisationnelles",
    paragraphs: [],
    explanation:
      "Cette exigence relève de l'Annexe A.5 « Mesures organisationnelles ». La mesure A.5.15 concerne le contrôle d'accès : des règles visant à contrôler l'accès physique et logique aux informations et autres actifs associés doivent être établies et mises en œuvre.",
  },
  {
    id: 9,
    text: "Des règles, procédures ou accords sur le transfert des informations doivent être mis en place",
    isRequirement: true,
    article: "A.5 Mesures organisationnelles",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.5 « Mesures organisationnelles ». La mesure A.5.14 concerne le transfert de l'information : des règles, procédures ou accords de transfert doivent être mis en place pour tous les types d'installations de transfert.",
  },
  {
    id: 10,
    text: "L'accès aux sites web externes doit être géré pour réduire l'exposition aux contenus malveillants",
    isRequirement: true,
    article: "A.8 Mesures technologiques",
    paragraphs: [],
    explanation:
      "Cette exigence relève de l'Annexe A.8 « Mesures technologiques ». La mesure A.8.23 concerne le filtrage web : l'accès aux sites web externes doit être géré pour réduire l'exposition à du contenu malveillant.",
  },
  {
    id: 11,
    text: "L'accès en lecture et en écriture au code source doit être géré de manière appropriée",
    isRequirement: true,
    article: "A.8 Mesures technologiques",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.8 « Mesures technologiques ». La mesure A.8.4 concerne l'accès au code source : l'accès en lecture et en écriture au code source, aux outils de développement et aux bibliothèques de logiciels doit être géré de manière appropriée.",
  },
  {
    id: 12,
    text: "L'attribution et l'utilisation des droits d'accès privilégiés doivent être limités et gérées",
    isRequirement: true,
    article: "A.8 Mesures technologiques",
    paragraphs: [],
    explanation:
      "Cette exigence relève de l'Annexe A.8 « Mesures technologiques ». La mesure A.8.2 concerne les droits d'accès privilégiés : l'attribution et l'utilisation de droits d'accès privilégiés doivent être restreintes et gérées.",
  },
  {
    id: 13,
    text: "L'entreprise doit conserver des informations documentées appropriées comme preuves des compétences du personnel",
    isRequirement: true,
    article: "7 Support",
    paragraphs: ["7.2 Compétence"],
    explanation:
      "Cette exigence se trouve dans l'article 7 « Support », paragraphe 7.2 « Compétence ». L'organisme doit conserver des informations documentées appropriées comme preuves de la compétence du personnel effectuant un travail ayant une incidence sur les performances de sécurité de l'information.",
  },
  {
    id: 14,
    text: "L'entreprise doit conserver des informations documentées sur l'amélioration continue",
    isRequirement: false,
    article: null,
    paragraphs: [],
    explanation:
      "Ce n'est PAS une exigence spécifiée dans l'ISO 27001:2022. La norme exige l'amélioration continue du SMSI (article 10.1) mais ne demande pas spécifiquement de conserver des informations documentées sur l'amélioration continue elle-même.",
  },
  {
    id: 15,
    text: "L'entreprise doit conserver des informations documentées sur la sensibilisation du personnel",
    isRequirement: false,
    article: null,
    paragraphs: [],
    explanation:
      "Ce n'est PAS une exigence spécifiée dans l'ISO 27001:2022. La norme exige que les personnes soient sensibilisées (article 7.3) mais ne requiert pas explicitement de conserver des informations documentées sur cette sensibilisation.",
  },
  {
    id: 16,
    text: "L'entreprise doit conserver des informations documentées sur le leadership de la direction",
    isRequirement: false,
    article: null,
    paragraphs: [],
    explanation:
      "Ce n'est PAS une exigence spécifiée dans l'ISO 27001:2022. La norme exige que la direction fasse preuve de leadership (article 5.1), mais ne demande pas de conserver des informations documentées spécifiques sur le leadership.",
  },
  {
    id: 17,
    text: "L'entreprise doit conserver des informations documentées sur les objectifs liés à la sécurité de l'information",
    isRequirement: true,
    article: "6 Planification",
    paragraphs: ["6.2 Objectifs de sécurité de l'information"],
    explanation:
      "Cette exigence se trouve dans l'article 6 « Planification », paragraphe 6.2 « Objectifs de sécurité de l'information ». L'organisme doit conserver des informations documentées sur les objectifs de sécurité de l'information.",
  },
  {
    id: 18,
    text: "L'entreprise doit conserver des informations documentées sur les résultats du traitement des risques de sécurité de l'information",
    isRequirement: true,
    article: "8 Réalisation",
    paragraphs: ["8.3 Traitement des risques"],
    explanation:
      "Cette exigence se trouve dans l'article 8 « Réalisation », paragraphe 8.3 « Traitement des risques ». L'organisme doit conserver des informations documentées sur les résultats du traitement des risques de sécurité de l'information.",
  },
  {
    id: 19,
    text: "L'entreprise doit conserver des informations documentées sur sa communication",
    isRequirement: false,
    article: null,
    paragraphs: [],
    explanation:
      "Ce n'est PAS une exigence spécifiée dans l'ISO 27001:2022. La norme exige la communication interne et externe (article 7.4), mais ne requiert pas de conserver des informations documentées spécifiquement sur la communication.",
  },
  {
    id: 20,
    text: "L'entreprise doit conserver des informations documentées sur son contexte",
    isRequirement: false,
    article: null,
    paragraphs: [],
    explanation:
      "Ce n'est PAS une exigence spécifiée dans l'ISO 27001:2022. La norme exige de déterminer le contexte (article 4.1) mais ne demande pas explicitement de conserver des informations documentées sur celui-ci.",
  },
  {
    id: 21,
    text: "L'entreprise doit continuellement améliorer la pertinence, l'adéquation et l'efficacité du SMSI",
    isRequirement: true,
    article: "10 Amélioration",
    paragraphs: ["10.1 Amélioration continue"],
    explanation:
      "Cette exigence se trouve dans l'article 10 « Amélioration », paragraphe 10.1 « Amélioration continue ». L'organisme doit améliorer continuellement la pertinence, l'adéquation et l'efficacité du système de management de la sécurité de l'information.",
  },
  {
    id: 22,
    text: "L'entreprise doit définir et appliquer un processus d'appréciation des risques de sécurité de l'information",
    isRequirement: true,
    article: "6 Planification",
    paragraphs: [
      "6.1 Actions face aux risques et opportunités",
      "6.1.2 Appréciation des risques",
    ],
    explanation:
      "Cette exigence se trouve dans l'article 6 « Planification », paragraphe 6.1 « Actions face aux risques et opportunités », sous-paragraphe 6.1.2 « Appréciation des risques ». L'organisme doit définir et appliquer un processus d'appréciation des risques de sécurité de l'information.",
  },
  {
    id: 23,
    text: "L'entreprise doit définir et appliquer un processus de traitement des risques de sécurité de l'information",
    isRequirement: true,
    article: "6 Planification",
    paragraphs: [
      "6.1 Actions face aux risques et opportunités",
      "6.1.3 Traitement des risques",
    ],
    explanation:
      "Cette exigence se trouve dans l'article 6 « Planification », paragraphe 6.1 « Actions face aux risques et opportunités », sous-paragraphe 6.1.3 « Traitement des risques ». L'organisme doit définir et appliquer un processus de traitement des risques de sécurité de l'information.",
  },
  {
    id: 24,
    text: "L'entreprise doit définir les critères d'audit et le périmètre de chaque audit",
    isRequirement: true,
    article: "9 Performance",
    paragraphs: ["9.2 Audit interne", "9.2.2 Programme d'audit interne"],
    explanation:
      "Cette exigence se trouve dans l'article 9 « Performance », paragraphe 9.2 « Audit interne », sous-paragraphe 9.2.2 « Programme d'audit interne ». L'organisme doit planifier, établir, mettre en œuvre et tenir à jour un ou des programmes d'audit, incluant la définition des critères et du périmètre de chaque audit.",
  },
  {
    id: 25,
    text: "L'entreprise doit déterminer les besoins de communication interne et externe",
    isRequirement: true,
    article: "7 Support",
    paragraphs: ["7.4 Communication"],
    explanation:
      "Cette exigence se trouve dans l'article 7 « Support », paragraphe 7.4 « Communication ». L'organisme doit déterminer les besoins de communication interne et externe pertinents pour le SMSI, incluant sur quels sujets, à quel moment, avec qui et comment communiquer.",
  },
  {
    id: 26,
    text: "L'entreprise doit déterminer les enjeux externes et internes pertinents",
    isRequirement: true,
    article: "4 Contexte",
    paragraphs: ["4.1 L'organisation et son contexte"],
    explanation:
      "Cette exigence se trouve dans l'article 4 « Contexte », paragraphe 4.1 « L'organisation et son contexte ». L'organisme doit déterminer les enjeux externes et internes qui sont pertinents par rapport à sa finalité et qui influent sur sa capacité à atteindre les résultats attendus de son SMSI.",
  },
  {
    id: 27,
    text: "L'entreprise doit déterminer les parties intéressées",
    isRequirement: true,
    article: "4 Contexte",
    paragraphs: ["4.2 Parties intéressées"],
    explanation:
      "Cette exigence se trouve dans l'article 4 « Contexte », paragraphe 4.2 « Parties intéressées ». L'organisme doit déterminer les parties intéressées qui sont pertinentes pour le SMSI ainsi que les exigences de ces parties intéressées.",
  },
  {
    id: 28,
    text: "L'entreprise doit établir, mettre en œuvre, tenir à jour et améliorer continuellement un SMSI",
    isRequirement: true,
    article: "4 Contexte",
    paragraphs: ["4.4 SMSI"],
    explanation:
      "Cette exigence se trouve dans l'article 4 « Contexte », paragraphe 4.4 « Système de management de la sécurité de l'information ». L'organisme doit établir, mettre en œuvre, tenir à jour et améliorer de façon continue un SMSI, y compris les processus nécessaires et leurs interactions.",
  },
  {
    id: 29,
    text: "L'entreprise doit évaluer les performances de sécurité de l'information",
    isRequirement: true,
    article: "9 Performance",
    paragraphs: ["9.1 Inspection, analyse et évaluation"],
    explanation:
      "Cette exigence se trouve dans l'article 9 « Performance », paragraphe 9.1 « Surveillance, mesure, analyse et évaluation ». L'organisme doit évaluer les performances de sécurité de l'information et l'efficacité du SMSI.",
  },
  {
    id: 30,
    text: "L'entreprise doit fournir un mécanisme au personnel pour déclarer rapidement les événements liés à la sécurité de l'information",
    isRequirement: true,
    article: "A.6 Mesures liées aux personnes",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.6 « Mesures liées aux personnes ». La mesure A.6.8 concerne la déclaration des événements liés à la sécurité de l'information : l'organisme doit fournir un mécanisme permettant au personnel de déclarer les événements observés ou suspectés de manière rapide.",
  },
  {
    id: 31,
    text: "L'entreprise doit identifier et fournir les ressources nécessaires à l'établissement, la mise en œuvre, la tenue à jour et l'amélioration continue du SMSI",
    isRequirement: true,
    article: "7 Support",
    paragraphs: ["7.1 Ressources"],
    explanation:
      "Cette exigence se trouve dans l'article 7 « Support », paragraphe 7.1 « Ressources ». L'organisme doit identifier et fournir les ressources nécessaires à l'établissement, la mise en œuvre, la tenue à jour et l'amélioration continue du SMSI.",
  },
  {
    id: 32,
    text: "L'entreprise doit identifier et respecter les exigences relatives à la protection de la vie privée",
    isRequirement: true,
    article: "A.5 Mesures organisationnelles",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.5 « Mesures organisationnelles ». La mesure A.5.34 concerne la vie privée et la protection des données à caractère personnel (DCP) : l'organisme doit identifier et satisfaire aux exigences relatives à la préservation de la vie privée et à la protection des DCP.",
  },
  {
    id: 33,
    text: "L'entreprise doit mettre en œuvre des procédures appropriées pour protéger les droits de propriété intellectuelle",
    isRequirement: true,
    article: "A.5 Mesures organisationnelles",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.5 « Mesures organisationnelles ». La mesure A.5.32 concerne les droits de propriété intellectuelle : l'organisme doit mettre en œuvre des procédures appropriées pour protéger les droits de propriété intellectuelle.",
  },
  {
    id: 34,
    text: "L'entreprise doit mettre en œuvre le plan de traitement des risques de sécurité de l'information",
    isRequirement: true,
    article: "8 Réalisation",
    paragraphs: ["8.3 Traitement des risques"],
    explanation:
      "Cette exigence se trouve dans l'article 8 « Réalisation », paragraphe 8.3 « Traitement des risques ». L'organisme doit mettre en œuvre le plan de traitement des risques de sécurité de l'information et conserver les informations documentées sur les résultats.",
  },
  {
    id: 35,
    text: "L'entreprise doit planifier comment maintenir la sécurité de l'information pendant une perturbation",
    isRequirement: true,
    article: "A.5 Mesures organisationnelles",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.5 « Mesures organisationnelles ». La mesure A.5.30 concerne la préparation des TIC pour la continuité d'activité : l'organisme doit planifier comment maintenir la sécurité de l'information à un niveau approprié lors d'une perturbation.",
  },
  {
    id: 36,
    text: "L'entreprise doit procéder régulièrement à la surveillance, à la révision, à l'évaluation et à la gestion des changements des pratiques de sécurité de l'information du fournisseur",
    isRequirement: true,
    article: "A.5 Mesures organisationnelles",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.5 « Mesures organisationnelles ». La mesure A.5.22 concerne la surveillance, la révision et la gestion des changements des services des fournisseurs. L'organisme doit surveiller, réviser, évaluer et gérer les changements des pratiques de sécurité de l'information des fournisseurs.",
  },
  {
    id: 37,
    text: "L'entreprise doit réaliser des appréciations des risques de sécurité de l'information à des intervalles planifiés",
    isRequirement: true,
    article: "8 Réalisation",
    paragraphs: ["8.2 Appréciation des risques"],
    explanation:
      "Cette exigence se trouve dans l'article 8 « Réalisation », paragraphe 8.2 « Appréciation des risques de sécurité de l'information ». L'organisme doit réaliser des appréciations des risques de sécurité de l'information à des intervalles planifiés ou lorsque des changements significatifs surviennent.",
  },
  {
    id: 38,
    text: "L'entreprise doit réaliser des audits internes à des intervalles planifiés",
    isRequirement: true,
    article: "9 Performance",
    paragraphs: ["9.2 Audit interne", "9.2.1 Généralités"],
    explanation:
      "Cette exigence se trouve dans l'article 9 « Performance », paragraphe 9.2 « Audit interne », sous-paragraphe 9.2.1 « Généralités ». L'organisme doit réaliser des audits internes à des intervalles planifiés pour fournir des informations permettant de déterminer si le SMSI est conforme.",
  },
  {
    id: 39,
    text: "L'entreprise doit s'assurer que les processus, produits ou services fournis en externe sont contrôlés",
    isRequirement: true,
    article: "8 Réalisation",
    paragraphs: ["8.1 Planification et maîtrise opérationnelles"],
    explanation:
      "Cette exigence se trouve dans l'article 8 « Réalisation », paragraphe 8.1 « Planification et maîtrise opérationnelles ». L'organisme doit s'assurer que les processus, produits ou services fournis en externe qui sont pertinents pour le SMSI sont maîtrisés.",
  },
  {
    id: 40,
    text: "L'information transitant par la messagerie électronique doit être surveillée par la direction",
    isRequirement: false,
    article: null,
    paragraphs: [],
    explanation:
      "Ce n'est PAS une exigence spécifiée dans l'ISO 27001:2022. La norme ne demande pas que la direction surveille l'information transitant par la messagerie électronique. Ce type de surveillance directe n'est pas une exigence de la norme.",
  },
  {
    id: 41,
    text: "La cartographie des processus doit être établie et documentée",
    isRequirement: false,
    article: null,
    paragraphs: [],
    explanation:
      "Ce n'est PAS une exigence spécifiée dans l'ISO 27001:2022. Contrairement à d'autres normes de management, l'ISO 27001 n'exige pas explicitement l'établissement d'une cartographie des processus documentée.",
  },
  {
    id: 42,
    text: "La direction doit affirmer son engagement en faveur du SMSI",
    isRequirement: true,
    article: "5 Leadership",
    paragraphs: ["5.1 Leadership et engagement"],
    explanation:
      "Cette exigence se trouve dans l'article 5 « Leadership », paragraphe 5.1 « Leadership et engagement ». La direction doit démontrer son leadership et son engagement vis-à-vis du SMSI en s'assurant que la politique et les objectifs sont établis et compatibles avec l'orientation stratégique.",
  },
  {
    id: 43,
    text: "La direction doit confirmer son engagement par rapport à l'orientation client",
    isRequirement: false,
    article: null,
    paragraphs: [],
    explanation:
      "Ce n'est PAS une exigence spécifiée dans l'ISO 27001:2022. L'orientation client est une exigence de l'ISO 9001 (management de la qualité), mais pas de l'ISO 27001 qui est centrée sur la sécurité de l'information.",
  },
  {
    id: 44,
    text: "La direction doit établir la politique de sécurité de l'information",
    isRequirement: true,
    article: "5 Leadership",
    paragraphs: ["5.2 Politique"],
    explanation:
      "Cette exigence se trouve dans l'article 5 « Leadership », paragraphe 5.2 « Politique ». La direction doit établir une politique de sécurité de l'information qui est appropriée à la finalité de l'organisme, qui inclut les objectifs de sécurité de l'information et qui fournit un cadre pour les définir.",
  },
  {
    id: 45,
    text: "La direction doit faire preuve de leadership",
    isRequirement: true,
    article: "5 Leadership",
    paragraphs: ["5.1 Leadership et engagement"],
    explanation:
      "Cette exigence se trouve dans l'article 5 « Leadership », paragraphe 5.1 « Leadership et engagement ». La direction doit faire preuve de leadership et d'engagement vis-à-vis du SMSI.",
  },
  {
    id: 46,
    text: "La direction doit s'assurer que les responsabilités et autorités sont attribuées et communiquées",
    isRequirement: true,
    article: "5 Leadership",
    paragraphs: ["5.3 Rôles, responsabilités et autorités"],
    explanation:
      "Cette exigence se trouve dans l'article 5 « Leadership », paragraphe 5.3 « Rôles, responsabilités et autorités au sein de l'organisme ». La direction doit s'assurer que les responsabilités et autorités des rôles pertinents pour la sécurité de l'information sont attribuées et communiquées au sein de l'organisme.",
  },
  {
    id: 47,
    text: "La maîtrise des équipements de surveillance et de mesure doit être déterminée",
    isRequirement: false,
    article: null,
    paragraphs: [],
    explanation:
      "Ce n'est PAS une exigence spécifiée dans l'ISO 27001:2022. Cette exigence est typique de l'ISO 9001 (management de la qualité). L'ISO 27001 ne demande pas spécifiquement la maîtrise des équipements de surveillance et de mesure.",
  },
  {
    id: 48,
    text: "La politique d'utilisation des mesures cryptographiques doit être validée par la direction",
    isRequirement: false,
    article: null,
    paragraphs: [],
    explanation:
      "Ce n'est PAS une exigence spécifiée dans l'ISO 27001:2022. Bien que la mesure A.8.24 traite de l'utilisation de la cryptographie, la norme n'exige pas spécifiquement que la politique d'utilisation des mesures cryptographiques soit « validée par la direction ».",
  },
  {
    id: 49,
    text: "La politique de contrôle d'accès doit être validée par la direction",
    isRequirement: false,
    article: null,
    paragraphs: [],
    explanation:
      "Ce n'est PAS une exigence spécifiée dans l'ISO 27001:2022. Bien que la mesure A.5.15 traite du contrôle d'accès, la norme n'exige pas spécifiquement que la politique de contrôle d'accès soit « validée par la direction ».",
  },
  {
    id: 50,
    text: "La réponse aux incidents liés à la sécurité de l'information doit être conforme aux procédures documentées",
    isRequirement: true,
    article: "A.5 Mesures organisationnelles",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.5 « Mesures organisationnelles ». La mesure A.5.26 concerne la réponse aux incidents liés à la sécurité de l'information : les incidents doivent être traités conformément aux procédures documentées.",
  },
  {
    id: 51,
    text: "La revue de direction doit prendre en considération les opportunités d'amélioration continue",
    isRequirement: true,
    article: "9 Performance",
    paragraphs: ["9.3 Revue de direction", "9.3.2 Éléments d'entrée"],
    explanation:
      "Cette exigence se trouve dans l'article 9 « Performance », paragraphe 9.3 « Revue de direction », sous-paragraphe 9.3.2 « Éléments d'entrée de la revue de direction ». La revue de direction doit prendre en considération les opportunités d'amélioration continue.",
  },
  {
    id: 52,
    text: "La revue de direction doit prendre en considération les retours d'information des parties intéressées",
    isRequirement: true,
    article: "9 Performance",
    paragraphs: ["9.3 Revue de direction", "9.3.2 Éléments d'entrée"],
    explanation:
      "Cette exigence se trouve dans l'article 9 « Performance », paragraphe 9.3 « Revue de direction », sous-paragraphe 9.3.2 « Éléments d'entrée de la revue de direction ». Les éléments d'entrée de la revue de direction doivent inclure les retours d'information des parties intéressées.",
  },
  {
    id: 53,
    text: "Le cycle de vie complet des identités doit être géré",
    isRequirement: true,
    article: "A.5 Mesures organisationnelles",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.5 « Mesures organisationnelles ». La mesure A.5.16 concerne la gestion des identités : le cycle de vie complet des identités doit être géré.",
  },
  {
    id: 54,
    text: "Le SMSI doit inclure les informations documentées exigées par l'ISO 27001",
    isRequirement: true,
    article: "7 Support",
    paragraphs: ["7.5 Informations documentées", "7.5.1 Généralités"],
    explanation:
      "Cette exigence se trouve dans l'article 7 « Support », paragraphe 7.5 « Informations documentées », sous-paragraphe 7.5.1 « Généralités ». Le SMSI de l'organisme doit inclure les informations documentées exigées par la présente norme internationale.",
  },
  {
    id: 55,
    text: "Les actions correctives doivent être appropriées aux conséquences des non-conformités rencontrées",
    isRequirement: true,
    article: "10 Amélioration",
    paragraphs: ["10.2 Non-conformité et action corrective"],
    explanation:
      "Cette exigence se trouve dans l'article 10 « Amélioration », paragraphe 10.2 « Non-conformité et action corrective ». Les actions correctives mises en œuvre doivent être appropriées aux effets des non-conformités rencontrées.",
  },
  {
    id: 56,
    text: "Les changements du SMSI doivent être réalisés de façon planifiée",
    isRequirement: true,
    article: "6 Planification",
    paragraphs: ["6.3 Planification des changements"],
    explanation:
      "Cette exigence se trouve dans l'article 6 « Planification », paragraphe 6.3 « Planification des changements ». Lorsque l'organisme détermine la nécessité de modifier le SMSI, les changements doivent être réalisés de façon planifiée.",
  },
  {
    id: 57,
    text: "Les exigences de sécurité de l'information appropriées doivent être mises en place et convenues avec chaque fournisseur",
    isRequirement: true,
    article: "A.5 Mesures organisationnelles",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.5 « Mesures organisationnelles ». La mesure A.5.20 concerne la prise en compte de la sécurité de l'information dans les accords avec les fournisseurs : des exigences pertinentes de sécurité de l'information doivent être établies et convenues avec chaque fournisseur.",
  },
  {
    id: 58,
    text: "Les fonctions et responsabilités liées à la sécurité de l'information doivent être définies et attribuées selon les besoins de l'entreprise",
    isRequirement: true,
    article: "A.5 Mesures organisationnelles",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.5 « Mesures organisationnelles ». La mesure A.5.2 concerne les fonctions et responsabilités liées à la sécurité de l'information, qui doivent être définies et attribuées conformément aux besoins de l'organisme.",
  },
  {
    id: 59,
    text: "Les informations documentées d'origine externe doivent être approuvées",
    isRequirement: false,
    article: null,
    paragraphs: [],
    explanation:
      "Ce n'est PAS une exigence spécifiée dans l'ISO 27001:2022. La norme exige que les informations documentées d'origine externe soient identifiées et maîtrisées (article 7.5.3), mais ne demande pas qu'elles soient approuvées.",
  },
  {
    id: 60,
    text: "Les informations documentées d'origine externe doivent être identifiées comme il convient et maîtrisées",
    isRequirement: true,
    article: "7 Support",
    paragraphs: [
      "7.5 Informations documentées",
      "7.5.3 Maîtrise des informations documentées",
    ],
    explanation:
      "Cette exigence se trouve dans l'article 7 « Support », paragraphe 7.5 « Informations documentées », sous-paragraphe 7.5.3 « Maîtrise des informations documentées ». Les informations documentées d'origine externe que l'organisme juge nécessaires doivent être identifiées comme il convient et maîtrisées.",
  },
  {
    id: 61,
    text: "Les informations doivent être classifiées conformément aux besoins de sécurité de l'information",
    isRequirement: true,
    article: "A.5 Mesures organisationnelles",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.5 « Mesures organisationnelles ». La mesure A.5.12 concerne la classification de l'information : les informations doivent être classifiées en fonction des besoins de sécurité de l'information de l'organisme sur la base de la confidentialité, de l'intégrité, de la disponibilité.",
  },
  {
    id: 62,
    text: "Les informations doivent être supprimées lorsqu'elles ne sont plus nécessaires",
    isRequirement: true,
    article: "A.8 Mesures technologiques",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.8 « Mesures technologiques ». La mesure A.8.10 concerne la suppression de l'information : les informations stockées dans les systèmes d'information, les appareils ou tout autre support de stockage doivent être supprimées lorsqu'elles ne sont plus nécessaires.",
  },
  {
    id: 63,
    text: "Les informations relatives aux menaces liées à la sécurité de l'information doivent être collectées et analysées",
    isRequirement: true,
    article: "A.5 Mesures organisationnelles",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.5 « Mesures organisationnelles ». La mesure A.5.7 concerne la veille sur les menaces : les informations relatives aux menaces liées à la sécurité de l'information doivent être collectées et analysées pour produire des renseignements sur les menaces.",
  },
  {
    id: 64,
    text: "Les limites et l'applicabilité du domaine d'application du SMSI doivent être déterminées",
    isRequirement: true,
    article: "4 Contexte",
    paragraphs: ["4.3 Domaine d'application"],
    explanation:
      "Cette exigence se trouve dans l'article 4 « Contexte », paragraphe 4.3 « Détermination du domaine d'application du SMSI ». L'organisme doit déterminer les limites et l'applicabilité du SMSI afin d'établir son domaine d'application, en tenant compte des enjeux externes et internes.",
  },
  {
    id: 65,
    text: "Les locaux doivent être continuellement surveillés pour empêcher l'accès physique non autorisé",
    isRequirement: true,
    article: "A.7 Mesures physiques",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.7 « Mesures physiques ». La mesure A.7.4 concerne la surveillance de la sécurité physique : les locaux doivent être continuellement surveillés pour détecter tout accès physique non autorisé.",
  },
  {
    id: 66,
    text: "Les mesures de sécurité physique aux bureaux, aux salles et aux équipements doivent être validées par la direction",
    isRequirement: false,
    article: null,
    paragraphs: [],
    explanation:
      "Ce n'est PAS une exigence spécifiée dans l'ISO 27001:2022. La norme exige que des mesures de sécurité physique soient conçues et mises en œuvre (A.7.3), mais ne demande pas spécifiquement qu'elles soient « validées par la direction ».",
  },
  {
    id: 67,
    text: "Les moyens de traitement de l'information doivent être protégés contre les coupures de courant et autres perturbations causées par des défaillances des services support",
    isRequirement: true,
    article: "A.7 Mesures physiques",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.7 « Mesures physiques ». La mesure A.7.11 concerne les services généraux : les moyens de traitement de l'information doivent être protégés contre les coupures de courant et autres perturbations causées par des défaillances des services généraux.",
  },
  {
    id: 68,
    text: "Les objectifs de sécurité de l'information doivent être communiqués",
    isRequirement: true,
    article: "6 Planification",
    paragraphs: ["6.2 Objectifs de sécurité de l'information"],
    explanation:
      "Cette exigence se trouve dans l'article 6 « Planification », paragraphe 6.2 « Objectifs de sécurité de l'information ». Les objectifs de sécurité de l'information doivent être cohérents avec la politique, mesurables, communiqués, mis à jour selon les besoins et disponibles sous forme d'informations documentées.",
  },
  {
    id: 69,
    text: "Les personnes effectuant un travail sous le contrôle de l'entreprise doivent être sensibilisées à la politique de sécurité de l'information",
    isRequirement: true,
    article: "7 Support",
    paragraphs: ["7.3 Sensibilisation"],
    explanation:
      "Cette exigence se trouve dans l'article 7 « Support », paragraphe 7.3 « Sensibilisation ». Les personnes effectuant un travail sous le contrôle de l'organisme doivent être sensibilisées à la politique de sécurité de l'information, à leur contribution à l'efficacité du SMSI et aux implications de toute non-conformité.",
  },
  {
    id: 70,
    text: "Les réseaux et les terminaux réseau doivent être sécurisés, gérés et contrôlés",
    isRequirement: true,
    article: "A.8 Mesures technologiques",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.8 « Mesures technologiques ». La mesure A.8.20 concerne la sécurité des réseaux : les réseaux et les dispositifs réseau doivent être sécurisés, gérés et contrôlés pour protéger l'information au sein des systèmes et des applications.",
  },
  {
    id: 71,
    text: "Les résultats de la revue de direction doivent inclure les décisions relatives aux opportunités d'amélioration continue",
    isRequirement: true,
    article: "9 Performance",
    paragraphs: [
      "9.3 Revue de direction",
      "9.3.3 Résultats de la revue de direction",
    ],
    explanation:
      "Cette exigence se trouve dans l'article 9 « Performance », paragraphe 9.3 « Revue de direction », sous-paragraphe 9.3.3 « Résultats de la revue de direction ». Les éléments de sortie de la revue de direction doivent inclure les décisions relatives aux opportunités d'amélioration continue.",
  },
  {
    id: 72,
    text: "Les supports de stockage doivent être gérés tout au long de leur cycle de vie",
    isRequirement: true,
    article: "A.7 Mesures physiques",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.7 « Mesures physiques ». La mesure A.7.10 concerne les supports de stockage : les supports de stockage doivent être gérés tout au long de leur cycle de vie d'acquisition, d'utilisation, de transport et de mise au rebut.",
  },
  {
    id: 73,
    text: "Les tâches et les domaines de responsabilité incompatibles doivent être séparés",
    isRequirement: true,
    article: "A.5 Mesures organisationnelles",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.5 « Mesures organisationnelles ». La mesure A.5.3 concerne la séparation des tâches : les tâches et les domaines de responsabilité incompatibles doivent être séparés pour réduire les risques de modification non autorisée ou non intentionnelle.",
  },
  {
    id: 74,
    text: "Les vérifications des références de tous les candidats à l'embauche doivent être réalisées avant qu'ils n'intègrent l'entreprise",
    isRequirement: true,
    article: "A.6 Mesures liées aux personnes",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.6 « Mesures liées aux personnes ». La mesure A.6.1 concerne la sélection des personnes : les vérifications des références de tous les candidats doivent être réalisées avant leur entrée dans l'organisme, conformément aux lois, réglementations et éthique applicables.",
  },
  {
    id: 75,
    text: "Lorsqu'une non-conformité se produit, l'entreprise doit réagir à la non-conformité, et le cas échéant agir pour la maîtriser et la corriger",
    isRequirement: true,
    article: "10 Amélioration",
    paragraphs: ["10.2 Non-conformité et action corrective"],
    explanation:
      "Cette exigence se trouve dans l'article 10 « Amélioration », paragraphe 10.2 « Non-conformité et action corrective ». Lorsqu'une non-conformité se produit, l'organisme doit réagir à la non-conformité et, selon le cas, agir pour la maîtriser et la corriger, puis faire face aux conséquences.",
  },
  {
    id: 76,
    text: "Un inventaire des informations et des autres actifs associés doit être élaboré et tenu à jour",
    isRequirement: true,
    article: "A.5 Mesures organisationnelles",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.5 « Mesures organisationnelles ». La mesure A.5.9 concerne l'inventaire des informations et autres actifs associés : un inventaire doit être élaboré et tenu à jour, y compris les propriétaires.",
  },
  {
    id: 77,
    text: "Un membre de l'encadrement doit être nommé représentant de la direction",
    isRequirement: false,
    article: null,
    paragraphs: [],
    explanation:
      "Ce n'est PAS une exigence spécifiée dans l'ISO 27001:2022. La version 2022 de la norme n'exige plus la nomination d'un « représentant de la direction ». L'article 5.3 exige que les rôles, responsabilités et autorités soient attribués, mais pas nécessairement à un représentant spécifique nommé.",
  },
  {
    id: 78,
    text: "Un processus disciplinaire permettant de prendre des mesures à l'encontre du personnel doit être formalisé et communiqué",
    isRequirement: true,
    article: "A.6 Mesures liées aux personnes",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.6 « Mesures liées aux personnes ». La mesure A.6.4 concerne le processus disciplinaire : un processus disciplinaire doit être formalisé et communiqué pour prendre des mesures à l'encontre du personnel et d'autres parties intéressées ayant commis une violation de la politique de sécurité de l'information.",
  },
  {
    id: 79,
    text: "Une politique de sécurité de l'information et des politiques spécifiques à une thématique doivent être définies et approuvées par la direction",
    isRequirement: true,
    article: "A.5 Mesures organisationnelles",
    paragraphs: [],
    explanation:
      "Cette exigence se trouve dans l'Annexe A.5 « Mesures organisationnelles ». La mesure A.5.1 concerne les politiques de sécurité de l'information : une politique de sécurité de l'information et des politiques spécifiques à une thématique doivent être définies, approuvées par la direction, publiées, communiquées et reconnues par le personnel et les parties intéressées pertinentes.",
  },
];
