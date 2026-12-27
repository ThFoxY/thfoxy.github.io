---
title: Pyrite64 ou si vos jeux tournaient sur une vraie Nintendo 64
description: "Révolution dans le Homebrew : Pyrite64, un éditeur visuel open-source pour créer vos propres jeux de Nintendo 64. Découverte et création d'un premier projet."
draft: false
publishedAt: 2026-04-05
updatedAt: 2026-12-27
authors:
  - David
tags:
  - Jeux vidéo
  - Découverte
cover:
  src: pasted-image-1798385336025.webp
  alt: 'Illustration officielle de Pyrite64 issue des Releases GitHub (source : https://github.com/HailToDodongo/pyrite64/releases)'
---

« N64 Game-Engine and Editor using libdragon & tiny3d » telle est la description de ce dépôt GitHub très prometteur. Derrière le pseudonyme HailToDodongo se cache un moddeur allemand très réputé pour sa contribution à la Homebrew N64, une communauté de passionnés qui font perdurer la durée de vie de la console de Nintendo en y créant de nouveaux jeux.

En février, Pyrite64 a offert à la communauté un vent de fraîcheur avec un moteur de jeu et un éditeur visuel tout-en-un pour créer ses propres jeux Nintendo 64. Ses points forts : son interface accessible, sa licence open-source et sa portabilité matérielle. En effet, la vision de Pyrite64 est la capacité de faire tourner ses jeux sur du vrai hardware, sur la vraie console phénomène de 1996.

Cet article a pour mission de vous faire découvrir Pyrite64, d’expliquer pourquoi il apporte un si grand changement dans la communauté Homebrew N64 et de vous aider à l’installer et de créer votre premier projet.

## 64 fois mieux pour créer des jeux

Pyrite64 est un projet open-source sous licence MIT. Développé par HailToDodongo, de son vrai nom Max Bebök, c’est un bijou rare qui va en ravir plus d’un. Avant tout moddeur, HailToDodongo nous apporte sur un plateau (enfin, la plateforme GitHub) un outil unique, résultat de ses heures de retro-enginering et d’apports à la communauté Nintendo 64.

Pour un code source majoritairement écrit en C++ moderne, l’objectif de ce moteur 3D non propriétaire est, bien sûr, les performances. Une barrière poussée à bien au-delà des limites : 60 FPS sur du vrai matériel de l’époque. Encore dans une phase de développement précaire — bien que des versions sortent chaque semaine grâce à une communauté dévouée —, votre futur jeu est déjà parfaitement jouable sur des émulateurs fidèles (oubliez Project64, rapatriez-vous aux côtés d’Ares ou gopher64 !) avec l’iconique manette grise de chez Nintendo.

Sous le capot, c’est l’usage de la bibliothèque Libdragon, un devkit (ou SDK pour Software Development Kit) codé à 95 % en C, qui permet de faire cette magie au niveau de la compatibilité avec la Nintendo 64. Pour ce qui est du rendu visuel 3D, c’est tiny3d qui s’en occupe. Mise au jour par HailToDodongo également, c’est un compromis entre des rendus 3D optimisées pour la console et une API de haut niveau.

Ces deux couches d’abstraction offre l’accessibilité tant intéressante que convoitée de Pyrite64. Construit sur le même schéma qu’un Unreal Engine ou un Unity, le moteur d’exécution prend en charge la gestion des scènes, des rendus, des assets, des collisions, des états partagés, du son et même du nettoyage de la mémoire ! une bénédiction lorsque vous faites du bas-niveau.

En surface, l’interface visuelle de Pyrite64 est simple et ludique. Pour quelqu’un qui a déjà utilisé Unreal Engine, Unity ou Godot, c’est exactement la même structure : une arborescence des objets, chacun lié à un ou plusieurs objets enfants, auxquels sont attachés des composants (un son, une caméra, du code, un masque de collision, un modèle 3D, etc.). En cours de développement, le moteur n’intègre pas encore son propre éditeur de script — comme le fait Godot —, mais propose d’ouvrir votre IDE préféré. Un script est attaché à un objet pour modifier son comportement. Identifié par un code unique, chaque script vous permet d’exposer des variables directement accessibles dans l’interface du moteur. Très utile si vous souhaitez rapidement modifier la vitesse de déplacement ou la gravité du joueur lors de vos tests !

## Une renaissance de la Nintendo 64

Sous une des vidéos présentant Pyrite64, un internaute a décrit l’outil comme une renaissance. Est-ce vrai ?

Pour y répondre, posons-nous une autre question : pourquoi est-ce que Nintendo n’a pas déjà saisi en justice le projet ? Car HailToDodongo a opté pour des alternatives open-source. C’est ça la vraie renaissance !

Fini l’utilisation laborieuse du N64 SDK, propriété de Nintendo et entièrement en ancien C, place à un code C++ moderne, incluant polymorphisme et héritage. Jusqu’à aujourd’hui, l’installation pour développer un jeu sur Nintendo 64 demandait d’utiliser un machine virtuelle de Windows 98 ou XP. Des prérequis nécessaires : une connaissance de très haut niveau de l’architecture de la console, de ses composants et de ses outils. Que ce soit en assembleur, en C ou plus récemment en Rust et en Go, se lancer dans un tel projet demandait d’être un habitué de la conception rétrogaming. Pyrite64 vient faciliter le processus en rassemblant tous les outils nécessaires à ces étapes de développement en un seul logiciel.

Si vous êtes intéressés par l’aventure et les challenges, vous pouvez consulter une bibliothèque d’archives complète sur Awesome N64 Development. Vous y trouverez un ensemble de ressources prêtes à l’emploi pour vous documenter sur le hardware et créer un jeu tel que l’équipe de Nintendo et ses collaborateurs le faisaient dans les années 90. De nombreux liens vers des communautés actives, des « toolchains » complètes, des tutoriels, des émulateurs, des outils de manipulation graphiques/ROMs, des librairies de développement et des guides de référence.

Vous l’aurez compris, vouloir contribuer à la série de jeux — bien que non-officiels — de la Nintendo 64 était un investissement d’efforts, que seuls de vrais passionnés depuis des années ont pu accomplir. Désormais, cela est accessible, et ne cesse d’évoluer chaque semaine. Pyrite64 en est à la version 0.6.0 en avril (au moment où j’écris cet article) et supporte Windows nativement, avec une installation automatique en un seul script. Linux et macOS sont également autorisés à rejoindre la fête, bien que vous devez installer manuellement les prérequis (Libdragon, tiny3d) en buildant le moteur vous-même. Pas d’inquétudes, la documentation est disponible en ligne, bien rédigée, bien qu’elle soit encore en pleine rédaction. Vous y trouverez les bases nécessaires pour l’installation sur les plateformes citées précédemment, et une vue générale des fonctionnalités intégrées à Pyrite64.

Ce qui a suscité un renouveau de l’intérêt dans la première console 3D de Nintendo ces dernières années, c’est la gigantesque fuite de données apparue sur 4chan en juillet 2020. Sur plusieurs semaines, des gigaoctets de données alors confidentielles ont été dévoilées publiquement, révélant démos, images marketing, prototypes, code sources et assets sur de nombreux jeux des consoles Nintendo, de la NES à la 3DS. Appelée communément « Gigaleak de Nintendo », elle est considérée par plusieurs médias du jeux vidéo, au moment des faits, comme la plus grande fuite de données de l’histoire du jeux vidéo.

Évidemment, la boîte de Pandore a été grande ouverte, mais elle n’a causé que du tort aux dirigeants de Nintendo. La communauté Homebrew — qui désigne les consommateurs qui produisent des jeux pour des plateformes propriétaires — s’en ait délecté. L’avancée technique sur la compréhension d’une telle console rétro, pourtant réservée aux anciens développeurs et développeuses de la société, était faramineuse. En 2020, une Game Jam est même initiée pour la première fois, accueillant les ROMs de projets maisons pour la console. En 2025, Cathode Quest 64 se distingue des autres en montrant la puissance d’exécution de Pyrite64 avant sa sortie officielle.

Il est encore tôt pour se prononcer sur la révolution que causera Pyrite64. Ce qui est sûr, c’est que de nombreux projets Homebrew naîtront, mettant au goût du jour des idées de gameplay autrefois abandonnées par manque de compétences techniques.

## Votre premier essai à Pyrite64

Ci-contre sera expliqué en détails l’installation de Pyrite64 sous Windows et la création d’un premier projet.

### a. Télécharger Ares et Pyrite64 via le dépôt GitHub

Rendez-vous à l’adresse suivante : https://github.com/HailToDodongo/pyrite64.

C’est le dépôt de code officiel du moteur et éditeur visuel conçu par HailToDodongo.

Faites-y un tour. Le README du projet vous introduira à sa documentation, directement hébergée sur GitHub Pages. Vous y trouverez des showcase de jeux officiels ayant été conçus avec Pyrite64, notamment pour la N64Brew GameJam 2025. Vous pouvez aussi rejoindre le Discord N64Brew si vous êtes intéressé par le modding de la Nintendo 64. Enfin, une des premières étapes sera d’installer un émulateur de jeux Nintendo 64. Pyrite64 vise une émulation fidèle et entièrement portable des jeux que vous voudriez créer : Ares (v147 minimum) ou gopher64 feront l’affaire.

Je conseille l’émulateur open-source Ares. Il est nativement multi-plateformes grâce à son framework UI, possède une large bibliothèques de consoles émulées (de l’arcade à la Playstation) et un support communautaire sur GitHub actif. Il sera utilisé pour ce tutoriel. Téléchargez-le ici : https://ares-emu.net/ et choisissez l’installeur qui correspond à votre système d’exploitation.

Une fois cela fait, rendez-vous dans l’onglet « Releases » du dépôt GitHub. Vous y trouverez toutes les versions publiques et stables pour Linux et Windows. Attention, il semblerait que la version pour macOS n’a pas encore le droit à son standalone exécutable. Pour le construire vous-même, suivez les instructions suivantes : https://hailtododongo.github.io/pyrite64/docs/dev/build.html.

La version la plus récente est la v0.6.0. Téléchargez le dossier compressé `pyrite64-linux-0_6_0.zip` ou `pyrite64-windows-0_6_0.zip` et décompresser-le dans un répertoire approprié. Lancez l’exécutable pyrite64.exe (ou pyrite64 sous Linux).

### b. Installer la toolchain et les SDKs

Pas de panique, Pyrite64 le fait pour vous !

Pour fonctionner, le moteur Pyrite64 a besoin de bibliothèques et ressources tierces, qui ne sont pas disponibles par défaut sur votre machine. Au premier démarrage, vous devriez avoir un écran avec une cartouche de Nintendo 64, le message « Toolchain not found » en rouge, et une invitation à l’installer.

En cliquant sur le bouton « Install Toolchain », vous pourrez suivre les étapes pour installer automatiquement tous les processus nécessaires au bon fonctionnement de Pyrite64. La toolchain sous Linux et macOS n’est pas automatique contrairement à Windows. Vous devrez installer manuellement les deux grandes bibliothèques : Libdragon et tiny3d.

Si vous êtes sur Windows, il se peut que votre antivirus (notamment Avast Antivirus) ou MSYS2 bloquent les téléchargements des packages nécessaires depuis GitHub. L’erreur provient souvent du blocage des données téléchargées provenant de sites n’ayant pas de certificats valides pour certains antivirus. Renseignez-vous ici, si tel est votre cas : https://github.com/msys2/MSYS2-packages/issues/5476#issuecomment-3065079993.

L’installation complète de la toolchain peut prendre un certain temps. Une fois cela fait, relancez Pyrite64 et vous aurez accès aux trois cartouches suivantes. Notez que la derrière, « Toolchain », vous permettra de mettre à jour les dépendances que vous venez d’installer, si cela est nécessaire.

Enfin, sélectionnez la première cartouche grise « Create Project » pour démarrer votre premier projet.

### c. Créer votre premier projet Pyrite64

Entrez un nom de projet. Étant donné que cela n’est qu’un tutoriel d’exemple, je vous conseille quelque chose de très évocateur et rempli de sens : Test. En ce qui concerne le répertoire d’installation, laissez-le ainsi. Pyrite64 est encore en développement, et des erreurs avec MSYS2 et Makefile font qu’aucun espace ne doit se trouver dans le chemin jusqu’à votre projet. De la racine au répertoire Documents, il devrait ne pas y en avoir.

Et voilà. Vous avez créé votre premier projet Pyrite64. Avant de démarrer l’élaboration de votre jeu pour la Nintendo 64, je vous invite fortement à vous renseigner sur la documentation de l’éditeur et du concept de scènes ici : https://hailtododongo.github.io/pyrite64/docs/manual/introduction.html. Cela sera beaucoup plus facile si vous comprenez d’abord la découpe de l’éditeur et des principes clés comme les Objets, les Scènes, les Graphes, les Composants, etc.

Pyrite64 n’a pas de langage propre : il utilise C++ et les bibliothèques Libdragon et tiny3d. La documentation est accessible et facilement applicable pour créer votre premier jeu avec Pyrite64. Via les scripts, vous utilisez votre IDE préféré pour coder le comportement interne des objets et vous pouvez même exposer des variables pour directement y avoir accès depuis l’éditeur de scène.

## Pyrite64, une offrande à la communauté Homebrew

Pour finir, je dirai que Pyrite64 ne se contente pas d’ajouter un outil de plus à un écosystème rétro : il redéfinit le devkit de la console. En rendant accessibles des concepts autrefois réservés à une élite technique, tout en conservant l’exigence du hardware d’origine, il crée un lien fort entre nostalgie et modernité.

Encore en développement, le projet devra prouver sa stabilité et sa capacité à durer dans le temps. Sa trajectoire est déjà claire : démocratiser la production de jeux de Nintendo 64, sans en trahir l’ADN. Pyrite64 et sa communauté très engagée pourraient bien transformer une scène de niche en véritable terrain d’expérimentation pour une nouvelle génération de développeurs. Qu’attendez-vous pour rajouter votre pierre à ce nouvel édifice ?

## Sources utilisées

https://n64squid.com/homebrew

https://www.youtube.com/@hailtododongo/videos

https://github.com/HailToDodongo?tab=overview&from=2026-03-01&to=2026-03-14

https://hailtododongo.github.io/pyrite64/index.html

https://n64squid.com/homebrew/libdragon

https://n64squid.com/homebrew/n64-sdk

https://n64.dev/#c

https://hailtododongo.github.io/pyrite64/docs/faq.html

https://hailtododongo.github.io/pyrite64/docs/manual.html

https://fr.wikipedia.org/wiki/Gigaleak_de_Nintendo

https://github.com/N64brew-Game-Jam-2025

[https://github.com/HailToDodongo/pyrite64/releases](https://github.com/HailToDodongo/pyrite64/releases)
