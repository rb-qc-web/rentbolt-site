import { labelKey, canonLabel } from "@/lib/labels";

// Translations for the inclusion, amenity and appliance labels that come out
// of the Monday dropdowns.
//
// The boards hold these in English and there is no French column, so they are
// translated here. Keys are normalised (lower case, punctuation removed — see
// labelKey) so "Laundry room", "Laundry Room" and "laundry-room" all hit the
// same entry. Built from the labels actually present on the Montreal and
// Toronto boards in November 2026.
//
// DISPLAY ONLY. Filtering and the URL always use the English label; nothing in
// here is ever compared against board data.
//
// A label with no entry is shown exactly as the board wrote it, in English.
// That is deliberate: a new amenity appears on the site immediately rather
// than vanishing until someone adds it here. The price a few Montreal labels
// carry ("White Stove – $30/month") is free text and is left untranslated.

const T = {
  // ---- inclusions ---------------------------------------------------------
  "heating":               { fr: "Chauffage", es: "Calefacción" },
  "heat":                  { fr: "Chauffage", es: "Calefacción" },
  "heating included":      { fr: "Chauffage inclus", es: "Calefacción incluida" },
  "hot water":             { fr: "Eau chaude", es: "Agua caliente" },
  "water":                 { fr: "Eau", es: "Agua" },
  "hot water included":    { fr: "Eau chaude incluse", es: "Agua caliente incluida" },
  "electricity":           { fr: "Électricité", es: "Electricidad" },
  "hydro":                 { fr: "Électricité", es: "Electricidad" },
  "electricity included":  { fr: "Électricité incluse", es: "Electricidad incluida" },
  "internet":              { fr: "Internet", es: "Internet" },
  "wifi included":         { fr: "Wi-Fi inclus", es: "Wifi incluido" },
  "parking":               { fr: "Stationnement", es: "Estacionamiento" },
  "parking included":      { fr: "Stationnement inclus", es: "Estacionamiento incluido" },
  "parking for a fee":     { fr: "Stationnement payant", es: "Estacionamiento con costo" },
  "appliances included":   { fr: "Électroménagers inclus", es: "Electrodomésticos incluidos" },
  "pet friendly":          { fr: "Animaux acceptés", es: "Admite mascotas" },
  "no inclusions":         { fr: "Aucune inclusion", es: "Sin servicios incluidos" },

  // ---- appliances ---------------------------------------------------------
  "stove":                 { fr: "Cuisinière", es: "Estufa" },
  "fridge":                { fr: "Réfrigérateur", es: "Refrigerador" },
  "dishwasher":            { fr: "Lave-vaisselle", es: "Lavavajillas" },
  "dishwasher in select units": { fr: "Lave-vaisselle dans certaines unités", es: "Lavavajillas en algunas unidades" },
  "microwave":             { fr: "Micro-ondes", es: "Microondas" },
  "microwave some units":  { fr: "Micro-ondes (certaines unités)", es: "Microondas (algunas unidades)" },
  "washer dryer":          { fr: "Laveuse-sécheuse", es: "Lavadora y secadora" },
  "washer dryer in unit":  { fr: "Laveuse-sécheuse dans l'unité", es: "Lavadora y secadora en la unidad" },
  "in unit laundry in some units": { fr: "Laveuse-sécheuse dans certaines unités", es: "Lavadora y secadora en algunas unidades" },
  "yes in selected units": { fr: "Oui, dans certaines unités", es: "Sí, en algunas unidades" },
  "laundry in building":   { fr: "Buanderie dans l'immeuble", es: "Lavandería en el edificio" },
  "air conditioning":      { fr: "Climatisation", es: "Aire acondicionado" },
  "a c":                   { fr: "Climatisation", es: "Aire acondicionado" },

  // ---- amenities ----------------------------------------------------------
  "gym":                   { fr: "Gym", es: "Gimnasio" },
  "fitness center":        { fr: "Centre de conditionnement physique", es: "Gimnasio" },
  "pool":                  { fr: "Piscine", es: "Piscina" },
  "indoor pool":           { fr: "Piscine intérieure", es: "Piscina cubierta" },
  "outdoor pool":          { fr: "Piscine extérieure", es: "Piscina exterior" },
  "laundry room":          { fr: "Buanderie", es: "Lavandería" },
  "coworking space":       { fr: "Espace de cotravail", es: "Espacio de coworking" },
  "co working space":      { fr: "Espace de cotravail", es: "Espacio de coworking" },
  "coworking lounge":      { fr: "Salon de cotravail", es: "Sala de coworking" },
  "bbq area":              { fr: "Aire de barbecue", es: "Zona de barbacoa" },
  "bbq terrace":           { fr: "Terrasse avec barbecue", es: "Terraza con barbacoa" },
  "cinema room":           { fr: "Salle de cinéma", es: "Sala de cine" },
  "movie theatre":         { fr: "Salle de cinéma", es: "Sala de cine" },
  "theatre":               { fr: "Salle de cinéma", es: "Sala de cine" },
  "rooftop terrace":       { fr: "Terrasse sur le toit", es: "Terraza en la azotea" },
  "rooftop patio":         { fr: "Terrasse sur le toit", es: "Terraza en la azotea" },
  "sundeck rooftop":       { fr: "Terrasse ensoleillée sur le toit", es: "Solárium en la azotea" },
  "terrace":               { fr: "Terrasse", es: "Terraza" },
  "bike storage":          { fr: "Rangement pour vélos", es: "Guardabicicletas" },
  "bike parking":          { fr: "Stationnement pour vélos", es: "Estacionamiento de bicicletas" },
  "ev charging":           { fr: "Bornes de recharge pour véhicules électriques", es: "Carga para vehículos eléctricos" },
  "games room":            { fr: "Salle de jeux", es: "Sala de juegos" },
  "game room":             { fr: "Salle de jeux", es: "Sala de juegos" },
  "games lounge":          { fr: "Salon de jeux", es: "Sala de juegos" },
  "kids playroom":         { fr: "Salle de jeux pour enfants", es: "Sala de juegos infantil" },
  "storage lockers":       { fr: "Casiers de rangement", es: "Bodegas" },
  "sauna":                 { fr: "Sauna", es: "Sauna" },
  "gulf simulator":        { fr: "Simulateur de golf", es: "Simulador de golf" },
  "golf simulator":        { fr: "Simulateur de golf", es: "Simulador de golf" },
  "outdoor play area":     { fr: "Aire de jeux extérieure", es: "Área de juegos exterior" },
  "playground":            { fr: "Terrain de jeux", es: "Parque infantil" },
  "party room":            { fr: "Salle de réception", es: "Salón de fiestas" },
  "lounge area":           { fr: "Salon commun", es: "Sala común" },
  "yoga studio":           { fr: "Studio de yoga", es: "Estudio de yoga" },
  "basketball courts":     { fr: "Terrains de basketball", es: "Canchas de baloncesto" },
  "bowling alley":         { fr: "Salle de quilles", es: "Bolera" },
  "karaoke room":          { fr: "Salle de karaoké", es: "Sala de karaoke" },
  "on site restaurant":    { fr: "Restaurant sur place", es: "Restaurante en el edificio" },
  "pet spa":               { fr: "Spa pour animaux", es: "Spa para mascotas" },
  "wine lounge":           { fr: "Salon de dégustation de vin", es: "Sala de vinos" },
  "sky lounge":            { fr: "Salon panoramique", es: "Salón panorámico" },
  "courtyard":             { fr: "Cour intérieure", es: "Patio interior" },
  "hot tub":               { fr: "Spa", es: "Jacuzzi" },
  "indoor spa":            { fr: "Spa intérieur", es: "Spa interior" },
  "dog park":              { fr: "Parc à chiens", es: "Parque para perros" },
  "guest suite":           { fr: "Suite pour invités", es: "Suite para invitados" },
};

/**
 * The label to show a visitor. English returns the input untouched.
 * Tries the label as written first, then its canonical form, so a board
 * dialect ("Hydro") and the filter label ("Electricity") both resolve.
 */
export function labelText(lang, raw) {
  const text = String(raw ?? "").trim();
  if (!text || lang === "en") return text;
  const hit = T[labelKey(text)] || T[labelKey(canonLabel(text))];
  return (hit && hit[lang]) || text;
}
