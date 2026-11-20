// Pages de ville — version française (Québec).
//
// BROUILLON. Ce n'est pas une traduction mot à mot de lib/cityContent.js : les
// titres reprennent la façon dont les gens cherchent en français (« à louer »,
// « 3½, 4½ »), et la page de Montréal ajoute un bloc sur les grandeurs de
// logement, qui n'a pas d'équivalent en anglais.
//
// À FAIRE RELIRE par quelqu'un de l'équipe de Montréal avant de considérer ce
// texte comme final — c'est son marché, et le ton doit être le sien. Les
// passages sur les règles de location (dépôts, section G, avis) méritent une
// attention particulière : ils décrivent des règles en termes généraux et ne
// remplacent pas le bail.
//
// Mêmes règles que la version anglaise : uniquement des faits durables. Aucun
// loyer moyen, aucun taux d'inoccupation — les chiffres sont lus dans les
// annonces en direct au moment de l'affichage.

const FREE = {
  q: "RentBolt facture-t-il des frais aux locataires ?",
  a: "Non. Notre service est gratuit pour les locataires — ce sont les propriétaires et les gestionnaires des immeubles que nous représentons qui nous rémunèrent.",
};

export const ONTARIO_KNOW = [
  {
    h: "Le bail standard",
    p: "En Ontario, la plupart des locations résidentielles privées doivent utiliser le formulaire de bail standard de la province. Si un propriétaire vous demande de signer autre chose, il vaut la peine de poser la question avant de signer.",
  },
  {
    h: "Les dépôts",
    p: "Un propriétaire peut demander un dépôt de loyer d'au plus un mois, qui s'applique à votre dernier mois de location, ainsi qu'un dépôt pour les clés correspondant au coût réel de leur remplacement. Un dépôt distinct pour les dommages n'est pas permis.",
  },
  {
    h: "Les augmentations de loyer",
    p: "Pour la plupart des logements, le loyer peut être augmenté une fois tous les douze mois, moyennant un avis écrit en bonne et due forme, et le montant est plafonné par un taux légal que la province fixe chaque année. Certains immeubles plus récents en sont exemptés ; mieux vaut demander ce qui s'applique.",
  },
  {
    h: "En cas de problème",
    p: "En Ontario, les différends entre propriétaires et locataires sont entendus par la Commission de la location immobilière plutôt que par les tribunaux.",
  },
];

export const CITIES = {
  montreal: {
    headline: "Appartements à louer à Montréal",
    blurb:
      "Parcourez les appartements disponibles partout à Montréal avec un conseiller en location RentBolt qui connaît l'immeuble, pas seulement l'annonce.",
    intro: [
      "Montréal ne se loue pas comme le reste du Canada. La plupart des baux vont du 1er juillet au 30 juin, ce qui explique pourquoi toute la ville semble déménager la même fin de semaine — et pourquoi les meilleurs logements trouvent preneur des mois avant cette date. Chercher en avril pour un déménagement en juillet, c'est normal ici ; chercher en juin, c'est tard.",
      "RentBolt travaille directement avec les propriétaires et les gestionnaires des immeubles ci-dessous. Nos conseillers peuvent donc vous dire ce qu'une photo d'annonce ne montre pas : quelles unités donnent vraiment sur la cour, à quoi ressemble l'immeuble en février, et si le logement que vous voulez a des chances de se libérer de nouveau cette saison.",
    ],
    knowBlocks: [
      {
        h: "Les baux et le cycle du 1er juillet",
        p: "Un bail type au Québec dure douze mois, habituellement du 1er juillet au 30 juin, et il se renouvelle automatiquement à moins qu'un avis soit donné dans les délais. Ces délais sont fixés par la loi et non par le propriétaire : pour un bail qui se termine en juin, l'avis doit généralement être donné plusieurs mois d'avance.",
      },
      {
        h: "3½, 4½, 5½ : les grandeurs de logement",
        p: "Au Québec, on compte les pièces plutôt que les chambres. La cuisine, le salon et chaque chambre comptent pour une pièce, et la salle de bain pour une demie. Un 3½ a donc une chambre fermée, un 4½ en a deux et un 5½ en a trois. Sur ce site, les filtres indiquent le nombre de chambres.",
      },
      {
        h: "Les dépôts fonctionnent différemment ici",
        p: "Au Québec, un propriétaire peut demander le premier mois de loyer, et c'est tout. Les dépôts de garantie, les dépôts pour dommages et le dernier mois de loyer ne sont pas permis comme ils le sont en Ontario. Si vous arrivez d'une autre province, prévoyez un mois de loyer, pas deux ou trois.",
      },
      {
        h: "La section G et le loyer payé par le locataire précédent",
        p: "Le bail québécois comprend une section où le propriétaire indique le loyer le plus bas payé au cours des douze derniers mois. Elle vaut la peine d'être lue avant de signer : elle vous montre de combien le loyer a bougé, et vous disposez d'un délai limité après la signature pour contester une hausse.",
      },
      {
        h: "La cession de bail",
        p: "Céder un bail est une pratique courante à Montréal, et une façon légitime de reprendre un bon logement en cours d'année. Un propriétaire ne peut refuser que pour un motif sérieux.",
      },
    ],
    faqs: [
      {
        q: "Quand commencer à chercher un appartement à Montréal ?",
        a: "Pour un déménagement le 1er juillet, commencez en mars ou en avril. La plupart des baux québécois se terminent le 30 juin : le gros de l'offre est affiché au printemps et les meilleurs logements partent tôt. En dehors de ce cycle, il y a moins de choix, mais il y en a — nos conseillers peuvent vous dire ce qui s'en vient réellement.",
      },
      {
        q: "Faut-il un dépôt de garantie pour louer à Montréal ?",
        a: "Non. Au Québec, un propriétaire peut percevoir le premier mois de loyer et rien de plus. Les dépôts de garantie, les dépôts pour dommages et le dernier mois de loyer ne sont pas permis.",
      },
      FREE,
      {
        q: "Peut-on louer à Montréal sans historique de crédit au Québec ?",
        a: "Souvent, oui. Les nouveaux arrivants et les étudiants louent régulièrement ici. Les exigences varient d'un immeuble à l'autre, et un conseiller peut vous diriger vers ceux qui ont l'habitude des candidatures internationales.",
      },
      {
        q: "Quels secteurs de Montréal RentBolt couvre-t-il ?",
        a: "Nous travaillons partout sur l'île et dans les environs, notamment au centre-ville et dans Ville-Marie, le Plateau-Mont-Royal, Rosemont, Villeray, Ahuntsic-Cartierville, NDG et Côte-des-Neiges, Verdun, Griffintown et l'Ouest-de-l'Île.",
      },
    ],
  },

  ottawa: {
    headline: "Appartements à louer à Ottawa",
    blurb:
      "Des appartements disponibles partout à Ottawa, du Centre-ville aux banlieues, avec un conseiller en location qui connaît chaque immeuble.",
    intro: [
      "Le marché locatif d'Ottawa suit le rythme de la fonction publique, de deux grandes universités et d'un secteur technologique stable. La demande y est donc moins saisonnière que dans la plupart des villes canadiennes — mais elle culmine tout de même à la fin de l'été, à l'arrivée des étudiants.",
      "RentBolt représente directement les immeubles ci-dessous. Un conseiller peut donc vous dire quelles unités sont réellement disponibles, à quoi ressemble vraiment le trajet vers le centre-ville, et comment on vit dans un immeuble, au-delà de la visite.",
    ],
    faqs: [
      {
        q: "Quel est le meilleur secteur pour louer à Ottawa ?",
        a: "Tout dépend de vos déplacements. Le Centre-ville et la Côte-de-Sable sont à distance de marche du centre et des universités. Westboro et Hintonburg offrent plus d'espace et une rue commerçante plus animée, un peu plus loin. Nos conseillers cibleront les immeubles qui vous conviennent.",
      },
      {
        q: "Quelle est la période la plus achalandée pour louer à Ottawa ?",
        a: "La fin de l'été, quand les étudiants arrivent pour septembre à l'Université d'Ottawa, à Carleton et à Algonquin. Si vous déménagez à ce moment-là, commencez à chercher au printemps.",
      },
      FREE,
    ],
  },

  toronto: {
    headline: "Appartements à louer à Toronto",
    blurb:
      "Des appartements partout à Toronto avec un conseiller RentBolt qui travaille directement avec les immeubles, pas avec un agrégateur d'annonces.",
    intro: [
      "Toronto est le marché locatif le plus concurrentiel au pays, et les bons logements partent souvent quelques jours après leur affichage. Être le premier compte ici plus que partout ailleurs où nous sommes présents, tout comme le fait d'avoir quelqu'un qui entend parler d'une unité avant qu'elle soit annoncée.",
      "Les immeubles ci-dessous sont ceux que RentBolt représente directement. Un conseiller peut organiser une visite rapidement, vous dire ce que la demande exige réellement, et vous dire franchement si vous êtes un candidat réaliste pour un immeuble donné avant que vous y consacriez une semaine.",
    ],
    faqs: [
      {
        q: "À quelle vitesse les appartements se louent-ils à Toronto ?",
        a: "Rapidement. Les logements recherchés sont souvent loués en quelques jours. Avoir vos documents prêts avant la visite — pièce d'identité, preuve de revenu et références — est le plus grand avantage que vous puissiez vous donner.",
      },
      {
        q: "Que faut-il pour faire une demande de logement à Toronto ?",
        a: "Habituellement une pièce d'identité avec photo, une preuve de revenu comme des talons de paie récents ou une lettre d'emploi, et des références d'un ancien propriétaire. Les exigences varient d'un immeuble à l'autre, et un conseiller vous dira ce qu'un immeuble précis demande.",
      },
      FREE,
    ],
  },

  mississauga: {
    headline: "Appartements à louer à Mississauga",
    blurb:
      "Des appartements à Mississauga, du centre-ville au bord du lac, avec un conseiller qui connaît directement les immeubles.",
    intro: [
      "Mississauga attire les locataires qui veulent plus d'espace que ce qu'offre le centre-ville de Toronto, sans renoncer au trajet : le train GO rejoint la gare Union en bien moins d'une heure à partir de plusieurs gares, et MiWay dessert la ville elle-même.",
      "RentBolt travaille directement avec les immeubles ci-dessous. Un conseiller peut vous dire lesquels conviennent à un trajet quotidien vers Toronto, lesquels sont mieux adaptés aux familles, et ce qui est réellement disponible maintenant plutôt que ce qui traîne encore en ligne.",
    ],
    faqs: [
      {
        q: "Est-ce moins cher de louer à Mississauga qu'à Toronto ?",
        a: "En général, les locataires y trouvent plus d'espace pour le même prix qu'au centre-ville de Toronto, mais l'écart varie selon l'immeuble et la proximité d'une gare GO. Un conseiller peut comparer des immeubles précis avec vous.",
      },
      {
        q: "Combien de temps dure le trajet de Mississauga au centre-ville de Toronto ?",
        a: "En train GO, sur la ligne Lakeshore West, il faut environ une demi-heure pour atteindre la gare Union, selon la gare et l'heure. En voiture, la durée varie beaucoup plus selon la circulation.",
      },
      FREE,
    ],
  },

  ajax: {
    headline: "Appartements à louer à Ajax",
    blurb:
      "Des appartements à Ajax et dans la région de Durham, avec un conseiller RentBolt qui travaille directement avec chaque immeuble.",
    intro: [
      "Ajax se trouve au bord du lac Ontario, dans la région de Durham, à l'est de Toronto, et le train GO de la ligne Lakeshore East la relie à la gare Union. La ville attire les locataires qui veulent des immeubles plus récents et plus d'espace que le centre-ville n'en permet, tout en gardant un train direct pour aller travailler.",
      "Les immeubles ci-dessous sont ceux que RentBolt représente directement. Un conseiller peut donc organiser une visite et vous dire ce qui est réellement disponible, plutôt que ce qui est encore affiché en ligne.",
    ],
    faqs: [
      {
        q: "Comment se rendre d'Ajax à Toronto ?",
        a: "Ajax est sur la ligne Lakeshore East du train GO, avec un service direct jusqu'à la gare Union, et l'autoroute 401 traverse la région pour les automobilistes.",
      },
      {
        q: "Ajax est-elle une bonne ville où louer ?",
        a: "Elle convient aux locataires qui veulent des immeubles plus récents, plus d'espace et un trajet simple en train vers Toronto. L'offre y est plus restreinte qu'en ville : quand le bon logement se présente, il vaut la peine d'agir.",
      },
      FREE,
    ],
  },

  london: {
    headline: "Appartements à louer à London (Ontario)",
    blurb:
      "Des appartements partout à London, en Ontario, avec un conseiller en location qui connaît directement chaque immeuble.",
    intro: [
      "Le marché locatif de London est façonné par l'Université Western et le Collège Fanshawe : le cycle de septembre y est très marqué, et la concurrence est réelle à la fin de l'été pour les logements bien situés.",
      "RentBolt représente directement les immeubles ci-dessous. Un conseiller peut vous dire lesquels sont réalistes pour un budget étudiant, lesquels conviennent aux familles ou aux professionnels, et ce qui est réellement disponible pour votre date d'emménagement.",
    ],
    faqs: [
      {
        q: "Quand chercher un appartement à London, en Ontario ?",
        a: "Si vous emménagez pour septembre, commencez au printemps. La demande étudiante autour de Western et de Fanshawe resserre considérablement le marché pendant l'été.",
      },
      {
        q: "Y a-t-il des appartements adaptés aux étudiants à London ?",
        a: "Oui, et plusieurs immeubles ont l'habitude des demandes d'étudiants et des garants. Un conseiller peut vous diriger vers ceux qui sont près du campus et du transport en commun.",
      },
      FREE,
    ],
  },

  "kitchener-waterloo": {
    headline: "Appartements à louer à Kitchener–Waterloo",
    blurb:
      "Des appartements partout à Kitchener, Waterloo et Cambridge, avec un conseiller qui travaille directement avec les immeubles.",
    intro: [
      "Kitchener–Waterloo réunit un important secteur technologique et deux universités : la demande y est soutenue toute l'année, avec une forte pointe à chaque changement de session de stage coopératif. Le train léger ION a aussi concentré les immeubles récents le long de son tracé.",
      "RentBolt travaille directement avec les immeubles ci-dessous. Un conseiller peut donc vous dire ce qui est réellement disponible, ce qui convient à un stage de quatre mois, et quels immeubles valent la marche jusqu'au train léger.",
    ],
    faqs: [
      {
        q: "Peut-on louer pour un stage coopératif de quatre mois à Kitchener–Waterloo ?",
        a: "Certains immeubles acceptent des durées plus courtes et des sous-locations, mais la plupart des baux sont de douze mois. Donnez vos dates à un conseiller et il se concentrera sur les immeubles qui peuvent s'y adapter.",
      },
      {
        q: "Vaut-il mieux louer à Waterloo ou à Kitchener ?",
        a: "Waterloo est plus près des universités, le centre-ville de Kitchener compte davantage d'immeubles locatifs récents, et le train léger ION relie les deux. La bonne réponse dépend de vos déplacements.",
      },
      FREE,
    ],
  },
};
