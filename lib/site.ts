export const phoneDisplay = "+62 812 3712 8977";
export const email = "contact@islaindahretreat.com";

export function whatsapp(message = "Hello Isla Indah Retreat, I would like to plan my island stay.") {
  return `https://wa.me/6281237128977?text=${encodeURIComponent(message)}`;
}

export const navigation = [
  { label: "Retreats", href: "#retreats" },
  { label: "Experiences", href: "#experiences" },
  { label: "Stays", href: "#stays" },
  { label: "Dining", href: "#dining" },
  { label: "Gallery", href: "#gallery" },
  { label: "Getting here", href: "#location" },
];
