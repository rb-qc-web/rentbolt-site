// Privacy policy and terms of use, in English and French.
//
// Written for the new site (Dec 2026), keeping the structure and contact
// details of the old site's policies (May 2025). Have counsel review before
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
    intro: "This policy explains what personal information RentBolt collects through rentbolt.ca, why, who we share it with and the choices you have. It applies to RentBolt Platform Inc. and RentBolt Platform Ontario Inc. (\"RentBolt\", \"we\"). We handle personal information in line with Quebec's Act respecting the protection of personal information in the private sector and Canada's Personal Information Protection and Electronic Documents Act (PIPEDA).",
    sections: [
      { h: "1. Person in charge of personal information",
        p: [`Our President & CEO is the person in charge of the protection of personal information at RentBolt. You can reach them at ${CONTACT.email}, by phone at ${CONTACT.phone}, or by mail at ${CONTACT.address}.`] },
      { h: "2. Information we collect",
        p: ["Information you give us through the forms on the site:"],
        list: [
          "Contact details: your name, email address and phone number.",
          "What you're looking for: city, unit types, budget, move-in date, pets, furnished or not, features you want, and any message you write.",
          "For property owners and managers: your company, role, the city and size of your portfolio, and your message.",
          "Saved listings you ask us to email to you.",
        ],
        after: ["The website does not ask for government ID, social insurance numbers, pay stubs or bank statements. If you go on to apply for a unit, our team or the building's owner may ask for documents through their own application process, under their own privacy policy.",
          "Information collected automatically: anonymous statistics about how the site is used (pages visited, device type, approximate country), through Vercel Web Analytics, which does not use cookies or identify you; and technical logs (such as IP address and browser type) kept by our hosting provider for security."] },
      { h: "3. How we use it",
        list: [
          "To reply to you, suggest apartments and arrange viewings.",
          "To pass your inquiry to the owner or manager of a building you asked about, so they can consider your file.",
          "To reply to property owners about our leasing services.",
          "To run, secure and improve the site.",
        ],
        after: ["We do not sell or rent your personal information."] },
      { h: "4. Who we share it with",
        list: [
          "The RentBolt team and the independent leasing agents who work with us, to help you.",
          "The owner or manager of a building you inquire about or apply to.",
          "Service providers that run parts of the site and our operations for us: website hosting, our database, our client-management software and email delivery. They may use your information only to provide their service to us.",
          "Authorities, where the law requires it.",
        ] },
      { h: "5. Where your information is kept",
        p: ["Some of our service providers store information outside Quebec and Canada, including in the United States. Before using a provider we assess whether your information will be adequately protected, and we rely on contractual safeguards. Information stored outside Canada may be subject to the laws of that country."] },
      { h: "6. How long we keep it",
        p: ["We keep your information only as long as we need it for the purposes above, or as the law requires. After that we delete it or make it anonymous. You can ask us to delete it sooner at any time."] },
      { h: "7. Your rights",
        p: [`You can ask to see the personal information we hold about you, have it corrected, withdraw your consent, have it deleted, or receive it in a commonly used format. Write to ${CONTACT.email}. We will answer within 30 days. If you are not satisfied with our answer, you can contact the Commission d'accès à l'information du Québec or the Office of the Privacy Commissioner of Canada.`] },
      { h: "8. Cookies and browser storage",
        p: ["We do not use advertising or tracking cookies. The site stores a few things in your own browser so it works the way you expect, such as the listings you save and your search filters. They stay on your device and you can clear them at any time in your browser settings."] },
      { h: "9. Emails from us",
        p: ["We email you about your own inquiry. We will not send you marketing emails without your consent, and every marketing email will include a way to unsubscribe."] },
      { h: "10. Security",
        p: ["We protect your information with access controls, encrypted connections and limited access for staff. If a confidentiality incident creates a risk of serious harm, we will notify you and the authorities as the law requires."] },
      { h: "11. Children",
        p: ["The site is not intended for children under 14, and we do not knowingly collect their information."] },
      { h: "12. Changes to this policy",
        p: ["We may update this policy. The new version will be posted on this page with a new effective date."] },
      { h: "13. Contact",
        p: [`${CONTACT.company}, ${CONTACT.address}. ${CONTACT.email} · ${CONTACT.phone}`] },
    ],
  },
  fr: {
    title: "Politique de confidentialité",
    metaDesc: "Comment RentBolt recueille, utilise et protège vos renseignements personnels.",
    effective: `En vigueur le ${EFFECTIVE.fr}`,
    intro: "Cette politique explique quels renseignements personnels RentBolt recueille sur rentbolt.ca, pourquoi, avec qui nous les partageons et les choix dont vous disposez. Elle s'applique à RentBolt Platform Inc. et à RentBolt Platform Ontario Inc. (« RentBolt », « nous »). Nous traitons les renseignements personnels conformément à la Loi sur la protection des renseignements personnels dans le secteur privé du Québec et à la Loi sur la protection des renseignements personnels et les documents électroniques (LPRPDE) du Canada.",
    sections: [
      { h: "1. Responsable de la protection des renseignements personnels",
        p: [`Notre président et chef de la direction est la personne responsable de la protection des renseignements personnels chez RentBolt. Vous pouvez le joindre à ${CONTACT.email}, par téléphone au ${CONTACT.phone} ou par la poste au ${CONTACT.address}.`] },
      { h: "2. Renseignements que nous recueillons",
        p: ["Les renseignements que vous nous fournissez par les formulaires du site :"],
        list: [
          "Vos coordonnées : nom, adresse courriel et numéro de téléphone.",
          "Ce que vous recherchez : ville, types de logement, budget, date d'emménagement, animaux, meublé ou non, caractéristiques souhaitées et tout message que vous écrivez.",
          "Pour les propriétaires et gestionnaires : votre entreprise, votre rôle, la ville et la taille de votre portefeuille, et votre message.",
          "Les logements sauvegardés que vous nous demandez de vous envoyer par courriel.",
        ],
        after: ["Le site ne demande ni pièce d'identité, ni numéro d'assurance sociale, ni talons de paie, ni relevés bancaires. Si vous présentez ensuite une demande de location, notre équipe ou le propriétaire de l'immeuble peut vous demander des documents dans le cadre de son propre processus, selon sa propre politique de confidentialité.",
          "Renseignements recueillis automatiquement : des statistiques anonymes sur l'utilisation du site (pages consultées, type d'appareil, pays approximatif), au moyen de Vercel Web Analytics, qui n'utilise pas de témoins et ne vous identifie pas; et des journaux techniques (comme l'adresse IP et le type de navigateur) conservés par notre hébergeur à des fins de sécurité."] },
      { h: "3. Comment nous les utilisons",
        list: [
          "Pour vous répondre, vous proposer des logements et organiser des visites.",
          "Pour transmettre votre demande au propriétaire ou au gestionnaire d'un immeuble qui vous intéresse, afin qu'il puisse étudier votre dossier.",
          "Pour répondre aux propriétaires au sujet de nos services de location.",
          "Pour faire fonctionner, sécuriser et améliorer le site.",
        ],
        after: ["Nous ne vendons ni ne louons vos renseignements personnels."] },
      { h: "4. Avec qui nous les partageons",
        list: [
          "L'équipe de RentBolt et les agents de location indépendants qui travaillent avec nous, pour vous aider.",
          "Le propriétaire ou le gestionnaire d'un immeuble au sujet duquel vous faites une demande.",
          "Les fournisseurs qui exploitent pour nous certaines parties du site et de nos activités : hébergement du site, base de données, logiciel de gestion de la clientèle et envoi de courriels. Ils ne peuvent utiliser vos renseignements que pour nous fournir leur service.",
          "Les autorités, lorsque la loi l'exige.",
        ] },
      { h: "5. Où vos renseignements sont conservés",
        p: ["Certains de nos fournisseurs conservent des renseignements à l'extérieur du Québec et du Canada, notamment aux États-Unis. Avant de faire appel à un fournisseur, nous évaluons si vos renseignements bénéficieront d'une protection adéquate et nous nous appuyons sur des garanties contractuelles. Les renseignements conservés à l'extérieur du Canada peuvent être assujettis aux lois du pays concerné."] },
      { h: "6. Durée de conservation",
        p: ["Nous conservons vos renseignements uniquement le temps nécessaire aux fins décrites ci-dessus, ou selon ce que la loi exige. Ensuite, nous les détruisons ou les rendons anonymes. Vous pouvez nous demander de les supprimer plus tôt, en tout temps."] },
      { h: "7. Vos droits",
        p: [`Vous pouvez demander à consulter les renseignements personnels que nous détenons à votre sujet, à les faire corriger, à retirer votre consentement, à les faire supprimer ou à les recevoir dans un format couramment utilisé. Écrivez-nous à ${CONTACT.email}. Nous vous répondrons dans un délai de 30 jours. Si notre réponse ne vous satisfait pas, vous pouvez vous adresser à la Commission d'accès à l'information du Québec ou au Commissariat à la protection de la vie privée du Canada.`] },
      { h: "8. Témoins et stockage dans le navigateur",
        p: ["Nous n'utilisons pas de témoins publicitaires ni de témoins de suivi. Le site enregistre quelques éléments dans votre propre navigateur pour fonctionner comme vous vous y attendez, comme les logements que vous sauvegardez et vos filtres de recherche. Ils restent sur votre appareil et vous pouvez les effacer en tout temps dans les réglages de votre navigateur."] },
      { h: "9. Courriels de notre part",
        p: ["Nous vous écrivons au sujet de votre propre demande. Nous ne vous enverrons pas de courriels promotionnels sans votre consentement, et chacun comprendra un moyen de vous désabonner."] },
      { h: "10. Sécurité",
        p: ["Nous protégeons vos renseignements au moyen de contrôles d'accès, de connexions chiffrées et d'un accès limité pour notre personnel. Si un incident de confidentialité présente un risque de préjudice sérieux, nous vous en aviserons, ainsi que les autorités, comme la loi l'exige."] },
      { h: "11. Enfants",
        p: ["Le site ne s'adresse pas aux enfants de moins de 14 ans, et nous ne recueillons pas sciemment leurs renseignements."] },
      { h: "12. Modifications",
        p: ["Nous pouvons mettre cette politique à jour. La nouvelle version sera publiée sur cette page avec une nouvelle date d'entrée en vigueur."] },
      { h: "13. Nous joindre",
        p: [`${CONTACT.company}, ${CONTACT.address}. ${CONTACT.email} · ${CONTACT.phone}`] },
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
