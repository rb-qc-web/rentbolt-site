// Privacy policy and terms of use, in English and French.
//
// Privacy policy: the old site's policy (May 2025), lightly improved and
// brought in line with Quebec's Law 25. Terms: written for the new site. Have counsel review before
// relying on them; edit the text here, the pages render whatever is below.
// Spanish visitors are shown the English text with a short note.

export const EFFECTIVE = { en: "December 17, 2026", fr: "17 décembre 2026" };

const CONTACT = {
  company: "RentBolt Platform Inc. / RentBolt Platform Ontario Inc.",
  address: "227 Galt #320, Montréal, QC H4G 2P3",
  email: "hello@rentbolt.ca",
  phone: "(438) 793-7514",
};

const privacy = {
  en: {
    title: "Privacy Policy",
    metaDesc: "How RentBolt collects, uses and protects your personal information.",
    effective: `Effective ${EFFECTIVE.en}`,
    intro: "RentBolt Platform Inc., including RentBolt Platform Ontario Inc. (\"RentBolt\", \"we\"), is committed to protecting your privacy and handling your personal information responsibly. This policy explains what we collect, how and why we use it, and your rights. It follows Canada's Personal Information Protection and Electronic Documents Act (PIPEDA) and Quebec's Act respecting the protection of personal information in the private sector.",
    sections: [
      { h: "1. Information we collect",
        p: ["Depending on how you work with us, we may collect:"],
        list: [
          "Your full name, phone number and email address.",
          "Your rental preferences and the locations you are interested in.",
          "Employment and financial information, such as pay stubs.",
          "Documents submitted with a rental application.",
          "Government-issued identification.",
          "Your Social Insurance Number (SIN), only where applicable.",
          "Credit check documentation, mainly through rental application platforms.",
          "How you use our website, through analytics tools.",
        ] },
      { h: "2. How we collect it",
        list: [
          "Contact and inquiry forms on our website.",
          "Rental applications submitted through our platform.",
          "Your communications with us, and with the landlords, tenants and agents involved in your rental.",
        ] },
      { h: "3. How we use it",
        list: [
          "To answer your inquiries and suggest suitable apartments.",
          "To arrange showings and property visits.",
          "To screen tenants and share applications with the landlords you apply to.",
          "To keep you updated on your application and its outcome.",
          "To improve our services and understand how our website is used.",
        ] },
      { h: "4. Who we share it with",
        list: [
          "Our leasing agents.",
          "The property owners or landlords you apply to.",
          "Service providers we use to run our website and manage leads, showings and applications. They may use your information only to provide their services to us.",
          "Authorities, where the law requires it.",
        ],
        after: ["We never sell or rent your personal information to third parties."] },
      { h: "5. Where it is stored and for how long",
        p: ["Some of our service providers store information outside Quebec and Canada, including in the United States, where it may be subject to local laws. We choose providers that protect it adequately.",
          "We keep your information only as long as needed for the purposes above or as required by law, then delete it or make it anonymous."] },
      { h: "6. Your rights",
        p: [`You may access your personal information, ask us to correct or delete it, and withdraw your consent, subject to legal and contractual restrictions. To make a request, email ${CONTACT.email}. We will reply within 30 days. If you are not satisfied, you may contact the Commission d'accès à l'information du Québec or the Office of the Privacy Commissioner of Canada.`] },
      { h: "7. Cookies and analytics",
        p: ["We use analytics tools to measure traffic and improve your experience on our website. Some of these tools may use cookies or browser identifiers. You can disable cookies in your browser settings."] },
      { h: "8. Marketing",
        p: ["We do not currently send marketing emails. If we do in the future, we will ask for your consent first, and every email will include a way to unsubscribe."] },
      { h: "9. Security",
        p: ["We protect your information with access controls, secure connections and access limited to the people who need it. If a privacy incident creates a risk of serious harm, we will notify you and the authorities as the law requires."] },
      { h: "10. Changes to this policy",
        p: ["We may update this policy from time to time. Any new version will be posted on this page with a revised effective date."] },
      { h: "11. Contact",
        p: [`Our President & CEO is responsible for the protection of personal information at RentBolt. For any privacy question or request, contact ${CONTACT.email}, ${CONTACT.phone}, or ${CONTACT.address}.`] },
    ],
  },
  fr: {
    title: "Politique de confidentialité",
    metaDesc: "Comment RentBolt recueille, utilise et protège vos renseignements personnels.",
    effective: `En vigueur le ${EFFECTIVE.fr}`,
    intro: "RentBolt Platform Inc., y compris RentBolt Platform Ontario Inc. (« RentBolt », « nous »), s'engage à protéger votre vie privée et à traiter vos renseignements personnels de façon responsable. Cette politique explique ce que nous recueillons, comment et pourquoi nous l'utilisons, et quels sont vos droits. Elle respecte la Loi sur la protection des renseignements personnels et les documents électroniques (LPRPDE) du Canada et la Loi sur la protection des renseignements personnels dans le secteur privé du Québec.",
    sections: [
      { h: "1. Renseignements que nous recueillons",
        p: ["Selon la façon dont vous faites affaire avec nous, nous pouvons recueillir :"],
        list: [
          "Vos nom complet, numéro de téléphone et adresse courriel.",
          "Vos préférences de location et les secteurs qui vous intéressent.",
          "Des renseignements sur votre emploi et votre situation financière, comme des talons de paie.",
          "Les documents joints à une demande de location.",
          "Une pièce d'identité délivrée par le gouvernement.",
          "Votre numéro d'assurance sociale (NAS), seulement lorsque c'est applicable.",
          "Des documents de vérification de crédit, principalement par l'intermédiaire de plateformes de demande de location.",
          "Votre utilisation de notre site Web, au moyen d'outils d'analyse.",
        ] },
      { h: "2. Comment nous les recueillons",
        list: [
          "Par les formulaires de contact et de demande de notre site Web.",
          "Par les demandes de location soumises sur notre plateforme.",
          "Par vos échanges avec nous, ainsi qu'avec les propriétaires, locataires et agents concernés par votre location.",
        ] },
      { h: "3. Comment nous les utilisons",
        list: [
          "Pour répondre à vos demandes et vous proposer des logements qui vous conviennent.",
          "Pour organiser des visites de logements.",
          "Pour évaluer les candidatures des locataires et transmettre les demandes aux propriétaires visés.",
          "Pour vous tenir informé de votre demande et de son résultat.",
          "Pour améliorer nos services et comprendre l'utilisation de notre site Web.",
        ] },
      { h: "4. Avec qui nous les partageons",
        list: [
          "Nos agents de location.",
          "Les propriétaires ou locateurs auprès desquels vous faites une demande.",
          "Les fournisseurs de services que nous utilisons pour exploiter notre site Web et gérer les demandes, les visites et les candidatures. Ils ne peuvent utiliser vos renseignements que pour nous fournir leurs services.",
          "Les autorités, lorsque la loi l'exige.",
        ],
        after: ["Nous ne vendons ni ne louons jamais vos renseignements personnels à des tiers."] },
      { h: "5. Lieu et durée de conservation",
        p: ["Certains de nos fournisseurs conservent des renseignements à l'extérieur du Québec et du Canada, notamment aux États-Unis, où ils peuvent être assujettis aux lois locales. Nous choisissons des fournisseurs qui les protègent adéquatement.",
          "Nous conservons vos renseignements seulement le temps nécessaire aux fins décrites ci-dessus ou selon ce que la loi exige, puis nous les détruisons ou les rendons anonymes."] },
      { h: "6. Vos droits",
        p: [`Vous pouvez consulter vos renseignements personnels, nous demander de les corriger ou de les supprimer, et retirer votre consentement, sous réserve des restrictions légales et contractuelles. Pour faire une demande, écrivez à ${CONTACT.email}. Nous vous répondrons dans un délai de 30 jours. Si notre réponse ne vous satisfait pas, vous pouvez vous adresser à la Commission d'accès à l'information du Québec ou au Commissariat à la protection de la vie privée du Canada.`] },
      { h: "7. Témoins et outils d'analyse",
        p: ["Nous utilisons des outils d'analyse pour mesurer la fréquentation de notre site Web et améliorer votre expérience. Certains de ces outils peuvent utiliser des témoins (cookies) ou des identifiants de navigateur. Vous pouvez désactiver les témoins dans les réglages de votre navigateur."] },
      { h: "8. Marketing",
        p: ["Nous n'envoyons pas de courriels promotionnels pour le moment. Si nous le faisons un jour, nous vous demanderons d'abord votre consentement, et chaque courriel comprendra un moyen de vous désabonner."] },
      { h: "9. Sécurité",
        p: ["Nous protégeons vos renseignements au moyen de contrôles d'accès, de connexions sécurisées et d'un accès réservé aux personnes qui en ont besoin. Si un incident de confidentialité présente un risque de préjudice sérieux, nous vous en aviserons, ainsi que les autorités, comme la loi l'exige."] },
      { h: "10. Modifications",
        p: ["Nous pouvons mettre cette politique à jour de temps à autre. Toute nouvelle version sera publiée sur cette page avec une date d'entrée en vigueur révisée."] },
      { h: "11. Nous joindre",
        p: [`Notre président et chef de la direction est responsable de la protection des renseignements personnels chez RentBolt. Pour toute question ou demande, écrivez à ${CONTACT.email}, appelez au ${CONTACT.phone} ou écrivez-nous au ${CONTACT.address}.`] },
    ],
  },
};

const terms = {
  en: {
    title: "Terms of Use",
    metaDesc: "The terms that apply when you use rentbolt.ca.",
    effective: `Effective ${EFFECTIVE.en}`,
    intro: "These terms apply when you use rentbolt.ca, operated by RentBolt Platform Inc. and RentBolt Platform Ontario Inc. (\"RentBolt\", \"we\"). By using the site, you agree to them.",
    sections: [
      { h: "1. What RentBolt does",
        p: ["RentBolt helps people find apartments for rent and works with property owners and managers to lease their units. Leases are signed between the tenant and the building's owner or manager, on that owner's terms."] },
      { h: "2. Listings",
        p: ["Listing information, including availability, prices, photos and features, comes from property owners and managers and can change at any time. We work to keep it accurate but cannot guarantee that a unit is available, that a price is current, or that an application will be approved. Photos and illustrations may show a typical unit rather than the exact one. The lease you sign with the owner is what governs your tenancy."] },
      { h: "3. Using the site",
        p: ["You may use the site to look for a home, contact us or learn about our services. You agree not to:"],
        list: [
          "give false information or apply in someone else's name;",
          "copy, scrape or collect listings or other content by automated means, or reuse them on another site or service;",
          "interfere with the site's operation or security, or try to access parts of it that are not public;",
          "use the site for any unlawful purpose.",
        ] },
      { h: "4. Information you send us",
        p: ["You are responsible for the information you submit being accurate. By sending a form, you agree that we may contact you about your request and share it as described in our Privacy Policy."] },
      { h: "5. Intellectual property",
        p: ["The RentBolt name, logo, site design, text and photos belong to RentBolt or its licensors. You may not reuse them without our written permission."] },
      { h: "6. Links to other sites",
        p: ["The site may link to sites we do not control. We are not responsible for their content or practices."] },
      { h: "7. Limitation of liability",
        p: ["The site is provided as is. To the extent the law allows, RentBolt is not liable for indirect losses arising from your use of the site or from relying on listing information. Nothing in these terms limits rights you have under consumer protection laws that apply to you."] },
      { h: "8. Changes",
        p: ["We may update these terms. The new version will be posted on this page with a new effective date, and applies from that date."] },
      { h: "9. Governing law",
        p: ["These terms are governed by the laws of Quebec and the federal laws of Canada that apply there, without limiting the protection of the consumer laws of the province where you live."] },
      { h: "10. Contact",
        p: [`${CONTACT.company}, ${CONTACT.address}. ${CONTACT.email} · ${CONTACT.phone}`] },
    ],
  },
  fr: {
    title: "Conditions d'utilisation",
    metaDesc: "Les conditions qui s'appliquent lorsque vous utilisez rentbolt.ca.",
    effective: `En vigueur le ${EFFECTIVE.fr}`,
    intro: "Ces conditions s'appliquent lorsque vous utilisez rentbolt.ca, exploité par RentBolt Platform Inc. et RentBolt Platform Ontario Inc. (« RentBolt », « nous »). En utilisant le site, vous les acceptez.",
    sections: [
      { h: "1. Ce que fait RentBolt",
        p: ["RentBolt aide les gens à trouver un logement à louer et travaille avec les propriétaires et gestionnaires d'immeubles pour louer leurs logements. Le bail est conclu entre le locataire et le propriétaire ou le gestionnaire de l'immeuble, selon les conditions de ce dernier."] },
      { h: "2. Annonces",
        p: ["Les renseignements des annonces, y compris la disponibilité, les prix, les photos et les caractéristiques, proviennent des propriétaires et gestionnaires et peuvent changer en tout temps. Nous veillons à leur exactitude, mais ne pouvons garantir qu'un logement est disponible, qu'un prix est à jour ou qu'une demande sera acceptée. Les photos et illustrations peuvent montrer un logement type plutôt que le logement exact. C'est le bail signé avec le propriétaire qui régit votre location."] },
      { h: "3. Utilisation du site",
        p: ["Vous pouvez utiliser le site pour chercher un logement, nous joindre ou vous renseigner sur nos services. Vous vous engagez à ne pas :"],
        list: [
          "fournir de faux renseignements ni faire une demande au nom d'une autre personne;",
          "copier, extraire ou recueillir des annonces ou d'autres contenus par des moyens automatisés, ni les réutiliser sur un autre site ou service;",
          "nuire au fonctionnement ou à la sécurité du site, ni tenter d'accéder à des parties qui ne sont pas publiques;",
          "utiliser le site à des fins illégales.",
        ] },
      { h: "4. Renseignements que vous nous transmettez",
        p: ["Vous êtes responsable de l'exactitude des renseignements que vous soumettez. En envoyant un formulaire, vous acceptez que nous communiquions avec vous au sujet de votre demande et que nous la partagions comme le décrit notre Politique de confidentialité."] },
      { h: "5. Propriété intellectuelle",
        p: ["Le nom et le logo RentBolt, la conception du site, ses textes et ses photos appartiennent à RentBolt ou à ses concédants. Vous ne pouvez pas les réutiliser sans notre autorisation écrite."] },
      { h: "6. Liens vers d'autres sites",
        p: ["Le site peut contenir des liens vers des sites que nous ne contrôlons pas. Nous ne sommes pas responsables de leur contenu ni de leurs pratiques."] },
      { h: "7. Limitation de responsabilité",
        p: ["Le site est fourni tel quel. Dans la mesure permise par la loi, RentBolt n'est pas responsable des pertes indirectes découlant de votre utilisation du site ou de la confiance accordée aux renseignements des annonces. Rien dans ces conditions ne limite les droits que vous confèrent les lois sur la protection du consommateur qui s'appliquent à vous."] },
      { h: "8. Modifications",
        p: ["Nous pouvons mettre ces conditions à jour. La nouvelle version sera publiée sur cette page avec une nouvelle date d'entrée en vigueur et s'appliquera à compter de cette date."] },
      { h: "9. Droit applicable",
        p: ["Ces conditions sont régies par les lois du Québec et les lois fédérales du Canada qui s'y appliquent, sans limiter la protection des lois sur la consommation de la province où vous résidez."] },
      { h: "10. Nous joindre",
        p: [`${CONTACT.company}, ${CONTACT.address}. ${CONTACT.email} · ${CONTACT.phone}`] },
    ],
  },
};

const ES_NOTE = "Esta página está disponible en inglés y en francés. Si tienes preguntas, escríbenos a hello@rentbolt.ca.";

export function legalDoc(kind, lang) {
  const set = kind === "privacy" ? privacy : terms;
  const doc = set[lang] || set.en;
  return lang === "es" ? { ...doc, note: ES_NOTE } : doc;
}
