# Audit SEO d’AeroMalin.fr

18 décembre 2026 · Comparateur éditorial indépendant, guides et simulateur d’accès à Paris-Beauvais, liens d’affiliation.

**80/100 sur le rendu local. La disponibilité publique reste à confirmer.** Avant de développer de nouveaux guides, vérifier l’accès au domaine puis fiabiliser le classement des offres. Pour deux adultes et sept jours, le simulateur annonce 7,80 € d’économie en comparant une estimation de stationnement à un billet aller-retour. Le trajet en voiture est exclu par défaut.

## Cinq constats prioritaires

1. L’accueil et le fichier robots.txt n’ont pas pu être récupérés publiquement. Une indisponibilité générale bloquerait toute exploration. Une panne n’est pas établie.
2. Le P4 entre dans le classement sur la base d’un barème de dépassement. Le prix de réservation dépend des dates.
3. Onze titres affichent 2027. La description du comparatif parking annonce des tarifs 2027, tandis que les relevés sont datés du 17 décembre 2026. Leur validité pour 2027 reste à documenter.
4. Les deux fiches d’avis renvoient uniquement à la même page externe générale de ParkMundo. Elles aident à poser des questions sans établir les conditions propres à chaque exploitant.
5. Sur mobile, le résultat du simulateur reste sous le premier écran des deux pages testées. La personne qui conserve les réglages par défaut doit défiler pour le voir.

Aucun blocage d’indexation involontaire détecté dans le build. Les cinq actions rapides figurent dans le [plan](ACTION-PLAN.md).

## Score et limites

Évaluation experte des éléments observables. Les notes sont des appréciations, sans données de trafic ni classement Google. La performance réelle reste hors calcul. Les six autres catégories donnent 72 points sur 90, ramenés à 80 sur 100.

| Domaine | Points | Motif principal |
|---|---:|---|
| Technique | 23/25 | Exploration locale complète, dates de modification à contrôler |
| Qualité éditoriale | 16/25 | Méthode identifiable, données hétérogènes et fiches peu différenciées |
| Optimisation des pages | 17/20 | Titres distincts, portée de l’offre et millésime à préciser |
| Données structurées | 8/10 | Objets lisibles, illustration générique |
| Performance | ND/10 | Aucune mesure terrain |
| Images | 4/5 | WebP dimensionnés, taille unique |
| Citabilité par les moteurs IA | 4/5 | Réponses chiffrées, traçabilité inégale |

## Exploration, indexation et sécurité

Le 18 décembre, curl a signalé une réinitialisation de connexion HTTPS sur aeromalin.fr et un échec de connexion sur www.aeromalin.fr. La seconde tentative via l’outil web n’a ouvert aucun des deux hôtes. Le script fetch_page.py exigeait la bibliothèque requests, absente. Aucun code HTTP de production exploitable. Certificat, redirections, en-têtes HSTS, CSP et X-Robots-Tag, réponses 404 et indexation Google restent inconnus.

Exploration de la sortie Nuxt existante avec Chromium, depuis l’accueil, en suivant les liens internes et en servant les fichiers localement. Les règles locales autorisent toutes les pages. Les 13 chemins découverts ont un fichier HTML et une adresse canonique égale à leur propre URL, soit l’adresse préférée déclarée aux moteurs. Chaque page reçoit des liens depuis les 12 autres, navigation commune comprise. Aucun chemin interne de page manquant détecté.

Le sitemap déclare les 12 URL indexables. /aeroports porte volontairement noindex, follow, ce qui demande de suivre ses liens sans afficher la page dans les résultats. Conserver ce choix jusqu’au deuxième aéroport. Les sept guides ont une date de modification au 17 décembre. Les cinq autres URL du sitemap portent des horodatages du 18 décembre à la seconde près. Vérifier sur deux générations sans changement si ces dates reflètent une modification éditoriale.

## Contenu et confiance

La page À propos explique la méthode et l’affiliation. L’auteur est nommé dans le balisage du comparatif. Les fiches évitent les notes inventées et JT Parking signale l’absence de test terrain. Leur structure commune, les mêmes repères de prix et la même destination commerciale réduisent l’intérêt de consulter les deux. Aucune pénalité déduite.

Dans app/data/airports/paris-beauvais.json, le privé à 52 € pour sept jours est une moyenne hors pics sans URL de relevé. L’Aérobus revient à 2 × 29,90 € selon les données du site. Avec les paramètres thermiques proposés, le trajet ajoute 2 × 85 × 0,13 + 12 = 34,10 €. Le coût privé passe à 86,10 €, soit 26,30 € de plus que les billets. Exemple interne, hors trajet vers le départ du bus. Cette inversion justifie de rendre le périmètre visible avant le verdict.

Le guide P4 le présente comme le moins cher en longue durée, puis compare 78,50 € de référence à 52 € estimés dans le privé. Préciser le périmètre officiel et la nature du barème. Les montants n’ont pas été revérifiés auprès des opérateurs.

## Pages et lisibilité

Un seul titre principal par page. Treize titres distincts de 50 à 60 caractères et treize descriptions distinctes de 140 à 150 caractères. L’accueil parle de « votre aéroport » alors que seul Beauvais est couvert. Garder la page locale centrée sur les accès et l’accueil sur la comparaison de coûts.

Le texte principal visible inclut les commandes du calculateur. Sa longueur ne mesure donc pas à elle seule la profondeur du contenu. Indicateur de difficulté lexicale ci-dessous, en pourcentage de mots alphabétiques de neuf lettres ou plus dans le bloc principal HTML. Un taux élevé signale davantage de mots longs. Il ne mesure pas la compréhension. Les sept chemins courts des guides sont relatifs à /paris-beauvais/.

| Page | Mots visibles approx. | Mots longs |
|---|---:|---:|
| Accueil | 650 | 13 % |
| /outils | 492 | 10 % |
| /paris-beauvais | 377 | 15 % |
| parking | 1 274 | 11 % |
| navette-paris | 736 | 10 % |
| parking-p4 | 668 | 14 % |
| vol-matinal | 823 | 12 % |
| parking-sans-cles | 633 | 16 % |
| avis-jt-parking | 631 | 15 % |
| avis-air-parking | 635 | 15 % |
| /a-propos | 431 | 20 % |
| /mentions-legales | 365 | 20 % |
| /aeroports | 170 | 17 % |

La page la plus courte est déjà exclue volontairement. Les fiches d’avis dépassent 600 mots chacune. Leur priorité est de répondre aux questions sur les clés et les transferts avec des preuves datées.

## Données structurées et citabilité

Les blocs JSON-LD, qui décrivent les pages aux moteurs, ont été lus sans erreur de syntaxe. Accueil avec Organization et WebSite, sept Article et cinq WebPage, chaque page intérieure avec BreadcrumbList pour le fil d’Ariane. Les sept articles utilisent la même image og-aeromalin.jpg et omettent datePublished. Ajouter la date réelle de première publication si connue et une illustration propre au sujet. Aucune erreur obligatoire établie, éligibilité aux résultats enrichis non testée.

Citabilité estimée à 4/5 pour la présence de réponses directes, chiffres, dates et attribution. Le critère manquant est la traçabilité systématique de chaque montant. Conserver ces informations dans une même ligne de tableau avec durée, périmètre, source et date. Aucune citation par un moteur IA mesurée.

## Performance, images et affichage

En laboratoire local, à 390 × 844, sur une courte fenêtre de 500 ms après chargement, le plus grand élément visible (LCP) est apparu en 140 ms sur l’accueil et 24 ms sur le parking. Aucun déplacement de mise en page observé (CLS 0). La réactivité aux interactions (INP) reste inconnue. Les ressources locales et le blocage des appels externes rendent ces chiffres impropres à une conclusion sur les visiteurs. Le script principal de l’accueil pèse 212 904 octets avant compression. Aucun script externe observé dans son DOM. Impact des services tiers en production inconnu.

Neuf occurrences d’images sur deux pages, toutes avec attribut alternatif et largeur. Le visuel principal WebP de 1 440 × 810 est prioritaire, les cartes de l’accueil sont chargées à la demande. Aucun fichier du dossier images ne dépasse environ 128 Kio sur disque. Tester une variante mobile du visuel principal avant de modifier la compression.

Aucun débordement horizontal du document sur les 13 pages à 390 px. À 1 440 px les premiers résultats sont visibles sur les deux captures. À 390 px les réglages occupent le bas de l’écran. Tester un résumé compact avant le formulaire.

| Captures | Mobile | Bureau |
|---|---|---|
| Accueil | [390 px](screenshots/accueil390.png) | [1 440 px](screenshots/accueil1440.png) |
| Parking | [390 px](screenshots/parking390.png) | [1 440 px](screenshots/parking1440.png) |
