export const ADDRESS = "32 Trinity Road, Greendale, Harare, Zimbabwe";

const mapQuery = encodeURIComponent(ADDRESS);

export const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
export const MAP_EMBED = `https://www.google.com/maps?q=${mapQuery}&z=16&output=embed`;

export const WHATSAPP_NUMBER = "263789301172";

export const SERVICES = [
  "Air Freight",
  "Ocean Freight",
  "Road Freight",
  "Customs Clearance",
  "Project Cargo",
  "Cold Chain",
  "Trade Finance",
  "Corridor Management",
];
