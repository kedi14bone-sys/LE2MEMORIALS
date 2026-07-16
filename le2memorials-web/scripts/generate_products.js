const fs = require("fs");
const path = require("path");

const BUDGET_DIR = path.join(__dirname, "..", "public", "images", "BUDGET");
const PREMIUM_DIR = path.join(__dirname, "..", "public", "images", "PREMIUM");
const OUTPUT_FILE = path.join(__dirname, "..", "src", "data", "products.ts");

function getFilesRecursively(dir) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  fs.readdirSync(dir).forEach((file) => {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      results = results.concat(getFilesRecursively(filePath));
    } else if (/\.(png|jpe?g|webp)$/i.test(file)) {
      results.push(filePath);
    }
  });
  return results;
}

function parsePriceFromDir(dirName) {
  const match = dirName.match(/^(\d+)[kK]$/);
  return match ? parseInt(match[1], 10) * 1000 : 0;
}

// Budget monument name bank – 4 unique names per price tier
const budgetNameBank = {
  "6k":  ["Horizon Flat Single","Prairie Rest Headstone","Valley Tribute Flat","Serene Slate Flat"],
  "7k":  ["Dignity Tribute","Rustenburg Classic","Heritage Single","Stone Peace"],
  "8k":  ["Sovereign Upright","Resting Grace","Unity Standard","Cornerstone Single"],
  "9k":  ["Eternal Tribute","Sacred Rest","Quiet Valley Upright","Faithful Single"],
  "10k": ["Guardian Single","Hallowed Ground","Steadfast Tribute","Pilgrim Stone"],
  "11k": ["Blessed Stone","Tranquil Arch","Memorial Pride","Covenant Single"],
  "12k": ["Legacy Upright","Timeless Rest","Honour Stone","Abiding Memorial"],
  "13k": ["Enduring Tribute","Charter Stone","Noble Rest","Refuge Single"],
  "14k": ["Gentle Horizon","Solace Upright","Sundown Tribute","Beulah Stone"],
  "15k": ["Serene Heights","Majestic Budget Upright","Gallant Single","Prestige Starter"],
  "16k": ["Premier Budget","Alpine Rest","Crest Single","Prominence Tribute"],
  "17k": ["Pinnacle Budget","Summit Single","Ridgeline Tribute","Beacon Upright"],
  "18k": ["Grand Budget","Apex Single","Eminent Tribute","Pinnacle Rest"],
};

// Premium monument name bank – by price tier
const premiumNameBank = {
  "19k": ["Granite Sovereign Single","Ivory Gates Premier","Crystal Arch Entry","Marble Crown Premier"],
  "20k": ["Imperial Upright","Capricorn Gold Single","Opulent Rest","Grandeur Tribute"],
  "21k": ["Prestige Arch","Royal Heights","Nobility Pillar","Celestial Single"],
  "22K": ["Aristocrat Double Pillar","Majestic Arch","Luminous Heights","Gold Crown Tribute"],
  "23K": ["Serenity Arch Premium","Eternity Pillar","Divine Rest Double","Azure Granite Premium"],
  "25k": ["Luminary Double Upright","Meridian Premium","Azure Arch Deluxe","Elysian Heights"],
  "26K": ["Radiant Tribute Deluxe","Splendour Double","Aureate Rest","Prism Premium"],
  "30k": ["Zimbabwe Black Royal","Obsidian Premium Double","Regal Granite Arch","Sovereign Black Pillar"],
  "32K": ["Paradiso Grand Double","Gem Granite Premium","Jewel Double Upright","Opulent Arch Grande"],
  "35k": ["Executive Black Arch","Heritage Grand Upright","Illustrious Double","Chancellor Arch"],
  "38k": ["Distinction Grand Arch","Eminence Black Double","Grand Luminaire","Hallmark Premium"],
  "43k": ["Embassy Double Grand","Royal African Red","Pavilion Premium Arch","Platinum Memorial"],
  "46k": ["Estate Grand Arch","Regal Zimbabwe Supreme","Prestige Double Elite","Diamond Arch"],
  "50k": ["Crown Premium Grand","Royal Gold Dome","Imperial African Red","Supreme Double Arch"],
  "51k": ["Pinnacle Premium Grand","Apex Royal Arch","Supreme Heritage Double","Elite Dual Pillar"],
  "63k": ["Signature Grand Arch","Masterpiece Royal","Sovereign Elite Arch","Luminary Grand"],
  "68k": ["Legacy Grand Elite","Dynasty Premium Arch","Ultimate Zimbabwe Royal","Grand Estate Memorial"],
  "73k": ["Heritage Elite Grand","Magnum Royal Arch","Timeless Grand Supreme","Prestige Supreme Double"],
  "75k": ["Luxury Elite Grand","Imperial Supreme Arch","Grandeur Royal Double","Pinnacle Supreme"],
  "83k": ["Opulence Grand Elite","Imperial Grand Royal","Majesty Supreme Double","Crown Grand Elite"],
  "92k": ["Ultimate Grand Royal","Apex Supreme Elite","Masterpiece Grand Arch","Supreme Royal Elite"],
};

// Granite colours per tier
const budgetColours = [
  ["Rustenburg Grey", "Belfast Black"],
  ["Rustenburg Grey"],
  ["Rustenburg Grey", "Dark Grey"],
  ["Belfast Black", "Rustenburg Grey"],
  ["Rustenburg Grey", "Rose Pink"],
];

const premiumColours = [
  ["Zimbabwe Black", "Capricorn Gold"],
  ["Zimbabwe Black", "African Red"],
  ["Capricorn Gold", "Zimbabwe Black"],
  ["African Red", "Zimbabwe Black"],
  ["Zimbabwe Black", "Paradiso"],
  ["Paradiso", "Capricorn Gold"],
  ["African Red", "Capricorn Gold"],
  ["Zimbabwe Black"],
];

const shapes = ["Rectangular","Heart","Cross","Dome & Columns","Scroll","Book","Winged","Custom Arch","Obelisk","Flat Ledger"];
const budgetStyles = [["traditional"],["religious","traditional"],["modern"],["traditional","religious"],["child"]];
const premiumStyles = [["modern","traditional"],["modern"],["religious","modern"],["traditional"],["modern","religious"]];

const ALL_PROVINCES = ["Gauteng","Limpopo","Mpumalanga","North West","Free State","KwaZulu-Natal"];
const ALL_PROVINCES_PLUS = [...ALL_PROVINCES, "Western Cape", "Eastern Cape"];

function makeSlug(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function generateProducts() {
  const publicDir = path.join(__dirname, "..", "public");
  const budgetFiles = getFilesRecursively(BUDGET_DIR);
  const premiumFiles = getFilesRecursively(PREMIUM_DIR);

  // Group by price folder first so images from same folder share a price
  function groupByFolder(files) {
    const groups = {};
    files.forEach((filePath) => {
      const folderName = path.basename(path.dirname(filePath));
      if (!groups[folderName]) groups[folderName] = [];
      groups[folderName].push(filePath);
    });
    return groups;
  }

  const budgetGroups = groupByFolder(budgetFiles);
  const premiumGroups = groupByFolder(premiumFiles);

  const productList = [];
  let budgetCounter = 1;
  let premiumCounter = 1;

  // === BUDGET ===
  Object.entries(budgetGroups)
    .sort(([a], [b]) => parsePriceFromDir(a) - parsePriceFromDir(b))
    .forEach(([folderName, files]) => {
      const price = parsePriceFromDir(folderName);
      if (price === 0) return;

      const nameBank = budgetNameBank[folderName.toLowerCase()] || [`Budget Monument ${folderName.toUpperCase()}`];

      files.forEach((filePath, imgIdx) => {
        const relativePath = path.relative(publicDir, filePath).replace(/\\/g, "/");
        const productName = nameBank[imgIdx % nameBank.length] + (imgIdx >= nameBank.length ? ` ${Math.floor(imgIdx / nameBank.length) + 1}` : "");
        const slug = makeSlug(`budget-${productName}`);
        const code = `LE2-B${String(budgetCounter).padStart(3,"0")}`;
        const colourSet = budgetColours[budgetCounter % budgetColours.length];
        const styleSet = budgetStyles[budgetCounter % budgetStyles.length];

        const typeSet = ["upright", "single"];
        if (styleSet.includes("child")) { typeSet.splice(typeSet.indexOf("single"), 1, "child"); }
        if (price < 8000) { typeSet.splice(typeSet.indexOf("upright"), 1, "flat"); }
        const shape = shapes[budgetCounter % shapes.length];

        productList.push({
          id: `b-${budgetCounter}`,
          slug,
          code,
          name: productName,
          range: "budget",
          description: `A beautifully crafted headstone from LE2 Memorials' Budget range, priced at R${price.toLocaleString("en-ZA")}. Made from premium ${colourSet[0]} granite, polished to a mirror shine with clean edges and a dignified presence.`,
          price,
          images: ["/" + relativePath],
          graniteColours: colourSet,
          finish: ["polished"],
          shape,
          style: styleSet,
          type: typeSet,
          dimensions: {
            height: `${700 + (budgetCounter % 4) * 100}mm`,
            width: `${500 + (budgetCounter % 3) * 50}mm`,
            thickness: "80mm",
          },
          material: `A-Grade ${colourSet[0]} Granite`,
          engravingOptions: ["Gold lettering", "Silver lettering", "White lettering"],
          accessories: ["Standard granite flower vase holder"],
          warrantyYears: 10,
          installationIncluded: true,
          laybyAvailable: true,
          estimatedInstallationDays: 14,
          deliveryAreas: ALL_PROVINCES,
          featured: budgetCounter <= 6,
          inStock: true,
        });

        budgetCounter++;
      });
    });

  // === PREMIUM ===
  Object.entries(premiumGroups)
    .sort(([a], [b]) => parsePriceFromDir(a) - parsePriceFromDir(b))
    .forEach(([folderName, files]) => {
      const price = parsePriceFromDir(folderName);
      if (price === 0) return; // skip root-level stray files

      const nameBank = premiumNameBank[folderName] || premiumNameBank[folderName.toLowerCase()] || [`Premium Monument ${folderName.toUpperCase()}`];

      files.forEach((filePath, imgIdx) => {
        const relativePath = path.relative(publicDir, filePath).replace(/\\/g, "/");
        const productName = nameBank[imgIdx % nameBank.length] + (imgIdx >= nameBank.length ? ` ${Math.floor(imgIdx / nameBank.length) + 1}` : "");
        const slug = makeSlug(`premium-${productName}`);
        const code = `LE2-P${String(premiumCounter).padStart(3,"0")}`;
        const colourSet = premiumColours[premiumCounter % premiumColours.length];
        const styleSet = premiumStyles[premiumCounter % premiumStyles.length];

        const isDouble = price >= 30000;
        const typeSet = isDouble ? ["double","upright"] : ["single","upright"];
        const shape = shapes[(premiumCounter + 3) % shapes.length];

        const accessories = [
          "Built-in granite flower vase",
          "Granite chip ledger infill",
        ];
        if (price >= 30000) accessories.push("Forged iron perimeter railing");
        if (price >= 50000) accessories.push("Marble candleholder pair");

        productList.push({
          id: `p-${premiumCounter}`,
          slug,
          code,
          name: productName,
          range: "premium",
          description: `A striking luxury monument from LE2 Memorials' Premium range, priced at R${price.toLocaleString("en-ZA")}. Hand-crafted in ${colourSet.join(" and ")} granite with expert gold-leaf engraving and a lasting structural guarantee.`,
          price,
          images: ["/" + relativePath],
          graniteColours: colourSet,
          finish: ["polished", "honed"],
          shape,
          style: styleSet,
          type: typeSet,
          dimensions: {
            height: `${1100 + (premiumCounter % 5) * 100}mm`,
            width: `${800 + (premiumCounter % 4) * 50}mm`,
            thickness: "100mm",
          },
          material: `Premium ${colourSet[0]} Granite`,
          engravingOptions: ["24k Gold leaf gilding", "Silver lead lettering", "Laser photo etching", "Ceramic portrait inset"],
          accessories,
          warrantyYears: 30,
          installationIncluded: true,
          laybyAvailable: true,
          estimatedInstallationDays: 21,
          deliveryAreas: ALL_PROVINCES_PLUS,
          featured: premiumCounter <= 6,
          inStock: true,
        });

        premiumCounter++;
      });
    });

  const tsContent = `// AUTO-GENERATED by scripts/generate_products.js — DO NOT EDIT MANUALLY
// Run: node scripts/generate_products.js to regenerate

export interface Product {
  id: string;
  slug: string;
  code: string;
  name: string;
  range: "budget" | "premium";
  description: string;
  price: number;
  priceMax?: number;
  images: string[];
  graniteColours: string[];
  finish: ("polished" | "honed" | "rough")[];
  shape: string;
  style: ("religious" | "modern" | "traditional" | "child")[];
  type: ("single" | "double" | "child" | "flat" | "upright")[];
  dimensions: {
    height: string;
    width: string;
    thickness: string;
  };
  material: string;
  engravingOptions: string[];
  accessories: string[];
  warrantyYears: number;
  installationIncluded: boolean;
  laybyAvailable: boolean;
  estimatedInstallationDays: number;
  deliveryAreas: string[];
  featured: boolean;
  inStock: boolean;
}

export const products: Product[] = ${JSON.stringify(productList, null, 2)};
`;

  fs.writeFileSync(OUTPUT_FILE, tsContent, "utf8");
  console.log(`✅ Generated ${productList.length} products (${budgetCounter - 1} budget + ${premiumCounter - 1} premium)`);
}

generateProducts();
