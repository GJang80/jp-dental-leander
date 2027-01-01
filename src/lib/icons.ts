// Phosphor icons (regular weight, @phosphor-icons/core 2.1.1) inlined once per page as an SVG sprite.
const files = import.meta.glob("../icons/*.svg", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export const sprite =
  '<svg xmlns="http://www.w3.org/2000/svg" style="display:none">' +
  Object.entries(files)
    .map(([path, svg]) => {
      const name = path.split("/").pop()!.replace(".svg", "");
      const inner = svg.trim().replace(/^<svg[^>]*>|<\/svg>\s*$/g, "");
      return `<symbol id="i-${name}" viewBox="0 0 256 256">${inner}</symbol>`;
    })
    .join("") +
  "</svg>";
