/** Client artwork supplied by the consultancy. No testimonials or project results are implied. */
export type ClientArtwork = {
  name: string;
  src: string;
  width: number;
  height: number;
};

export const clients = [
  {
    name: "bylas Food Products",
    src: "/clients/client-01.webp",
    width: 960,
    height: 524,
  },
  {
    name: "Kathir Puttu Podi",
    src: "/clients/client-02.webp",
    width: 960,
    height: 960,
  },
  {
    name: "Client company emblem",
    src: "/clients/client-03.webp",
    width: 960,
    height: 960,
  },
  {
    name: "Ruchiya Spices",
    src: "/clients/client-04.webp",
    width: 960,
    height: 960,
  },
  {
    name: "Tropical India Food Products",
    src: "/clients/client-05.webp",
    width: 960,
    height: 960,
  },
  {
    name: "TOKCO",
    src: "/clients/client-06.webp",
    width: 960,
    height: 941,
  },
  {
    name: "Fizora Cold Beverages",
    src: "/clients/client-07.webp",
    width: 960,
    height: 960,
  },
  {
    name: "Shake Up Drinks",
    src: "/clients/client-08.webp",
    width: 960,
    height: 960,
  },
] as const satisfies readonly ClientArtwork[];
