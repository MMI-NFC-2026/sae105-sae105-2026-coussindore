# Les Grands Prés — le contenu du site

Tous les textes des sept pages, **exactement tels qu’ils sont dans ta maquette Figma** : copie-les sans les retaper, la typographie est déjà juste (apostrophes, espaces insécables avant « : », « ; », « ? »…).

Ce fichier donne aussi ce que les wireframes ne montrent pas en entier : toutes les cartes de la liste, les options des filtres, et pour chaque photo le fichier de `medias/` et ce qu’elle montre (de quoi écrire son `alt`). Les crédits des photos sont dans `CREDITS.md`.

## Les pages

| Page | Fichier | Dans la navigation |
|---|---|---|
| Accueil | `index.html` | Accueil |
| Liste | `animaux.html` | Les animaux |
| Fiche 1 | `gaia.html` | — |
| Fiche 2 | `hector.html` | — |
| Présentation | `le-refuge.html` | Le refuge |
| Contact | `contact.html` | Contact |
| Mentions légales | `mentions-legales.html` | Mentions légales |

## Sur toutes les pages

**En-tête**
- Logo : Les Grands Prés (son pictogramme est dans la page Composants de ta maquette)
- Navigation : Les animaux · Le refuge · Contact · Mentions légales

**Pied de page**
- Les Grands Prés
- Refuge animalier
- 2 chemin des Grands Prés, 25550 Bavans
- accueil du public mercredi et samedi 14 h – 18 h · dimanche 10 h – 12 h
- Courriel : adoption@refuge-lesgrandspres.fr
- Téléphone : 03 53 01 00 22
- Liens : Les animaux · Le refuge · Contact · Mentions légales
- © 2027 Les Grands Prés — association loi 1901

## Accueil — `index.html`

**Accroche**
- Étiquette : Refuge animalier
- Titre : Ils attendent une famille. Et si c’était la vôtre ?
- Chapô : Chiens, chats, lapins : chaque année, près de 300 animaux passent par le refuge. Tous sont soignés, identifiés et vaccinés avant de partir vers un nouveau foyer.
- Bouton : Voir les animaux à adopter
- Photo : `medias/accroche.jpg` — une bénévole et un chien dans un pré, lumière douce.

**La liste**
- Titre : Ils cherchent un foyer
- Intro : Des animaux de tous âges et de tous caractères. Les bénévoles les connaissent bien : demandez-leur conseil.
- Trois cartes :
  - **Gaïa**
    - Étiquette : Chienne
    - Ligne 1 : Femelle · 4 ans
    - Ligne 2 : Au refuge depuis septembre 2026
    - Photo : `medias/item-1-gaia.jpg` — une chienne croisée berger, regard doux
  - **Tic**
    - Étiquette : Chat
    - Ligne 1 : Mâle · 8 mois
    - Ligne 2 : Au refuge depuis novembre 2026
    - Photo : `medias/item-2-tic.jpg` — un jeune chat tigré
  - **Biscotte**
    - Étiquette : Lapine
    - Ligne 1 : Femelle · 2 ans
    - Ligne 2 : Au refuge depuis octobre 2026
    - Photo : `medias/item-3-biscotte.jpg` — un lapin roux dans l’herbe
- Bouton : Les 6 animaux à l’adoption

**Adopter, comment ça se passe ?**
1. **Vous rencontrez l’animal** — Au refuge, aux heures d’ouverture, autant de fois qu’il le faut.
2. **Nous faisons connaissance** — Un entretien pour vérifier que l’animal et votre foyer se correspondent.
3. **Il rentre chez vous** — Avec son carnet de santé, et notre numéro si vous avez une question.

**Témoignage**
- Citation : « Pirate était le chat que personne ne regardait. Trois ans plus tard, c’est lui qui a adopté toute la famille. »
- Auteur : Sophie, adoptante en 2023

**Appel final**
- Titre : Pas prêt à adopter ? Devenez famille d’accueil
- Texte : Accueillir un animal quelques semaines chez vous, le temps qu’il trouve sa famille, c’est libérer une place au refuge. Nourriture et soins vétérinaires sont pris en charge.
- Bouton : Devenir famille d’accueil

## Les animaux — `animaux.html`

- Fil d’Ariane : Accueil  /  Les animaux
- Titre : Les animaux à l’adoption
- Intro : Tous nos animaux sont identifiés, vaccinés et, à partir de six mois, stérilisés. Les frais d’adoption couvrent une partie de ces soins.

**Les filtres** — légende : Filtrer les animaux
- Espèce ▾ : Toutes · Chiens · Chats · Lapins
- Âge ▾ : Tous · Jeune · Adulte · Senior
- Bouton : Filtrer

- Compteur : 6 animaux à l’adoption

**Les 6 cartes** (la maquette n’en montre que trois)
- **Gaïa**
  - Étiquette : Chienne
  - Ligne 1 : Femelle · 4 ans
  - Ligne 2 : Au refuge depuis septembre 2026
  - Photo : `medias/item-1-gaia.jpg` — une chienne croisée berger, regard doux
- **Tic**
  - Étiquette : Chat
  - Ligne 1 : Mâle · 8 mois
  - Ligne 2 : Au refuge depuis novembre 2026
  - Photo : `medias/item-2-tic.jpg` — un jeune chat tigré
- **Biscotte**
  - Étiquette : Lapine
  - Ligne 1 : Femelle · 2 ans
  - Ligne 2 : Au refuge depuis octobre 2026
  - Photo : `medias/item-3-biscotte.jpg` — un lapin roux dans l’herbe
- **Hector**
  - Étiquette : Chien
  - Ligne 1 : Mâle · 10 ans
  - Ligne 2 : Au refuge depuis mai 2026
  - Photo : `medias/item-4-hector.jpg` — un vieux chien au museau gris
- **Plume**
  - Étiquette : Chatte
  - Ligne 1 : Femelle · 6 ans
  - Ligne 2 : Au refuge depuis juillet 2026
  - Photo : `medias/item-5-plume.jpg` — une chatte tricolore (écaille)
- **Rocky**
  - Étiquette : Chien
  - Ligne 1 : Mâle · 1 an
  - Ligne 2 : Au refuge depuis décembre 2026
  - Photo : `medias/item-6-rocky.jpg` — un jeune chien qui joue

## Fiche 1 — `gaia.html`

- Fil d’Ariane : Accueil  /  Les animaux  /  Gaïa
- Étiquette : Chienne
- Titre : Gaïa
- Chapô : Une croisée berger de quatre ans, douce et un peu timide au premier abord. Il lui faut deux rencontres pour vous adopter ; après, elle ne vous quitte plus.
- Photo : `medias/item-1-gaia.jpg` — une chienne croisée berger, regard doux
  - Légende : Gaïa adore les longues balades dans le pré du refuge.

**Infos pratiques**
- Espèce : chien, croisée berger
- Âge : 4 ans
- Sexe : femelle, stérilisée
- Ententes : bonne avec les enfants, pas avec les chats
- Frais d’adoption : 250 €
- Bouton : Demander à rencontrer Gaïa

**Ce qu’il faut savoir**
- Elle marche bien en laisse et connaît les ordres de base
- Elle aime la compagnie et supporte mal de rester seule toute la journée
- Elle a besoin d’un jardin, ou de vraies balades chaque jour
- Elle est identifiée par puce et à jour de ses vaccins

**Son foyer idéal**

Une famille calme, présente une bonne partie de la journée, sans chat. Des enfants ? Oui, s’ils ont plus de six ans et respectent son rythme.

**En images**
- Photo : `medias/fiche-1-galerie-1.jpg` — un chien qui court dans un pré
- Photo : `medias/fiche-1-galerie-2.jpg` — une bénévole qui caresse un chien

**Un autre compagnon ?**
- **Hector**
  - Étiquette : Chien
  - Ligne 1 : Mâle · 10 ans
  - Ligne 2 : Au refuge depuis mai 2026
  - Photo : `medias/item-4-hector.jpg` — un vieux chien au museau gris

## Fiche 2 — `hector.html`

- Fil d’Ariane : Accueil  /  Les animaux  /  Hector
- Étiquette : Chien
- Titre : Hector
- Chapô : Dix ans, une barbe grise et un calme à toute épreuve. Hector a passé sa vie avec une dame partie en maison de retraite : il cherche un canapé pour ses vieux jours.
- Photo : `medias/item-4-hector.jpg` — un vieux chien au museau gris
  - Légende : Hector, sa sieste et sa couverture préférée.

**Infos pratiques**
- Espèce : chien, griffon
- Âge : 10 ans
- Sexe : mâle, castré
- Ententes : bon avec les enfants, les chiens et les chats
- Frais d’adoption : 80 € (tarif senior)
- Bouton : Demander à rencontrer Hector

**Ce qu’il faut savoir**
- Il est propre et parfaitement sociable
- Il préfère les promenades tranquilles aux longues courses
- Il suit un traitement léger contre l’arthrose, fourni pendant trois mois
- Il est identifié, vacciné et castré

**Son foyer idéal**

Un appartement lui convient très bien, de préférence sans trop d’escaliers. Idéal pour une personne retraitée ou une famille tranquille.

**En images**
- Photo : `medias/fiche-2-galerie-1.jpg` — un vieux chien couché sur une couverture
- Photo : `medias/fiche-2-galerie-2.jpg` — un chien et son maître sur un banc

**Un autre compagnon ?**
- **Gaïa**
  - Étiquette : Chienne
  - Ligne 1 : Femelle · 4 ans
  - Ligne 2 : Au refuge depuis septembre 2026
  - Photo : `medias/item-1-gaia.jpg` — une chienne croisée berger, regard doux

## Le refuge — `le-refuge.html`

- Fil d’Ariane : Accueil  /  Le refuge
- Titre : Le refuge
- Chapô : Créé en 1998 par une poignée d’habitants, le refuge des Grands Prés accueille chaque année près de 300 animaux abandonnés ou trouvés. Une association de 40 bénévoles et 3 salariés.
- Vidéo : Une journée au refuge — 1 min 45, sous-titrée (à trouver sur Pexels, recherche : « animal shelter dogs volunteer »)

**Notre histoire**

Tout a commencé dans une ancienne ferme de Bavans, avec dix enclos montés à la main et un vieux tracteur. Le refuge n’avait alors ni salarié ni subvention : seulement des habitants qui ne supportaient plus de voir des chiens attachés au bord de la route.

Aujourd’hui, le refuge compte une chatterie, quarante boxes chauffés et un pré de deux hectares. Il travaille avec quatre cliniques vétérinaires de l’agglomération et ne pratique aucune euthanasie de convenance.

**Citation**
- « Un refuge qui marche bien, c’est un refuge qui se vide. »
- — Jean-Marc Faivre, président

**L’équipe**
- Jean-Marc Faivre — Président
- Amina Haddad — Soigneuse animalière
- Lucie Perrin — Responsable des adoptions

**Nos partenaires** (des partenaires fictifs : leurs logos sont à dessiner)
- Clinique vétérinaire des Tilleuls
- Croquettes & Cie
- Pharmacie du Pont
- Collège des Lumières

## Contact — `contact.html`

- Fil d’Ariane : Accueil  /  Contact
- Titre : Contact
- Intro : Une question sur un animal, une adoption, un don ? Écrivez-nous : nous répondons sous 48 heures. Pour un animal trouvé, appelez-nous directement.

**Le formulaire**
- Nom
- Courriel — aide : Pour vous répondre — jamais transmis.
- Téléphone (facultatif)
- Objet ▾ : Adoption · Famille d’accueil · Don · Animal trouvé · Autre
- Message
- Case à cocher : J’accepte que mes données servent uniquement à traiter ma demande.
- Bouton : Envoyer le message

**Nous trouver**
- 2 chemin des Grands Prés, 25550 Bavans
- accueil du public mercredi et samedi 14 h – 18 h · dimanche 10 h – 12 h
- adoption@refuge-lesgrandspres.fr
- 03 53 01 00 22
- Plan d’accès : une image à fournir

## Mentions légales — `mentions-legales.html`

- Fil d’Ariane : Accueil  /  Mentions légales
- Titre : Mentions légales

**Éditeur du site**

Association Les Grands Prés, loi 1901, 2 chemin des Grands Prés, 25550 Bavans. Directeur de la publication : Jean-Marc Faivre.

**Hébergement**

[À compléter : l’hébergeur réel de votre site, son adresse.]

**Données personnelles**

Les données du formulaire de contact servent uniquement à répondre à votre demande. Elles ne sont ni cédées ni conservées au-delà d’un an. Vous pouvez demander leur suppression à adoption@refuge-lesgrandspres.fr.

**Crédits**

Site réalisé par [prénom et nom], étudiant·e en BUT MMI, dans le cadre d’une SAÉ — client fictif. Photographies : [auteurs, Unsplash]. Vidéo : [auteur, Pexels]. Polices : [noms et licence]. Icônes : Lucide (licence ISC).
