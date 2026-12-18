export const instagram = "https://www.instagram.com/aristeo.obrador/";
export const whatsapp = "https://wa.me/34617777214";
export const directions =
  "https://www.google.com/maps/search/?api=1&query=Aristeo+Obrador+Calle+Arena+4+Las+Palmas+de+Gran+Canaria";

export const cakes = [
  {
    id: "clasica",
    name: "Clásica",
    description: "Queso Flor de Guía, una base fina de galleta y el centro bien cremoso.",
  },
  {
    id: "pistacho",
    name: "Pistacho",
    description: "Con nuestra crema de pistacho tostado, hecha en el obrador.",
  },
  {
    id: "chocolate",
    name: "Chocolate 70%",
    description: "Chocolate negro sobre una base de galleta de cacao.",
  },
  {
    id: "canaria",
    name: "Canaria",
    description: "El punto salado del queso curado de Pajonales en cada bocado.",
  },
];

export type Cake = (typeof cakes)[number];

export const hours = [
  { days: "Lunes", time: "15:30 – 20:00" },
  { days: "Martes a sábado", time: "10:30 – 20:00" },
  { days: "Domingo", time: "11:00 – 14:00" },
];
