export const trailerSizes = [
  {
    id: "16",
    label: "16 ft Compact",
    length: 16,
    price: 41000,
    description:
      "Formato \u00e1gil para validaci\u00f3n de conceptos gastron\u00f3micos y operaciones en centros urbanos con espacios reducidos.",
    capacity: "2-3 personas",
    idealFor: ["Pilotos pop-up", "Dark kitchens m\u00f3viles", "Catering boutique"],
    heroImage:
      "/images/Captura de pantalla 2025-09-29 204934.png",
  },
  {
    id: "20",
    label: "20 ft Signature",
    length: 20,
    price: 46800,
    description:
      "Balance perfecto entre producci\u00f3n y movilidad. Acepta l\u00edneas de cocci\u00f3n completas y zona de servicio ampliada.",
    capacity: "3-4 personas",
    idealFor: ["Franquicias en expansi\u00f3n", "Eventos corporativos", "Parques industriales"],
    heroImage:
      "/images/Captura de pantalla 2025-09-29 205014.png",
  },
  {
    id: "24",
    label: "24 ft Enterprise",
    length: 24,
    price: 52900,
    description:
      "Formato Enterprise para marcas con alto volumen. Permite doble l\u00ednea de producci\u00f3n y almacenamiento adicional.",
    capacity: "4-6 personas",
    idealFor: ["Operaciones multisitio", "Festivales masivos", "Cadenas QSR"],
    heroImage:
      "/images/Captura de pantalla 2025-09-29 205059.png",
  },
  {
    id: "28",
    label: "28 ft Flagship",
    length: 28,
    price: 59800,
    description:
      "La versi\u00f3n flagship. Incluye espacio para \u00e1rea de prep, back-office m\u00f3vil y soluciones de hospitalidad h\u00edbridas.",
    capacity: "6-8 personas",
    idealFor: ["L\u00edneas premium", "Hospitality suites", "Experience marketing"],
    heroImage:
      "/images/Captura de pantalla 2025-09-29 205014.png",
  },
];

export const trailerTypes = [
  {
    id: "hot",
    label: "Hot Trailer",
    headline: "Cocina caliente certificada para producci\u00f3n intensiva.",
    description:
      "Dise\u00f1ado para parrillas, freidoras y hornos. Incluye sistemas de seguridad certificados DOT/NSF y preparaci\u00f3n para gas LP.",
    features: [
      { label: "Sistema de supresi\u00f3n contra incendios UL300", status: "included" },
      { label: "Tanques de propano doble 100 lb", status: "included" },
      { label: "Campana y ducter\u00eda inox 8 ft", status: "included" },
      { label: "L\u00edneas de gas con v\u00e1lvula de seguridad", status: "included" },
    ],
    image:
      "/images/Captura de pantalla 2025-09-29 205014.png",
    typeAdjustment: 4200,
  },
  {
    id: "cold",
    label: "Cold Trailer",
    headline: "Perfecto para bebidas, helados y conceptos de baja cocci\u00f3n.",
    description:
      "Optimiza espacio para refrigeraci\u00f3n, barras de servicio y vitrinas. Menor consumo energ\u00e9tico y mayor superficie de exhibici\u00f3n.",
    features: [
      { label: "Sistema de supresi\u00f3n contra incendios", status: "not-required" },
      { label: "Tanques de propano", status: "not-required" },
      { label: "Campana de extracci\u00f3n", status: "not-required" },
      { label: "Sistemas de refrigeraci\u00f3n NSF", status: "included" },
    ],
    image:
      "/images/Captura de pantalla 2025-09-29 205059.png",
    typeAdjustment: 1800,
  },
];

export const equipmentCatalog = [
  {
    id: "gas",
    title: "Cocci\u00f3n a gas",
    description: "Selecciona equipos comerciales certificados para cocci\u00f3n intensiva.",
    energy: "Gas",
    items: [
      {
        id: "griddle-36",
        name: "Plancha 36\" acero",
        basePrice: 3200,
        defaultQty: 1,
        min: 0,
        max: 3,
        options: ["Encendido manual", "Encendido electr\u00f3nico"],
      },
      {
        id: "hot-plates",
        name: "Hornillas dobles",
        basePrice: 1800,
        defaultQty: 1,
        min: 0,
        max: 2,
        options: ["Alta presi\u00f3n", "Baja presi\u00f3n"],
      },
      {
        id: "floor-fryer",
        name: "Freidora 40 lb",
        basePrice: 2950,
        defaultQty: 1,
        min: 0,
        max: 3,
        options: ["Gas LP", "Gas Natural"],
      },
      {
        id: "charbroiler",
        name: "Charbroiler 24\"",
        basePrice: 3480,
        defaultQty: 0,
        min: 0,
        max: 2,
        options: ["Rejilla fundici\u00f3n", "Rejilla acero"]
      },
    ],
  },
  {
    id: "electric",
    title: "Equipo el\u00e9ctrico",
    description: "Complementa con hornos, vitrinas y soluciones energ\u00e9ticamente eficientes.",
    energy: "El\u00e9ctrico",
    items: [
      {
        id: "convection-oven",
        name: "Horno de convecci\u00f3n",
        basePrice: 4100,
        defaultQty: 0,
        min: 0,
        max: 2,
        options: ["Monof\u00e1sico", "Trif\u00e1sico"],
      },
      {
        id: "refrigerated-display",
        name: "Vitrina refrigerada",
        basePrice: 2650,
        defaultQty: 1,
        min: 0,
        max: 3,
        options: ["Frontal recto", "Frontal curvo"],
      },
      {
        id: "espresso-station",
        name: "Estaci\u00f3n espresso",
        basePrice: 5300,
        defaultQty: 0,
        min: 0,
        max: 2,
        options: ["2 grupos", "3 grupos"],
      },
      {
        id: "blast-chiller",
        name: "Abatidor r\u00e1pido",
        basePrice: 4850,
        defaultQty: 0,
        min: 0,
        max: 1,
        options: ["5 bandejas", "8 bandejas"],
      },
    ],
  },
  {
    id: "support",
    title: "Soporte operativo",
    description: "Todo lo necesario para log\u00edstica, seguridad e higiene.",
    energy: "Complementos",
    items: [
      {
        id: "emergency-exit",
        name: "Puerta de emergencia",
        basePrice: 980,
        defaultQty: 1,
        min: 1,
        max: 1,
        options: ["Incluye se\u00f1al\u00e9tica"],
      },
      {
        id: "wash-station",
        name: "Estaci\u00f3n triple NSF",
        basePrice: 1450,
        defaultQty: 1,
        min: 1,
        max: 1,
        options: ["Con calentador", "Sin calentador"],
      },
      {
        id: "water-heater",
        name: "Calentador instant\u00e1neo",
        basePrice: 980,
        defaultQty: 1,
        min: 0,
        max: 1,
        options: ["LP", "El\u00e9ctrico"],
      },
      {
        id: "generator",
        name: "Generador silencioso 7kW",
        basePrice: 4200,
        defaultQty: 0,
        min: 0,
        max: 1,
        options: ["Gasolina", "Gas"],
      },
    ],
  },
];

export const wrapPackages = [
  {
    id: "no-wrap",
    label: "Sin wrap",
    price: 0,
    description: "Acabado industrial en aluminio con branding b\u00e1sico en vinil de corte.",
    features: ["Logo frontal y lateral", "Colores corporativos en molduras"],
    gallery: [
      "https://images.unsplash.com/photo-1514516430032-7f40ed986c5c?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "half-wrap",
    label: "Half wrap premium",
    price: 3200,
    description:
      "Cobertura parcial con vinil 3M y laminado protector. Ideal para lanzamientos regionales.",
    features: ["Design lab Panamerican", "Vinil 3M 180c", "Laminado anti-UV"],
    gallery: [
      "/images/Captura de pantalla 2025-09-29 205014.png",
      "/images/Captura de pantalla 2025-09-29 205059.png",
    ],
  },
  {
    id: "full-wrap",
    label: "Full wrap inmersivo",
    price: 4200,
    description:
      "Cobertura total con dise\u00f1o a medida, iluminaci\u00f3n RGB coordinada y detalles en relieve.",
    features: ["Mockup 3D incluido", "Vinil 3M IJ180", "Iluminaci\u00f3n LED perimetral"],
    gallery: [
      "/images/Captura de pantalla 2025-09-29 205014.png",
      "/images/Captura de pantalla 2025-09-29 205059.png",
    ],
  },
];

export const additionalOptions = [
  {
    id: "security-kit",
    label: "Kit de c\u00e1maras y DVR remoto",
    price: 850,
    description: "Monitoreo 24/7 con acceso desde app Panamerican Assist.",
  },
  {
    id: "sound-system",
    label: "Sistema de sonido zonificado",
    price: 680,
    description: "Bocinas marinas + controlador DSP para ambientaci\u00f3n de marca.",
  },
  {
    id: "guest-pagers",
    label: "Pagers para clientes",
    price: 590,
    description: "Mejora el flujo de entrega en eventos de alto volumen.",
  },
  {
    id: "solar-kit",
    label: "Paquete solar h\u00edbrido",
    price: 3100,
    description: "Reduce hasta 35% de consumo el\u00e9ctrico con paneles y banco de bater\u00edas.",
  },
  {
    id: "onboarding",
    label: "Onboarding operativo + SOPs",
    price: 1200,
    description: "Capacitaci\u00f3n onsite, manuales personalizados y checklists digitales.",
  },
];

export const stepFlow = [
  { id: "size", label: "Tama\u00f1o" },
  { id: "type", label: "Tipo" },
  { id: "equipment", label: "Equipamiento" },
  { id: "wrap", label: "Wrap" },
  { id: "addons", label: "Extras" },
  { id: "summary", label: "Resumen" },
];
