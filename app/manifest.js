export default function manifest() {
  return {
    name: "Silas Simon Portfolio",
    short_name: "Silas Simon Portfolio",
    description: "Personal portfolio for graphic design, Printing and Publishing, Procurement Officer, and Logistic Expert.",
    start_url: "/",
    display: "standalone",
    background_color: "#020617",
    theme_color: "#0f172a",
    orientation: "portrait",
    icons: [
      {
        src: "/Jimex-bg.gif",
        sizes: "any",
        type: "image/gif",
        purpose: "any maskable",
      },
    ],
  };
}
