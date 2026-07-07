/* =================================================================
 * 🏪 IKON KATEGORI CUSTOM - NUANSA WARUNG TRADISIONAL
 * =================================================================
 * Koleksi ikon SVG original dengan desain khas warung Indonesia.
 *
 * Struktur: Sama dengan format Lucide UMD — array of ["tag", {attrs}, [children?]]
 * Component LucideIcon di app akan membungkus dengan <svg> sendiri.
 *
 * Style: Warm, tradisional, dengan warna khas warung (merah, kuning, coklat)
 * ================================================================= */

(function() {
  // Define custom icon data FIRST (independent of lucide loading)
  const CUSTOM_ICONS = {};

  CUSTOM_ICONS.Semua = [
    ["path", { d: "M8 10 L10 18 C10 19 11 20 12 20 L20 20 C21 20 22 19 22 18 L24 10 Z", fill: "#E8B57F", stroke: "#6B4423", strokeWidth: "1.5" }],
    ["path", { d: "M12 10 C12 6 14 4 16 4 C18 4 20 6 20 10", stroke: "#6B4423", strokeWidth: "1.5", fill: "none", strokeLinecap: "round" }],
    ["path", { d: "M14 10 L13 20 M16 10 L16 20 M18 10 L19 20", stroke: "#6B4423", strokeWidth: "1", strokeOpacity: "0.5" }],
    ["circle", { cx: "16", cy: "15", r: "2.5", fill: "#FFD700", stroke: "#B8860B", strokeWidth: "1" }],
    ["rect", {"x": "13", "y": "13", "width": "2", "height": "2", "fill": "#FFD700", "stroke": "#B8860B", "strokeWidth": "0.3"}]
  ];

  CUSTOM_ICONS.Sembako = [
    ["path", { d: "M5 9 L7 20 C7 21 8 22 9 22 L19 22 C20 22 21 21 21 20 L23 9 Z", fill: "#FFD8A8", stroke: "#8B5A2B", strokeWidth: "1.5" }],
    ["path", { d: "M7 9 L14 4 L21 9", stroke: "#8B5A2B", strokeWidth: "1.5", fill: "none", strokeLinecap: "round" }],
    ["rect", { x: "9", y: "12", width: "10", height: "6", rx: "1", fill: "#D32F2F", stroke: "#8B1A1A", strokeWidth: "1" }],
    ["rect", {"x": "13", "y": "13", "width": "2", "height": "2", "fill": "#FFD700", "stroke": "#B8860B", "strokeWidth": "0.3"}],
    ["path", { d: "M14 19 L14.5 20 L15.5 20.25 L14.8 21 L15 22 L14 21.4 L13 22 L13.2 21 L12.5 20.25 L13.5 20 Z", fill: "#FFD700" }]
  ];

  CUSTOM_ICONS.Minuman = [
    ["path", { d: "M7 4 L8 22 C8 23 9 24 10 24 L18 24 C19 24 20 23 20 22 L21 4 Z", fill: "#A8E6FF", stroke: "#0277BD", strokeWidth: "1.5" }],
    ["ellipse", { cx: "14", cy: "4", rx: "7", ry: "1.5", fill: "#0277BD", stroke: "#01579B", strokeWidth: "1" }],
    ["line", { x1: "17", y1: "2", x2: "18", y2: "20", stroke: "#FF6B6B", strokeWidth: "1.5", strokeLinecap: "round" }],
    ["circle", { cx: "11", cy: "14", r: "1", fill: "#FFFFFF", opacity: "0.7" }],
    ["circle", { cx: "14", cy: "17", r: "1.2", fill: "#FFFFFF", opacity: "0.7" }],
    ["circle", { cx: "12", cy: "20", r: "0.8", fill: "#FFFFFF", opacity: "0.7" }],
    ["path", { d: "M13 8 C14 7 16 7 16 9 C16 10 14 11 13 10 Z", fill: "#4CAF50", stroke: "#2E7D32", strokeWidth: "0.5" }]
  ];

  CUSTOM_ICONS.Snack = [
    ["circle", { cx: "14", cy: "14", r: "11", fill: "#FFCC80", stroke: "#E65100", strokeWidth: "1.5" }],
    ["circle", { cx: "10", cy: "11", r: "1.2", fill: "#FFF3E0", stroke: "#E65100", strokeWidth: "0.5" }],
    ["circle", { cx: "17", cy: "10", r: "1", fill: "#FFF3E0", stroke: "#E65100", strokeWidth: "0.5" }],
    ["circle", { cx: "14", cy: "15", r: "1.2", fill: "#FFF3E0", stroke: "#E65100", strokeWidth: "0.5" }],
    ["circle", { cx: "11", cy: "18", r: "1", fill: "#FFF3E0", stroke: "#E65100", strokeWidth: "0.5" }],
    ["circle", { cx: "18", cy: "17", r: "1.2", fill: "#FFF3E0", stroke: "#E65100", strokeWidth: "0.5" }],
    ["path", { d: "M22 4 L22.5 5 L23.5 5.25 L22.8 5.9 L23 7 L22 6.4 L21 7 L21.2 5.9 L20.5 5.25 L21.5 5 Z", fill: "#FFD700" }],
    ["path", { d: "M5 5 L5.5 6 L6.5 6.25 L5.8 6.9 L6 8 L5 7.4 L4 8 L4.2 6.9 L3.5 6.25 L4.5 6 Z", fill: "#FFD700" }]
  ];

  CUSTOM_ICONS.BumbuDapur = [
    ["path", { d: "M3 16 C3 21 8 24 14 24 C20 24 25 21 25 16 L23 16 C23 19 19 21 14 21 C9 21 5 19 5 16 Z", fill: "#8B6F47", stroke: "#5D4037", strokeWidth: "1.5" }],
    ["ellipse", { cx: "14", cy: "16", rx: "10", ry: "1.5", fill: "#6B4423", stroke: "#5D4037", strokeWidth: "0.8" }],
    ["rect", { x: "17", y: "3", width: "2.5", height: "13", rx: "1", fill: "#A1887F", stroke: "#5D4037", strokeWidth: "1" }],
    ["ellipse", { cx: "18.25", cy: "15", rx: "2.5", ry: "1.2", fill: "#8D6E63", stroke: "#5D4037", strokeWidth: "0.8" }],
    ["path", { d: "M9 15 C8 15 7 14 7 13 C7 12 8 12 8 13 C8 12 9 12 9 13 C9 14 10 15 9 15 Z", fill: "#D32F2F", stroke: "#8B1A1A", strokeWidth: "0.5" }],
    ["circle", { cx: "12", cy: "14.5", r: "0.8", fill: "#FFFFFF", stroke: "#BDBDBD", strokeWidth: "0.3" }],
    ["circle", { cx: "14", cy: "14", r: "0.8", fill: "#FFEB3B", stroke: "#F57F17", strokeWidth: "0.3" }]
  ];

  CUSTOM_ICONS.RumahTangga = [
    ["path", { d: "M5 9 L7 22 C7 23 8 24 9 24 L19 24 C20 24 21 23 21 22 L23 9 Z", fill: "#42A5F5", stroke: "#1565C0", strokeWidth: "1.5" }],
    ["ellipse", { cx: "14", cy: "9", rx: "9", ry: "1.5", fill: "#1E88E5", stroke: "#0D47A1", strokeWidth: "1" }],
    ["path", { d: "M9 9 C9 5 11 3 14 3 C17 3 19 5 19 9", stroke: "#0D47A1", strokeWidth: "1.5", fill: "none", strokeLinecap: "round" }],
    ["path", { d: "M7 17 Q10 15 13 17 T19 17 T22 17 L21 22 C18 23 16 23 14 22.5 T9 23 L7 22 Z", fill: "#81D4FA", stroke: "#0277BD", strokeWidth: "0.8" }],
    ["rect", { x: "8", y: "14", width: "5", height: "3", rx: "0.8", fill: "#F8BBD0", stroke: "#AD1457", strokeWidth: "0.6" }],
    ["ellipse", { cx: "10.5", cy: "14", rx: "2.5", ry: "0.7", fill: "#FCE4EC" }]
  ];

  CUSTOM_ICONS.Kosmetik = [
    ["circle", { cx: "14", cy: "14", r: "11", fill: "#F8BBD0", stroke: "#AD1457", strokeWidth: "1.5" }],
    ["circle", { cx: "14", cy: "14", r: "9", fill: "#FCE4EC", stroke: "#F48FB1", strokeWidth: "0.8" }],
    ["circle", { cx: "14", cy: "14", r: "5", fill: "#FFCC80", stroke: "#E65100", strokeWidth: "0.8" }],
    ["circle", { cx: "12", cy: "12", r: "1", fill: "#FFF3E0", opacity: "0.8" }],
    ["path", { d: "M14 3 C12.5 2 11 3 11 4.5 C11 5.5 13 6 14 5.5 C15 6 17 5.5 17 4.5 C17 3 15.5 2 14 3 Z", fill: "#FFD700", stroke: "#B8860B", strokeWidth: "0.6" }],
    ["circle", { cx: "14", cy: "4.5", r: "0.6", fill: "#8B0000" }]
  ];

  CUSTOM_ICONS.MakananInstan = [
    ["path", { d: "M3 9 L4 22 C4 24 6 25 8 25 L20 25 C22 25 24 24 24 22 L25 9 Z", fill: "#FFCDD2", stroke: "#B71C1C", strokeWidth: "1.5" }],
    ["ellipse", { cx: "14", cy: "9", rx: "11", ry: "2", fill: "#D32F2F", stroke: "#8B1A1A", strokeWidth: "1" }],
    ["ellipse", { cx: "14", cy: "8", rx: "11", ry: "1.5", fill: "none", stroke: "#FFCDD2", strokeWidth: "0.8" }],
    ["path", { d: "M6 12 Q9 13 12 12 T18 12 T23 12", stroke: "#FFEB3B", strokeWidth: "0.9", fill: "none", strokeLinecap: "round" }],
    ["path", { d: "M5 14 Q9 15 13 14 T21 14 T25 14", stroke: "#FBC02D", strokeWidth: "0.9", fill: "none", strokeLinecap: "round" }],
    ["path", { d: "M6 16 Q10 17 14 16 T22 16 T25 16", stroke: "#F9A825", strokeWidth: "0.9", fill: "none", strokeLinecap: "round" }],
    ["path", { d: "M10 6 C10 4 12 4 12 2", stroke: "#90A4AE", strokeWidth: "1", fill: "none", strokeLinecap: "round" }],
    ["path", { d: "M14 5 C14 3 16 3 16 1", stroke: "#90A4AE", strokeWidth: "1", fill: "none", strokeLinecap: "round" }],
    ["path", { d: "M18 6 C18 4 20 4 20 2", stroke: "#90A4AE", strokeWidth: "1", fill: "none", strokeLinecap: "round" }]
  ];

  CUSTOM_ICONS.Rokok = [
    ["rect", { x: "3", y: "9", width: "22", height: "14", rx: "1.5", fill: "#FFFFFF", stroke: "#424242", strokeWidth: "1.5" }],
    ["rect", { x: "3", y: "9", width: "22", height: "5", rx: "1.5", fill: "#D32F2F", stroke: "#8B1A1A", strokeWidth: "1" }],
    ["circle", { cx: "7", cy: "18", r: "2.5", fill: "#D32F2F", stroke: "#8B1A1A", strokeWidth: "0.8" }],
    ["rect", {"x": "13", "y": "13", "width": "2", "height": "2", "fill": "#FFD700", "stroke": "#B8860B", "strokeWidth": "0.3"}],
    ["path", { d: "M12 17 L20 23 M20 17 L12 23", stroke: "#D32F2F", strokeWidth: "1.5", strokeLinecap: "round" }],
    ["rect", { x: "21", y: "16", width: "2", height: "5", fill: "#D32F2F" }]
  ];

  CUSTOM_ICONS.Digital = [
    ["rect", { x: "7", y: "2", width: "14", height: "24", rx: "2.5", fill: "#263238", stroke: "#000000", strokeWidth: "1.5" }],
    ["rect", { x: "9", y: "5", width: "10", height: "16", rx: "0.5", fill: "#4FC3F7", stroke: "#0277BD", strokeWidth: "0.8" }],
    ["rect", { x: "10", y: "6.5", width: "1.5", height: "1.5", fill: "#FFFFFF" }],
    ["rect", { x: "16.5", y: "6.5", width: "1.5", height: "1.5", fill: "#FFFFFF" }],
    ["rect", { x: "10", y: "17", width: "8", height: "1", fill: "#FFFFFF" }],
    ["rect", { x: "10", y: "19", width: "6", height: "1", fill: "#FFFFFF" }],
    ["rect", {"x": "13", "y": "13", "width": "2", "height": "2", "fill": "#FFD700", "stroke": "#B8860B", "strokeWidth": "0.3"}],
    ["circle", { cx: "14", cy: "23", r: "1.2", fill: "#90A4AE", stroke: "#455A64", strokeWidth: "0.5" }]
  ];

  CUSTOM_ICONS.Lainnya = [
    ["path", { d: "M14 3 L25 8 L25 21 L14 25 L3 21 L3 8 Z", fill: "#D7A86E", stroke: "#6B4423", strokeWidth: "1.5" }],
    ["path", { d: "M3 8 L14 12 L25 8 M14 12 L14 25", stroke: "#6B4423", strokeWidth: "1.2" }],
    ["path", { d: "M14 3 L14 12 L3 8 M14 12 L25 8", fill: "#A47148", stroke: "#6B4423", strokeWidth: "1.2" }],
    ["rect", { x: "10", y: "15", width: "8", height: "4", rx: "0.5", fill: "#FFFFFF", stroke: "#6B4423", strokeWidth: "0.8" }],
    ["circle", { cx: "11", cy: "17", r: "0.6", fill: "#D32F2F" }],
    ["circle", { cx: "14", cy: "17", r: "0.6", fill: "#D32F2F" }],
    ["circle", { cx: "17", cy: "17", r: "0.6", fill: "#D32F2F" }]
  ];

  let injected = false;

  function injectIcons() {
    if (injected) return;
    if (!window.lucide || !window.lucide.icons) {
      setTimeout(injectIcons, 30);
      return;
    }

    // Lucide icons object is FROZEN — cannot add new properties via
    // assignment or defineProperty. Strategy: replace the entire
    // window.lucide.icons with a new object that merges defaults + custom.
    try {
      const newIcons = Object.assign({}, window.lucide.icons, CUSTOM_ICONS);
      window.lucide.icons = newIcons;
      injected = true;
      console.log('🏪 Ikon kategori custom (nuansa warung) berhasil di-load! Total: ' + Object.keys(CUSTOM_ICONS).length + ' ikon');
    } catch (e) {
      console.error('Failed to inject custom icons:', e);
    }

    /* =================================================================
     * 🛒 ICON: SEMUA - Keranjang penuh belanjaan
     * ================================================================= */
    window.lucide.icons.Semua = [
      ["path", { d: "M8 10 L10 18 C10 19 11 20 12 20 L20 20 C21 20 22 19 22 18 L24 10 Z", fill: "#E8B57F", stroke: "#6B4423", strokeWidth: "1.5" }],
      ["path", { d: "M12 10 C12 6 14 4 16 4 C18 4 20 6 20 10", stroke: "#6B4423", strokeWidth: "1.5", fill: "none", strokeLinecap: "round" }],
      ["path", { d: "M14 10 L13 20 M16 10 L16 20 M18 10 L19 20", stroke: "#6B4423", strokeWidth: "1", strokeOpacity: "0.5" }],
      ["circle", { cx: "16", cy: "15", r: "2.5", fill: "#FFD700", stroke: "#B8860B", strokeWidth: "1" }],
      ["rect", {"x": "13", "y": "13", "width": "2", "height": "2", "fill": "#FFD700", "stroke": "#B8860B", "strokeWidth": "0.3"}]
    ];

    /* =================================================================
     * 🛒 ICON: SEMBAKO - Karung belanja
     * ================================================================= */
    window.lucide.icons.Sembako = [
      ["path", { d: "M5 9 L7 20 C7 21 8 22 9 22 L19 22 C20 22 21 21 21 20 L23 9 Z", fill: "#FFD8A8", stroke: "#8B5A2B", strokeWidth: "1.5" }],
      ["path", { d: "M7 9 L14 4 L21 9", stroke: "#8B5A2B", strokeWidth: "1.5", fill: "none", strokeLinecap: "round" }],
      ["rect", { x: "9", y: "12", width: "10", height: "6", rx: "1", fill: "#D32F2F", stroke: "#8B1A1A", strokeWidth: "1" }],
      ["rect", {"x": "13", "y": "13", "width": "2", "height": "2", "fill": "#FFD700", "stroke": "#B8860B", "strokeWidth": "0.3"}],
      ["path", { d: "M14 19 L14.5 20 L15.5 20.25 L14.8 21 L15 22 L14 21.4 L13 22 L13.2 21 L12.5 20.25 L13.5 20 Z", fill: "#FFD700" }]
    ];

    /* =================================================================
     * 🥤 ICON: MINUMAN - Gelas dengan sedotan
     * ================================================================= */
    window.lucide.icons.Minuman = [
      ["path", { d: "M7 4 L8 22 C8 23 9 24 10 24 L18 24 C19 24 20 23 20 22 L21 4 Z", fill: "#A8E6FF", stroke: "#0277BD", strokeWidth: "1.5" }],
      ["ellipse", { cx: "14", cy: "4", rx: "7", ry: "1.5", fill: "#0277BD", stroke: "#01579B", strokeWidth: "1" }],
      ["line", { x1: "17", y1: "2", x2: "18", y2: "20", stroke: "#FF6B6B", strokeWidth: "1.5", strokeLinecap: "round" }],
      ["circle", { cx: "11", cy: "14", r: "1", fill: "#FFFFFF", opacity: "0.7" }],
      ["circle", { cx: "14", cy: "17", r: "1.2", fill: "#FFFFFF", opacity: "0.7" }],
      ["circle", { cx: "12", cy: "20", r: "0.8", fill: "#FFFFFF", opacity: "0.7" }],
      ["path", { d: "M13 8 C14 7 16 7 16 9 C16 10 14 11 13 10 Z", fill: "#4CAF50", stroke: "#2E7D32", strokeWidth: "0.5" }]
    ];

    /* =================================================================
     * 🍪 ICON: SNACK - Kerupuk/snack
     * ================================================================= */
    window.lucide.icons.Snack = [
      ["circle", { cx: "14", cy: "14", r: "11", fill: "#FFCC80", stroke: "#E65100", strokeWidth: "1.5" }],
      ["circle", { cx: "10", cy: "11", r: "1.2", fill: "#FFF3E0", stroke: "#E65100", strokeWidth: "0.5" }],
      ["circle", { cx: "17", cy: "10", r: "1", fill: "#FFF3E0", stroke: "#E65100", strokeWidth: "0.5" }],
      ["circle", { cx: "14", cy: "15", r: "1.2", fill: "#FFF3E0", stroke: "#E65100", strokeWidth: "0.5" }],
      ["circle", { cx: "11", cy: "18", r: "1", fill: "#FFF3E0", stroke: "#E65100", strokeWidth: "0.5" }],
      ["circle", { cx: "18", cy: "17", r: "1.2", fill: "#FFF3E0", stroke: "#E65100", strokeWidth: "0.5" }],
      ["path", { d: "M22 4 L22.5 5 L23.5 5.25 L22.8 5.9 L23 7 L22 6.4 L21 7 L21.2 5.9 L20.5 5.25 L21.5 5 Z", fill: "#FFD700" }],
      ["path", { d: "M5 5 L5.5 6 L6.5 6.25 L5.8 6.9 L6 8 L5 7.4 L4 8 L4.2 6.9 L3.5 6.25 L4.5 6 Z", fill: "#FFD700" }]
    ];

    /* =================================================================
     * 👨‍🍳 ICON: BUMBU DAPUR - Cobek & ulekan
     * ================================================================= */
    window.lucide.icons.BumbuDapur = [
      ["path", { d: "M3 16 C3 21 8 24 14 24 C20 24 25 21 25 16 L23 16 C23 19 19 21 14 21 C9 21 5 19 5 16 Z", fill: "#8B6F47", stroke: "#5D4037", strokeWidth: "1.5" }],
      ["ellipse", { cx: "14", cy: "16", rx: "10", ry: "1.5", fill: "#6B4423", stroke: "#5D4037", strokeWidth: "0.8" }],
      ["rect", { x: "17", y: "3", width: "2.5", height: "13", rx: "1", fill: "#A1887F", stroke: "#5D4037", strokeWidth: "1" }],
      ["ellipse", { cx: "18.25", cy: "15", rx: "2.5", ry: "1.2", fill: "#8D6E63", stroke: "#5D4037", strokeWidth: "0.8" }],
      ["path", { d: "M9 15 C8 15 7 14 7 13 C7 12 8 12 8 13 C8 12 9 12 9 13 C9 14 10 15 9 15 Z", fill: "#D32F2F", stroke: "#8B1A1A", strokeWidth: "0.5" }],
      ["circle", { cx: "12", cy: "14.5", r: "0.8", fill: "#FFFFFF", stroke: "#BDBDBD", strokeWidth: "0.3" }],
      ["circle", { cx: "14", cy: "14", r: "0.8", fill: "#FFEB3B", stroke: "#F57F17", strokeWidth: "0.3" }]
    ];

    /* =================================================================
     * 🏠 ICON: RUMAH TANGGA - Ember & sabun
     * ================================================================= */
    window.lucide.icons.RumahTangga = [
      ["path", { d: "M5 9 L7 22 C7 23 8 24 9 24 L19 24 C20 24 21 23 21 22 L23 9 Z", fill: "#42A5F5", stroke: "#1565C0", strokeWidth: "1.5" }],
      ["ellipse", { cx: "14", cy: "9", rx: "9", ry: "1.5", fill: "#1E88E5", stroke: "#0D47A1", strokeWidth: "1" }],
      ["path", { d: "M9 9 C9 5 11 3 14 3 C17 3 19 5 19 9", stroke: "#0D47A1", strokeWidth: "1.5", fill: "none", strokeLinecap: "round" }],
      ["path", { d: "M7 17 Q10 15 13 17 T19 17 T22 17 L21 22 C18 23 16 23 14 22.5 T9 23 L7 22 Z", fill: "#81D4FA", stroke: "#0277BD", strokeWidth: "0.8" }],
      ["rect", { x: "8", y: "14", width: "5", height: "3", rx: "0.8", fill: "#F8BBD0", stroke: "#AD1457", strokeWidth: "0.6" }],
      ["ellipse", { cx: "10.5", cy: "14", rx: "2.5", ry: "0.7", fill: "#FCE4EC" }]
    ];

    /* =================================================================
     * 💄 ICON: KOSMETIK - Bedak kompak
     * ================================================================= */
    window.lucide.icons.Kosmetik = [
      ["circle", { cx: "14", cy: "14", r: "11", fill: "#F8BBD0", stroke: "#AD1457", strokeWidth: "1.5" }],
      ["circle", { cx: "14", cy: "14", r: "9", fill: "#FCE4EC", stroke: "#F48FB1", strokeWidth: "0.8" }],
      ["circle", { cx: "14", cy: "14", r: "5", fill: "#FFCC80", stroke: "#E65100", strokeWidth: "0.8" }],
      ["circle", { cx: "12", cy: "12", r: "1", fill: "#FFF3E0", opacity: "0.8" }],
      ["path", { d: "M14 3 C12.5 2 11 3 11 4.5 C11 5.5 13 6 14 5.5 C15 6 17 5.5 17 4.5 C17 3 15.5 2 14 3 Z", fill: "#FFD700", stroke: "#B8860B", strokeWidth: "0.6" }],
      ["circle", { cx: "14", cy: "4.5", r: "0.6", fill: "#8B0000" }]
    ];

    /* =================================================================
     * 🍜 ICON: MAKANAN INSTAN - Mangkok mie
     * ================================================================= */
    window.lucide.icons.MakananInstan = [
      ["path", { d: "M3 9 L4 22 C4 24 6 25 8 25 L20 25 C22 25 24 24 24 22 L25 9 Z", fill: "#FFCDD2", stroke: "#B71C1C", strokeWidth: "1.5" }],
      ["ellipse", { cx: "14", cy: "9", rx: "11", ry: "2", fill: "#D32F2F", stroke: "#8B1A1A", strokeWidth: "1" }],
      ["ellipse", { cx: "14", cy: "8", rx: "11", ry: "1.5", fill: "none", stroke: "#FFCDD2", strokeWidth: "0.8" }],
      ["path", { d: "M6 12 Q9 13 12 12 T18 12 T23 12", stroke: "#FFEB3B", strokeWidth: "0.9", fill: "none", strokeLinecap: "round" }],
      ["path", { d: "M5 14 Q9 15 13 14 T21 14 T25 14", stroke: "#FBC02D", strokeWidth: "0.9", fill: "none", strokeLinecap: "round" }],
      ["path", { d: "M6 16 Q10 17 14 16 T22 16 T25 16", stroke: "#F9A825", strokeWidth: "0.9", fill: "none", strokeLinecap: "round" }],
      ["path", { d: "M10 6 C10 4 12 4 12 2", stroke: "#90A4AE", strokeWidth: "1", fill: "none", strokeLinecap: "round" }],
      ["path", { d: "M14 5 C14 3 16 3 16 1", stroke: "#90A4AE", strokeWidth: "1", fill: "none", strokeLinecap: "round" }],
      ["path", { d: "M18 6 C18 4 20 4 20 2", stroke: "#90A4AE", strokeWidth: "1", fill: "none", strokeLinecap: "round" }]
    ];

    /* =================================================================
     * 🚬 ICON: ROKOK 18+ - Bungkus rokok
     * ================================================================= */
    window.lucide.icons.Rokok = [
      ["rect", { x: "3", y: "9", width: "22", height: "14", rx: "1.5", fill: "#FFFFFF", stroke: "#424242", strokeWidth: "1.5" }],
      ["rect", { x: "3", y: "9", width: "22", height: "5", rx: "1.5", fill: "#D32F2F", stroke: "#8B1A1A", strokeWidth: "1" }],
      ["circle", { cx: "7", cy: "18", r: "2.5", fill: "#D32F2F", stroke: "#8B1A1A", strokeWidth: "0.8" }],
      ["rect", {"x": "13", "y": "13", "width": "2", "height": "2", "fill": "#FFD700", "stroke": "#B8860B", "strokeWidth": "0.3"}],
      ["path", { d: "M12 17 L20 23 M20 17 L12 23", stroke: "#D32F2F", strokeWidth: "1.5", strokeLinecap: "round" }],
      ["rect", { x: "21", y: "16", width: "2", height: "5", fill: "#D32F2F" }]
    ];

    /* =================================================================
     * 📱 ICON: DIGITAL - Handphone
     * ================================================================= */
    window.lucide.icons.Digital = [
      ["rect", { x: "7", y: "2", width: "14", height: "24", rx: "2.5", fill: "#263238", stroke: "#000000", strokeWidth: "1.5" }],
      ["rect", { x: "9", y: "5", width: "10", height: "16", rx: "0.5", fill: "#4FC3F7", stroke: "#0277BD", strokeWidth: "0.8" }],
      ["rect", { x: "10", y: "6.5", width: "1.5", height: "1.5", fill: "#FFFFFF" }],
      ["rect", { x: "16.5", y: "6.5", width: "1.5", height: "1.5", fill: "#FFFFFF" }],
      ["rect", { x: "10", y: "17", width: "8", height: "1", fill: "#FFFFFF" }],
      ["rect", { x: "10", y: "19", width: "6", height: "1", fill: "#FFFFFF" }],
      ["rect", {"x": "13", "y": "13", "width": "2", "height": "2", "fill": "#FFD700", "stroke": "#B8860B", "strokeWidth": "0.3"}],
      ["circle", { cx: "14", cy: "23", r: "1.2", fill: "#90A4AE", stroke: "#455A64", strokeWidth: "0.5" }]
    ];

    /* =================================================================
     * 📦 ICON: LAINNYA - Kardus paket
     * ================================================================= */
    window.lucide.icons.Lainnya = [
      ["path", { d: "M14 3 L25 8 L25 21 L14 25 L3 21 L3 8 Z", fill: "#D7A86E", stroke: "#6B4423", strokeWidth: "1.5" }],
      ["path", { d: "M3 8 L14 12 L25 8 M14 12 L14 25", stroke: "#6B4423", strokeWidth: "1.2" }],
      ["path", { d: "M14 3 L14 12 L3 8 M14 12 L25 8", fill: "#A47148", stroke: "#6B4423", strokeWidth: "1.2" }],
      ["rect", { x: "10", y: "15", width: "8", height: "4", rx: "0.5", fill: "#FFFFFF", stroke: "#6B4423", strokeWidth: "0.8" }],
      ["circle", { cx: "11", cy: "17", r: "0.6", fill: "#D32F2F" }],
      ["circle", { cx: "14", cy: "17", r: "0.6", fill: "#D32F2F" }],
      ["circle", { cx: "17", cy: "17", r: "0.6", fill: "#D32F2F" }]
    ];

    console.log('🏪 Ikon kategori custom (nuansa warung) berhasil di-load! Total: 11 ikon');
  }

  // Mulai injeksi
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectIcons);
  } else {
    injectIcons();
  }
})();
