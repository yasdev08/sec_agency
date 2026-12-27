export const nameError = (value: string) =>
  value.trim() ? undefined : "Indiquez votre nom ou celui de votre société.";

export const phoneError = (value: string) => {
  if (!value.trim()) return "Indiquez un numéro de téléphone.";
  return value.replace(/\D/g, "").length >= 9
    ? undefined
    : "Ce numéro semble incomplet. Exemple : 06 12 34 56 78.";
};

export const emailError = (value: string) => {
  if (!value.trim()) return "Indiquez une adresse e-mail.";
  return /^\S+@\S+\.\S+$/.test(value.trim())
    ? undefined
    : "Cette adresse semble incorrecte. Exemple : nom@societe.fr.";
};
