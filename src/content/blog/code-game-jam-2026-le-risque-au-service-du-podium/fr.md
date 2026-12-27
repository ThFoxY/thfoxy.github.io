---
title: 'Code Game Jam 2026 : Le risque au service du podium'
description: '30 heures, 90 équipes adverses et un concept risqué : retour sur notre 3e place à la Code Game Jam 2026 et sur ce que nous en avons appris.'
draft: false
publishedAt: 2026-02-16
updatedAt: 2026-12-27
authors:
  - David
tags:
  - Jeux vidéo
---

Il y a un mois, je publiais un premier article destiné à encourager les débutant.e.s en développement de jeux vidéo à sauter le pas dans une expérience enrichissante : celle de la Game Jam. À peine les lignes relues, je me lançais moi-même dans l’arène pour une deuxième fois, cette fois-ci face à 90 équipes adverses, pour la Code Game Jam 2026.

Depuis dix ans, la Code Game Jam est devenue un rendez-vous incontournable de l’hiver, organisée par l’IUT Montpellier-Sète. Le jeudi 22 janvier vers 18 h a été proclamée ouverte la 10ᵉ édition devant près de 100 participants survoltés au Burnout Bar. En direct sur la chaîne Twitch d’Antoine Chollet, organisateur et casteur de l’événement, les spectateurs étaient plus de 200 (dont notre équipe, Le Code d’Opale).

Dans cet article, je vous parle de la Code Game Jam, des choix techniques que nous avons faits lors de cette 10ᵉ édition et des leçons tirées d’une 3ᵉ place que nous sommes allés chercher grâce à une prise de risque osée.

## La Code Game Jam : De Montpellier à l’international

La CGJ est l’une des compétitions universitaires les plus populaires de France. Pour une première édition s’étant déroulée à huis clos avec seulement 10 équipes locales, elle s’est propagée à l’Hérault, puis à l’échelle nationale, jusqu’à traverser l’Atlantique l’an passé. C’est un véritable hackathon de 30 heures où la créativité est votre seule limite !

Mais ce qui la distingue, selon moi, c’est son esprit : en 30 heures, l’objectif n’est pas de gagner, mais de faire quelque chose de fou en peu de temps. Se surpasser, essayer, tenter, échouer peut-être, mais avoir conscience que l’on peut se tromper sans en subir les conséquences, c’est primordial de garder ça en tête.

Un jury de professionnel.les, mais surtout de passionné.es : certain.es travaillent pour Ubisoft, d’autres pour des studios plus petits en plein essor. Cette année, la Code Game Jam a eu l’honneur d’accueillir un membre du jury qui a participé à la création du GOTY 2025, Clair Obscur: Expedition 33.

## 2025 : Une appréhension très positive

La première fois que j’ai entendu parler de la Code Game Jam, c’était lors de l’automne 2024. J’étais en première année d’études supérieures, et un des organisateurs avait posté un message dans notre salon Discord. Fort d’une petite expérience en 2022, j’avais vu une opportunité d’offrir une première expérience à mes amis.

J’étais pleinement conscient de mes lacunes en Game Art et en composition musicale. Alors, j’ai constitué une équipe représentant notre IUT, misant sur la complémentarité des profils de mes cinq amis. Ensemble, nous avions développé Lost In Melody, un jeu de plateformes simple, mais doté de Pixel Arts 8-bits efficaces et d’une bande son originale. Fin janvier, une 3ᵉ place nous a été remise sur 68 équipes. Un « jackpot » pour une première participation !

Cependant, avec le recul, elle n’a sûrement pas été très satisfaisante pour toute l’équipe. Bien que nous étions 6, j’ai maximisé nos chances en choisissant un moteur de jeu dont j’étais le seul à maîtriser. Résultat : mes 5 coéquipiers programmeurs s’étaient retrouvés cantonnés au scénario ou au Level Design. C’était une belle victoire, certes, mais pas l’expérience de développement partagée que j’espérais leur offrir.

## 2026 : Une 10e édition risquée

Pour la 10ᵉ édition, j’ai voulu corriger le tir. Avec une équipe réduite au minimum (4 personnes), j’ai entamé un changement de stratégie radical : pas de moteur de jeu. Nous avons décidé de tout coder en Python afin que chaque membre puisse réellement contribuer au code.

Parce que coder un jeu, c’est une expérience à part entière. La plupart des moteurs de jeu proposant une couche d’abstraction en préparant le terrain pour vous faciliter la vie. Sans moteur de jeu, c’est d’abord réfléchir à la structure architecturale du système. Un avantage, c’est que le moteur répond parfaitement aux besoins. Pas besoin de ressources inutiles impactant les performances comme pour Unity ou Unreal Engine. Lors des dernières heures, il est meilleur de corriger les bugs et de « play-tester » le gameplay, plutôt que de perdre du temps à faire compiler le jeu. Alors, ce choix permet d’assurer un grand contrôle, bien qu’il soit nécessaire de pousser plus loin la réflexion.

La plupart des bibliothèques, notamment Pygame — ce que nous avons utilisé —, donnent des implémentations de bases pour créer un jeu. Dans la programmation de jeux vidéo, il est commun de diviser un jeu en scènes. Par exemple, The Legend of Zelda: Ocarina of Time (1996), conçu en C++, utilise des overlays pour faire des transitions entre les différents écrans de jeu. Oui, j’ai pris un exemple qui me tient à cœur !

En utilisant une classe Game State pour contenir toutes les informations concernant l’état du jeu à l’instant T, nous avons pu créer une base d’un moteur solide, répondant à toutes nos exigences. Il ne faut pas seulement parvenir à un moteur performant, mais aussi le rendre efficace face aux attentes du thème !

D’ailleurs, le thème de l’édition, « Fête des Clics », était d’abord inattendu. Après réflexion, nous l’avons pris à double sens : l’action mécanique du clic (« Faites des Clics ») et l’ambiance de la festivité carnavalesque. Plutôt que de faire un énième jeu d’arcade, nous avons pris le risque de créer un jeu narratif. D’une part, un « narrative-play » (mot-valise fabriqué par nos soins qui désigne un gameplay fortement couplé à la narration) par l’usage du simple clic. D’autre part, une histoire divulguée à travers la personnalité qu’incarne un narrateur omniscient et moqueur.

En amont de la Code Game Jam, j’avais préparé un document collaboratif avec les membres de l’équipe. Pour éviter le syndrome de la page blanche suite à l’annonce du thème, j’ai utilisé l’IA pour générer un set de questions afin de définir notre scope (périmètre du projet) dès les premières heures.

En revenant dessus, nous n’avons répondu qu’à un seul tier des questions que j’avais écrites dans le document. Mince ! mais il faut être honnête, je ne m’attendais pas à un thème aussi unique, et l’IA — qui a vraisemblablement généré des questions pour n’importe quel genre de jeu — aussi. Nous avons fini par écrire sur une page vide toutes nos idées au fur et à mesure qu’elles devenaient claires dans nos esprits. À tour de rôle, chacun écrivait un paragraphe de l’idée qu’il avait, puis l’expliquait, et cela menait à débat : « Vous pensez que c’est faisable ? »

Finalement, c’est Céleste, l’un de nos membres, qui a proposé un « anti-jeu ». Il a expliqué que si nous voulions surprendre et être originaux, il fallait s’inspirer des titres comme There Is No Game (2015) ou The Stanley Parable (2013). Le concept où le narrateur tente activement d’empêcher le joueur de progresser dans ce qui ressemble, en apparence, à un simple Cookie Clicker (2013), était parfait !

Encore faut-il réussir à écrire un scénario, qui plus est divisé en actes, et créer un moteur de jeu… en 30 heures.

## Une architecture pilotée par le dialogue et le risque

Côté technique, n’ayant pas de moteur, nous avons dû tout construire à la main (enfin, au clavier et à la souris). Le cœur du jeu ? La conversation entre le joueur et le narrateur. Le principe est clair : le joueur clique, le narrateur répond. Lorsque le narrateur termine sa phrase, alors le joueur doit agir en réponse.

Ce style d’événements qui déclenche des actions est un design pattern célèbre en programmation : le Publish/Subscribe. Le joueur clique, le dialogue poursuit : voilà l’essence même d’une programmation guidée. Pour les dialogues, il fallait des sous-titres (j’étais optimiste et j’ai bien fait !). J’ai opté pour la solution la plus simple et rapide à implémenter : des fichiers texte. Chaque fichier texte regroupe sur chaque ligne un dialogue. Pour pousser le système à attendre ou répondre aux événements du joueur, j’ai implémenté des balises attribut / valeur.

Au début de chaque ligne de dialogue, il y a des balises entre crochets qui indiquent si le dialogue suivant doit jouer un certain fichier audio, attendre un certain type d’événement ou afficher les sous-titres dans un style précis. Cette architecture nous a permis de modifier le comportement des dialogues rapidement, sans pour autant toucher au code. De plus, j’ai intégré un système de coloration syntaxique afin de faire en sorte que certains mots soient colorés. D’autres moteurs de jeux, tels que RPG Maker, utilisent ce système pour marquer des pauses ou afficher un choix lors d’un dialogue. Des jeux dans lesquels le dialogue est essentiel comme Undertale (2015) et les chapitres de Deltarune (2018 – 2025) possèdent également un système identique. Enfin, les balises sont rognées de la chaîne de caractères finale proposée aux joueurs lorsque les sous-titres s’affichent à l’écran.

Tout cela m’a pris une soirée entière. Le lendemain, nous nous sommes tous réunis en présentiel afin d’être dans les meilleures conditions et surtout de faciliter la communication. Une journée entière est passée, ayant chacun eu un rôle à jouer : l’un à l’écriture, un autre aux graphismes, les deux derniers devant leur IDE (éditeur de code).

Cet environnement — être tous ensemble autour d’une même table, désireux d’atteindre notre objectif — est une vraie expérience. En parlant d’objectifs, nous avions en tête de ne pas faire aussi bien que notre précédente participation. J’aime établir des objectifs toujours atteignables, parfois trop faciles : c’est ça la clé. Viser trop haut, c’est contre-productif lorsque vous êtes sous pression.

Le fait de réussir un objectif, de cocher une case dans votre To Do list, c’est un boost de motivation. En revanche, ne pas les accomplir, c’est l’inverse. Fixer des objectifs, même très faciles, est gratifiant. Cela se complète avec la minimisation des tâches. Toutes les étapes d’un projet doivent être indivisibles : ce sont vos objectifs. Lorsque vous avez fini d’implémenter une partie de code, sauvegardez-la impérativement et créez une version testable. Ces démos fonctionnelles, même si vous manquez de temps, vous permettront au moins de rendre quelque chose.

## Une expérience qui a porté ses fruits

Au bout de 30 heures quasi ininterrompues et d’une nuit beaucoup trop courte, nous étions lessivés. Quelques heures avant la fin, le jeu était sur la table, prêt à être emballé. Il était fidèle à nos ambitions de départ, malgré quelques passages qui ont dû être raccourcis sur l’aspect narratif. Ce n’était pas encore la fin : il fallait play-tester, corriger les bugs et surtout finaliser en vitesse la page du jeu sur Itch.io !

Quelques jours plus tard, les résultats pour les finalistes qualifiés sont tombés : l’équipe faisait partie du top 15. Rien que ça, c’était déjà une victoire. L’essentiel restait l’expérience, et puis si rien n’en sortait, c’était déjà valorisant d’avoir tenté quelque chose d’unique. Rendez-vous le samedi 31 janvier : de 9 h 30 à 13 h, toutes les équipes finalistes sont passées en direct pour présenter leur création finale.

De notre côté, nous étions deux : Céleste et moi. Un de nos membres avait dû partir juste avant le début du direct, retransmis sur la plateforme violette. Chaque équipe disposait de moins de huit minutes pour convaincre. Sur la liste, notre équipe figurait dans les 5 derniers, ce qui rendait l’attente encore plus stressante. La cérémonie de fermeture s’est déroulée ainsi.

Beaucoup de beaux projets se démarquaient honnêtement, que ce soit en termes de gameplay, d’histoire ou de style artistique. Un jeu qui m’a particulièrement marqué visuellement vendait des graphismes « sketchy », dessinés tels des coups de marqueur noir brefs sur brouillon blanc. Cela apportait un vrai charme narratif pour le coup. Un autre se jouait en coopération et était entièrement modélisé en 3D. Leur présentation a duré plus longtemps, mais cela valait le coup. Si vous souhaitez les tester, cliquez ici !

L’attente avançait, et plus l’heure passait, plus la pression montait. À 12 h 20, c’était notre tour. J’ai commencé par présenter le jeu, expliquant notre choix de ne pas dévoiler tout le scénario, puis j’ai remercié l’organisation et les autres participants. J’en ai profité pour saluer une autre équipe au sein de notre IUT qui n’a pas eu le temps de rendre un jeu. Chaque effort doit être valorisé, et rien n’est jamais vraiment perdu.

Puis est venu le moment des questions du jury, qui dure entre 3 et 5 minutes. Pourtant, tout a dérapé.

Discord m’a coupé la voix. Nous étions deux dans un salon vocal, retransmis en direct à tous les spectateurs. Plus aucun son. Impossible de parler. Personne ne m’entendait. J’ai paniqué sur le moment. Heureusement, j’entendais le jury. La question portait surtout sur l’écriture de l’histoire plutôt que sur l’aspect technique. Céleste a immédiatement pris le relais. Il a assuré. L’accident s’est finalement transformé en situation comique :

Dans There Is No Clicker (nom de notre jeu), le narrateur cherche à embêter le joueur. Là, c’était comme s’il avait décidé de me faire taire, car j’en avais trop dit. Ce qui aurait pu être un échec particulièrement gênant est finalement devenu un moment cohérent avec notre storytelling !

Après 13 h, le jury s’est retiré pour délibérer. Nous n’espérions pas grand-chose : être dans le top 15 nous semblait déjà exceptionnel. Puis, en regardant le live avec quelques secondes de décalage, j’ai entendu Céleste s’exclamer avant moi. J’ai compris. Quelques instants plus tard, l’annonce est tombée : nous étions de nouveau en direct (avec un Discord fonctionnel cette fois-ci !) pour recevoir le prix de la 3ᵉ place.

## Ce que nous avons appris ensemble

Avec le recul, cette courte aventure nous a laissé quelques leçons. Bien que certains d’entre nous ne poursuivront pas sur le parcours épineux mais créatif du développement de jeux vidéo, l’expérience était au rendez-vous. Souvenez-vous, l’objectif était d’offrir une première opportunité (même un premier hackathon en quelque sorte) : j’ai le sentiment d’avoir réussi à rectifier le tir.

D’abord, sur le plan technique, coder sans moteur de base n’est pas un obstacle. Cela donne une grande liberté, mais impose d’être rigoureux et de suivre un cadre clair et défini dès le début. Nous avons pris le risque d’un concept osé, mais l’équipe n’a jamais douté de sa finalité. Mais il faut savoir anticiper, simplifier, parfois couper, et accepter le fait que tout ce que nous avons construit comporte forcément des défauts. Inévitables bugs et incohérence artistique !

Sur le plan de l’organisation, fractionner le travail, pousser le code sur Git après vérification, et continuer sur une nouvelle branche le développement, c’est un autre point qui me tenait à cœur : savoir coder en équipe. C’était exactement ce que je cherchais cette année.

Céleste, développeur et scénariste fou disait « Étant donné que certains membres de l’équipe n’avaient jamais touché à un moteur de jeu tel que Unity, Unreal Engine ou Godot, nous avons pu consacrer plus de temps à l’édition du jeu qu’à la compréhension d’un moteur tiers ! »

Et humainement, c’est l’aspect présentiel qui manquait l’an passé qui a été un vrai plus. Pouvoir directement agir lorsqu’un membre bloque, discuter immédiatement et trouver des solutions, c’est un gain de temps précieux. La gestion de la pression, c’est un défi que nous avons pu goûter à plusieurs. Le temps est limité, les attentes sont présentes, et la fatigue est partagée. Garder une bonne ambiance est la clé pour tenir jusqu’au bout.

Enfin, cette édition nous a confirmé que tenter quelque chose d’original, c’est ce qui fait briller les plus beaux projets. Refuser un moteur traditionnel, proposer un jeu qui sort des formats classiques : tout cela aurait pu basculer. Mais nous avons assumé ce choix, et peut-être ferons-nous le même l’année prochaine !

> « On est capable de bien plus grand lorsqu’on ose s’émanciper des normes. »
