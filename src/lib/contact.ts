export const maxAttachmentBytes = 3_000_000;
export const attachmentLimitMessage = "Le total des pièces jointes doit être inférieur ou égal à 3 Mo.";
export const contactUnavailableMessage = "Votre demande n’a pas pu être envoyée. Réessayez ou utilisez l’adresse e-mail indiquée sur cette page.";

export const contactFieldLimits = {
  firstName: 100,
  lastName: 100,
  company: 200,
  email: 254,
  phone: 50,
  message: 5_000
};

export const contactProjectTypes = [
  "Tableau électrique",
  "Projet tertiaire",
  "Projet industriel",
  "Adaptation ou extension",
  "Autre"
];
