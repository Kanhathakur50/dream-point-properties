export const OFFICE = "918708247758";

export type Item = {
  id: number;
  title: string;
  loc: string;
  info: string;
  price: string;
  type: string;
  img: string;
  icon: string;
  phone?: string;
  owner?: string;
  ownerName?: string;
};

export const defaults: Item[] = [
  { id: 1, title: "Royal Villa", loc: "Sector 150, Noida", info: "4 Beds | 4 Baths | 3200 sq ft", price: "₹4.2 Cr", type: "Villa", img: "/images/p1.jpg", icon: "🏡" },
  { id: 2, title: "Luxury Apartment", loc: "Greater Noida West", info: "3 Beds | 3 Baths | 1850 sq ft", price: "₹1.35 Cr", type: "Apartment", img: "/images/p2.jpg", icon: "🏢" },
  { id: 3, title: "Green Valley Plot", loc: "Yamuna Expressway", info: "250 sq yd", price: "₹85 Lakh", type: "Plot", img: "/images/p3.jpg", icon: "🌳" },
  { id: 4, title: "Golden Orchid Villa", loc: "Sector 128, Noida", info: "5 Beds | 5 Baths | 4500 sq ft", price: "₹5.6 Cr", type: "Villa", img: "/images/p4.jpg", icon: "🏡" },
  { id: 5, title: "Urban Nest 2BHK", loc: "Sector 137, Noida", info: "2 Beds | 2 Baths | 1050 sq ft", price: "₹78 Lakh", type: "Apartment", img: "/images/p5.jpg", icon: "🏢" },
  { id: 6, title: "Business Hub", loc: "Sector 62, Noida", info: "Office | 2400 sq ft", price: "₹2.8 Cr", type: "Commercial", img: "/images/p6.jpg", icon: "🏬" },
];

export function fullNumber(raw?: string) {
  const d = (raw || OFFICE).replace(/\D/g, "");
  return d.length === 10 ? "91" + d : d;
}