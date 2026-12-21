export const instagram = "https://www.instagram.com/aristeo.obrador/";
export const whatsapp = "https://wa.me/34617777214";
export const directions =
  "https://www.google.com/maps/search/?api=1&query=Aristeo+Obrador+Calle+Arena+4+Las+Palmas+de+Gran+Canaria";

export const euros = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 0,
});

export const formats = [
  { name: "Porción" },
  { name: "S", diameter: 13 },
  { name: "M", diameter: 22 },
  { name: "L", diameter: 26 },
].map(({ name, diameter }) => ({
  name,
  diameter,
  label: diameter ? `${name} (${diameter} cm)` : name,
}));

export type Cake = {
  id: string;
  name: string;
  prices: [portion: number, small: number, medium: number, large: number];
  image?: string;
  description?: string;
};

export const cakes: Cake[] = [
  {
    id: "clasica",
    name: "Clásica",
    prices: [5, 12, 24, 34],
    image: "/clasica.webp",
    description: "Queso Flor de Guía, una base fina de galleta y el centro bien cremoso.",
  },
  {
    id: "canaria",
    name: "Canaria",
    prices: [5.5, 13, 26, 36],
    image: "/canaria.webp",
    description: "El punto salado del queso curado de Pajonales en cada bocado.",
  },
  {
    id: "pistacho",
    name: "Pistacho",
    prices: [6, 14, 28, 40],
    image: "/pistacho.webp",
    description: "Con nuestra crema de pistacho tostado, hecha en el obrador.",
  },
  { id: "biscoff", name: "Biscoff®", prices: [5.5, 13, 26, 36] },
  {
    id: "chocolate",
    name: "Chocolate 70%",
    prices: [6, 14, 28, 38],
    image: "/chocolate.webp",
    description: "Chocolate negro sobre una base de galleta de cacao.",
  },
  { id: "gorgonzola", name: "Gorgonzola", prices: [5.5, 13, 26, 36] },
  { id: "dulce-de-leche", name: "Dulce de Leche", prices: [5.5, 13, 26, 36] },
  { id: "kinder", name: "Kinder®", prices: [6, 14, 28, 38] },
  { id: "donuts", name: "Donuts®", prices: [6.5, 15, 30, 42] },
  { id: "petit-suisse", name: "Petit Suisse®", prices: [6.5, 15, 30, 42] },
  { id: "oreo", name: "Oreo®", prices: [6, 15, 28, 38] },
  { id: "yogur", name: "Yogur", prices: [6.5, 15, 30, 40] },
  { id: "tirma", name: "Tirma®", prices: [6, 14, 28, 38] },
  { id: "brownie", name: "Brownie", prices: [6, 14, 26, 38] },
  { id: "gofio", name: "Gofio", prices: [5.5, 13, 26, 38] },
];

export const hours = [
  { days: "Lunes", time: "15:30 – 20:00" },
  { days: "Martes a sábado", time: "10:30 – 20:00" },
  { days: "Domingo", time: "11:00 – 14:00" },
];
