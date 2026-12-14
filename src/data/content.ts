export const group = [
  {
    name: "Steffany Milena Anillo Ruiz",
    credit: "Ensayo «Mineralización de CO₂ en el concreto»",
  },
  {
    name: "Cristina Isabel Díaz Ropero",
    credit: "Declaraciones ambientales del producto",
  },
  {
    name: "Ian David Padilla Oviedo",
    credit: "Método de madurez y sensores en obra",
  },
  {
    name: "Samuel David Ramos Moscote",
    credit: "Concreto de ultra alto desempeño",
  },
] as const

export const essayAuthor = group[0].name

export const rail = [
  {
    src: "/photos/waves.jpg",
    alt: "Fachada curva de paneles claros recortada contra un cielo azul",
    caption: "Fachada",
    height: "h-[46vh] sm:h-[52vh]",
  },
  {
    src: "/photos/volume.jpg",
    alt: "Casa blanca de volúmenes cúbicos con sombra dura y un pino al fondo",
    caption: "Volumen",
    height: "h-[36vh] sm:h-[40vh]",
  },
  {
    src: "/photos/coast.jpg",
    alt: "Casa blanca con losa de concreto, alberca y una palma",
    caption: "Costa",
    height: "h-[42vh] sm:h-[48vh]",
  },
  {
    src: "/photos/fresh.jpg",
    alt: "Concreto fresco sobre acero de refuerzo, con una llana en primer plano",
    caption: "Fresco",
    height: "h-[34vh] sm:h-[38vh]",
  },
  {
    src: "/photos/museum.jpg",
    alt: "Edificio blanco de geometría inclinada y muro de vidrio",
    caption: "Museo",
    height: "h-[44vh] sm:h-[50vh]",
  },
] as const

export const salas = [
  {
    id: "inyeccion",
    index: "01",
    title: "Inyección durante el mezclado",
    stage: "Concreto fresco",
    product: "Concreto premezclado",
    image: "/photos/fresh.jpg",
    alt: "Cuadrilla colocando y allanando concreto fresco sobre el refuerzo",
    caption: "Referencia visual de concreto fresco. No corresponde a una planta con inyección de CO₂.",
    paragraphs: [
      "El CO₂ se dosifica en el concreto fresco durante el mezclado. El gas reacciona con el calcio disponible y forma partículas muy finas de carbonato de calcio. Esas partículas pueden funcionar como sitios de nucleación de los productos de hidratación y favorecer el desarrollo temprano de la matriz.",
      "Hay que controlar la dosis, el momento de la inyección y la compatibilidad con el cemento, el agua y los aditivos. CarbonCure es un ejemplo comercial de esta estrategia: incorpora CO₂ capturado al concreto premezclado y ha comunicado reducciones aproximadas de 7 a 11 kg de CO₂ por metro cúbico en determinadas aplicaciones.",
      "Ese valor es un resultado reportado para sistemas y mezclas específicos. No es una reducción garantizada para cualquier concreto. La planta tiene que hacer mezclas de prueba y comprobar resistencia, asentamiento, fraguado y desempeño.",
    ],
  },
  {
    id: "curado",
    index: "02",
    title: "Curado de prefabricados",
    stage: "Después del moldeo",
    product: "Bloques, adoquines y paneles",
    image: "/figuras/camara.jpg",
    alt: "Cámara industrial ilustrativa con bloques de concreto sobre una banda y tuberías de suministro",
    caption:
      "Figura 1 del ensayo. Cámara ilustrativa para el curado de prefabricados con CO₂. No es un registro de una planta visitada.",
    paragraphs: [
      "Bloques, adoquines, paneles y otros prefabricados se tratan después del moldeo. Entran a cámaras donde se regulan la concentración de CO₂, la humedad relativa, la temperatura y el tiempo. El gas penetra en la pieza y reacciona con las fases cementicias.",
      "La fábrica puede trabajar por lotes, con cámaras cerradas y ciclos repetibles. Liang et al. (2024) señalan que el curado por carbonatación a edad temprana puede modificar la resistencia inicial, la porosidad y otras propiedades, y que su efectividad depende de la mezcla y de las condiciones de curado.",
      "«El curado por carbonatación a edad temprana puede secuestrar CO₂ de la atmósfera y mejorar las propiedades de los materiales cementicios» (Liang et al., 2024). El ciclo se optimiza con ensayos. No basta con subir la concentración o alargar el tiempo.",
    ],
  },
  {
    id: "agregados",
    index: "03",
    title: "Agregados reciclados",
    stage: "Antes del concreto nuevo",
    product: "Residuos de demolición",
    image: "/photos/slab.jpg",
    alt: "Losa de concreto en obra, con acero de refuerzo expuesto y un equipo de obra",
    caption:
      "Referencia de obra. El texto habla de agregados de demolición; la fotografía muestra una losa en construcción, no el material reciclado.",
    paragraphs: [
      "Los residuos de demolición se trituran y se clasifican. Suelen conservar restos de mortero, poros y microfisuras que facilitan la entrada del CO₂. Con una carbonatación controlada, el mortero adherido puede cambiar su estructura porosa y reducir la absorción de agua.",
      "Después, los agregados tratados se evalúan para nuevas mezclas o para usos no estructurales, según lo que pida el proyecto. Hay que medir absorción, granulometría, densidad, contenido de mortero adherido y el comportamiento del concreto elaborado con esos agregados.",
      "Entre los resultados posibles están una menor absorción de agua, una mayor densidad aparente y una mejor resistencia a la trituración. Ali et al. (2026) recogen rangos de operación para agregados reciclados. Esos valores no se trasladan al concreto fresco ni a los prefabricados: cada proceso se valida en laboratorio y en planta.",
    ],
  },
  {
    id: "polvos",
    index: "04",
    title: "Polvos y residuos",
    stage: "Tratamiento previo",
    product: "Polvos cementicios y subproductos",
    image: "/figuras/matriz.jpg",
    alt: "Bloque de concreto poroso con un recuadro de cristales de carbonato de calcio",
    caption:
      "Figura 3 del ensayo. Imagen ilustrativa de una matriz con productos minerales. No es una micrografía experimental.",
    paragraphs: [
      "También pueden tratarse polvos de concreto reciclado, cemento endurecido, polvo de horno de cemento, escorias siderúrgicas y algunas cenizas con calcio reactivo. Después de la carbonatación pueden contener carbonatos y presentar cambios de reactividad.",
      "Según su composición y su calidad, podrían usarse como rellenos, componentes suplementarios o materias primas de nuevos productos cementicios. La caracterización química es indispensable: no todos los residuos tienen la misma composición ni la misma capacidad de fijación.",
    ],
  },
] as const

export const variables = [
  {
    name: "Concentración de CO₂",
    text: "Una concentración mayor puede acelerar la reacción. Si la carbonatación superficial es muy rápida, el gas puede dejar de alcanzar el interior.",
  },
  {
    name: "Humedad relativa",
    text: "Hace falta agua para disolver el CO₂ y mover iones. Con muy poca humedad la reacción se limita. Si los poros están saturados, la difusión del gas disminuye.",
  },
  {
    name: "Temperatura",
    text: "Cambia la velocidad de reacción, la difusión y el equilibrio de humedad.",
  },
  {
    name: "Porosidad",
    text: "Controla el ingreso del gas. Una matriz demasiado cerrada restringe la penetración. Una porosidad excesiva puede comprometer resistencia y durabilidad.",
  },
  {
    name: "Aglomerante",
    text: "La portlandita, la relación calcio/sílice del C-S-H y los materiales cementicios suplementarios condicionan cuánto CO₂ puede mineralizarse.",
  },
  {
    name: "Tiempo",
    text: "Deja avanzar la reacción. La velocidad baja cuando se consumen las fases reactivas o se tapan las vías de difusión.",
  },
] as const

export const checks = [
  "Resistencia a compresión",
  "Trabajabilidad",
  "Tiempo de fraguado",
  "Módulo de elasticidad",
  "Retracción",
  "Absorción",
  "Permeabilidad",
  "Durabilidad frente a carbonatación y cloruros",
  "Compatibilidad con el acero de refuerzo",
] as const

export const methods = [
  {
    name: "TGA",
    text: "Análisis termogravimétrico. Registra la pérdida de masa al calentar y permite estimar el CO₂ que liberan los carbonatos.",
  },
  {
    name: "Combustión",
    text: "Cuantifica el carbono convertido en CO₂ durante el análisis. Hay que descontar otras fuentes de carbono de la muestra.",
  },
  {
    name: "DRX",
    text: "Identifica fases cristalinas como calcita, vaterita y aragonito. Puede no cuantificar bien las fases amorfas.",
  },
  {
    name: "FTIR",
    text: "Detecta señales de grupos carbonato y complementa la caracterización.",
  },
  {
    name: "Fenolftaleína",
    text: "Ayuda a ver la profundidad de carbonatación. No mide la masa de CO₂ mineralizada.",
  },
] as const

export const stats = [
  {
    value: "33–35 %",
    label: "del CO₂ que puede captar el C-(A-)S-H",
    note: "Hay, Li y Celik, 2022. Es la fase aglomerante, no el concreto completo.",
  },
  {
    value: "7–11 kg",
    label: "de CO₂ por m³, cifra reportada",
    note: "CarbonCure, en aplicaciones determinadas. No es un valor universal.",
  },
  {
    value: "0,93 Gt",
    label: "captadas en 2023 por materiales cementicios",
    note: "Wu et al., 2024. Incluye carbonatación natural y material reciclado.",
  },
  {
    value: "23,89 Gt",
    label: "acumuladas entre 1930 y 2023",
    note: "No demuestra que la industria del cemento sea carbono negativa.",
  },
] as const

export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "list"; items: readonly string[] }
  | { type: "quote"; text: string }
  | {
      type: "split"
      title: string
      left: { heading: string; items: readonly string[] }
      right: { heading: string; items: readonly string[] }
    }

export type Article = {
  slug: string
  author: string
  title: string
  lede: string
  image: string
  alt: string
  caption: string
  blocks: readonly Block[]
}

export const articles: readonly Article[] = [
  {
    slug: "uhpc",
    author: "Samuel David Ramos Moscote",
    title: "Concreto de ultra alto desempeño",
    lede: "Un material de última generación, pensado para resistir, durar y adelgazar la estructura.",
    image: "/photos/curves.jpg",
    alt: "Edificio de cuerpos curvos y claros, visto desde el patio interior",
    caption: "Referencia visual. La esbeltez de la forma dialoga con lo que el UHPC permite proyectar.",
    blocks: [
      {
        type: "p",
        text: "El concreto de ultra alto desempeño (Ultra High Performance Concrete, UHPC) está diseñado para ofrecer resistencia, durabilidad y vida útil muy superiores a las del concreto convencional.",
      },
      {
        type: "p",
        text: "Su composición incluye cemento de alta calidad, arena fina, humo de sílice, aditivos superplastificantes, agua y, en la mayoría de los casos, fibras de acero. Esas fibras mejoran el comportamiento frente a tracción y flexión.",
      },
      {
        type: "p",
        text: "Con esas características el UHPC puede superar 150 MPa a compresión. Un concreto convencional suele estar entre 20 y 40 MPa.",
      },
      { type: "h", text: "Historia" },
      {
        type: "p",
        text: "El desarrollo del UHPC empezó en la década de 1990 en Francia, como respuesta a la necesidad de estructuras más resistentes, ligeras y duraderas. Desde entonces se ha usado en Estados Unidos, Japón, Alemania y China, sobre todo donde la seguridad y la durabilidad son decisivas. Hoy se considera uno de los materiales más innovadores de la ingeniería civil.",
      },
      { type: "h", text: "Composición" },
      {
        type: "list",
        items: [
          "Cemento Portland",
          "Arena de granulometría muy fina",
          "Humo de sílice",
          "Polvo de cuarzo",
          "Agua",
          "Superplastificantes",
          "Fibras metálicas, en general de acero",
        ],
      },
      {
        type: "p",
        text: "La ausencia de agregado grueso permite una mezcla más homogénea y compacta.",
      },
      { type: "h", text: "Características" },
      {
        type: "list",
        items: [
          "Muy alta resistencia a compresión",
          "Elevada resistencia a flexión",
          "Buen comportamiento frente a impactos",
          "Gran durabilidad y muy baja permeabilidad",
          "Alta resistencia a la corrosión",
          "Menor necesidad de mantenimiento",
          "Vida útil superior a 100 años en condiciones adecuadas",
        ],
      },
      { type: "h", text: "Ventajas" },
      {
        type: "p",
        text: "Soporta cargas muy superiores a las del concreto tradicional. Al ser más resistente, los elementos pueden ser más delgados y ligeros. Resiste ambientes marinos, productos químicos y ciclos de congelación y descongelación. El costo inicial es mayor, y los gastos de mantenimiento y reparación son menores. También permite estructuras esbeltas y formas complejas.",
      },
      {
        type: "p",
        text: "Aunque su producción usa más cemento, la vida útil larga y la reducción de reparaciones disminuyen el consumo de materiales a lo largo del tiempo. Al necesitar menos material para la misma resistencia, baja el peso de la estructura y el consumo de recursos.",
      },
      { type: "h", text: "Conclusión" },
      {
        type: "p",
        text: "El UHPC es una de las innovaciones mayores de la ingeniería civil reciente. Su resistencia, su durabilidad y la menor necesidad de mantenimiento lo vuelven una opción para infraestructura exigente. El costo inicial es superior al del concreto convencional, y los beneficios a lo largo de la vida útil compensan la inversión. Se perfila como un material para construcciones más seguras, eficientes y sostenibles.",
      },
    ],
  },
  {
    slug: "madurez",
    author: "Ian David Padilla Oviedo",
    title: "Método de madurez y sensores en obra",
    lede: "La ASTM C1074 estima la resistencia del concreto a partir del tiempo y la temperatura, sin romper la pieza.",
    image: "/photos/cranes.jpg",
    alt: "Estructura de concreto en construcción, con varias grúas contra el cielo",
    caption: "Referencia de obra. Los sensores del método van embebidos en el elemento, no en la grúa.",
    blocks: [
      {
        type: "p",
        text: "La ASTM C1074 describe cómo estimar la resistencia del concreto con el método de madurez. La norma pide desarrollar una relación resistencia-madurez en laboratorio, registrar de forma continua la temperatura del concreto con sensores, calcular el índice de madurez y estimar la resistencia con la curva de calibración.",
      },
      { type: "h", text: "Cómo funciona" },
      {
        type: "list",
        items: [
          "Se fabrica la mezcla que se usará en la obra.",
          "En laboratorio se elaboran cilindros y se ensayan a compresión a distintas edades, para construir la curva resistencia-madurez.",
          "Durante el vaciado se colocan sensores de temperatura dentro del elemento.",
          "Los sensores registran la temperatura durante la hidratación.",
          "El software calcula el índice de madurez y estima la resistencia con la curva de esa mezcla.",
        ],
      },
      { type: "h", text: "Sensores" },
      {
        type: "p",
        text: "Son dispositivos que miden de forma continua la temperatura del concreto. Hay sensores inalámbricos que envían la información por Bluetooth, Wi-Fi o red celular a una aplicación o a una plataforma en la nube.",
      },
      {
        type: "list",
        items: [
          "Sensores inalámbricos embebidos",
          "Registradores electrónicos de temperatura",
          "Termopares",
          "Sensores conectados a plataformas digitales",
        ],
      },
      {
        type: "p",
        text: "Con ellos se consulta la evolución del concreto en tiempo real, desde un computador o un teléfono.",
      },
      { type: "h", text: "Ventajas" },
      {
        type: "list",
        items: [
          "Estimación de la resistencia en tiempo real",
          "Menos ensayos destructivos",
          "Mayor seguridad durante la construcción",
          "Mejor uso del tiempo de obra",
          "Reducción de costos y mejor control de calidad",
          "Monitoreo continuo y mayor productividad",
        ],
      },
      { type: "h", text: "Dónde se usa" },
      {
        type: "p",
        text: "Edificios, puentes, pavimentos, túneles, prefabricados, muros de contención, presas, cimentaciones y obras industriales. Sirve para decidir cuándo retirar formaletas, aplicar postensado o habilitar una estructura.",
      },
      { type: "h", text: "Construcción 4.0" },
      {
        type: "p",
        text: "Sensores, monitoreo remoto e internet de las cosas permiten decidir con datos del elemento, no solo con la edad en días. El método exige calibración previa y control de la mezcla. A cambio ofrece seguridad, productividad y menos costo en la ingeniería civil actual.",
      },
    ],
  },
  {
    slug: "dap",
    author: "Cristina Isabel Díaz Ropero",
    title: "Declaraciones ambientales del concreto",
    lede: "La DAP, o EPD, pone en un documento verificable el impacto del concreto a lo largo de su vida.",
    image: "/photos/coast.jpg",
    alt: "Arquitectura blanca junto a una alberca, con palma y vegetación",
    caption: "Referencia visual. Una declaración ambiental compara productos; no califica esta casa.",
    blocks: [
      {
        type: "p",
        text: "La construcción tiene que reducir su impacto sin ceder en calidad ni en seguridad. Las declaraciones ambientales de producto (DAP), o Environmental Product Declarations (EPD), evalúan y comunican el desempeño ambiental de materiales como el concreto.",
      },
      {
        type: "p",
        text: "Ofrecen información objetiva, verificable y comparable del ciclo de vida. Con ella, arquitectos, ingenieros y constructores pueden elegir materiales con menor huella.",
      },
      { type: "h", text: "Qué es una DAP" },
      {
        type: "p",
        text: "Es un documento técnico estandarizado con impactos ambientales cuantificados. Se elabora a partir de un análisis de ciclo de vida y sigue normas como la ISO 14025, de declaraciones ambientales tipo III, y la EN 15804, muy usada en productos de construcción.",
      },
      {
        type: "quote",
        text: "Las DAP no califican un producto como bueno o malo. Presentan información transparente para comparar materiales similares.",
      },
      { type: "h", text: "Qué suele incluir" },
      {
        type: "list",
        items: [
          "Descripción del producto y materias primas",
          "Proceso de fabricación",
          "Consumo de energía y de agua",
          "Emisiones de gases de efecto invernadero y potencial de calentamiento global",
          "Generación de residuos y consumo de recursos",
          "Posibilidades de reciclaje y reutilización",
          "Vida útil estimada",
        ],
      },
      {
        type: "p",
        text: "Los datos salen de metodologías internacionales y los verifica un organismo independiente.",
      },
      { type: "h", text: "Cómo se elabora" },
      {
        type: "list",
        items: [
          "Se define el producto: características técnicas y aplicación.",
          "Se hace el análisis de ciclo de vida, de la extracción de materias primas al fin de la vida útil.",
          "Se recogen datos de materiales, energía, transporte, emisiones y residuos.",
          "El informe sigue las reglas de categoría de producto, para que la comparación sea válida.",
          "Un organismo acreditado verifica exactitud y cumplimiento normativo.",
        ],
      },
      { type: "h", text: "Para qué sirven" },
      {
        type: "list",
        items: [
          "Hacen visible el impacto ambiental",
          "Facilitan la selección de materiales",
          "Mejoran la competitividad de quien fabrica",
          "Apoyan certificaciones ambientales",
          "Promueven la reducción de emisiones",
          "Incentivan la innovación",
          "Sostienen decisiones con datos verificables",
        ],
      },
      {
        type: "p",
        text: "Permiten comparar mezclas y elegir las de menor impacto sin afectar el desempeño estructural. También alimentan licitaciones y proyectos que exigen criterios de sostenibilidad. Las usan fabricantes de premezclado, productores de cemento, prefabricadores, constructoras, firmas de ingeniería, arquitectos, consultores ambientales y entidades públicas.",
      },
      {
        type: "split",
        title: "Ventajas y limitaciones",
        left: {
          heading: "Ventajas",
          items: [
            "Información ambiental verificable",
            "Facilita la comparación entre productos",
            "Favorece la sostenibilidad",
            "Apoya certificaciones ambientales",
            "Promueve la transparencia",
          ],
        },
        right: {
          heading: "Limitaciones",
          items: [
            "Elaboración con costo elevado",
            "Requiere gran cantidad de datos",
            "No mide aspectos económicos o sociales",
            "Debe actualizarse periódicamente",
            "Requiere verificación independiente",
          ],
        },
      },
      { type: "h", text: "Retos del sector" },
      {
        type: "list",
        items: [
          "Conseguir datos precisos de toda la cadena de suministro",
          "Reducir las emisiones de la producción de cemento",
          "Aumentar materiales reciclados y adiciones minerales",
          "Mejorar la eficiencia energética de las plantas",
          "Ampliar el número de fabricantes con DAP verificada",
        ],
      },
      { type: "h", text: "Conclusión" },
      {
        type: "p",
        text: "La DAP es una herramienta para evaluar y comunicar el impacto del concreto de forma transparente. Apoyada en el análisis de ciclo de vida y en normas internacionales, permite comparar materiales, sostener certificaciones y decidir con más responsabilidad. Su uso impulsa la innovación, la competitividad de los fabricantes y una menor huella de la construcción.",
      },
    ],
  },
]

export const sources = [
  {
    cite: "Ahmed, O., Ahmad, S. y Adekunle, S. K. (2024).",
    title:
      "Carbon dioxide sequestration in cementitious materials: A review of techniques, material performance, and environmental impact.",
    detail: "Journal of CO₂ Utilization, 83, 102812.",
    href: "https://doi.org/10.1016/j.jcou.2024.102812",
  },
  {
    cite: "Ali et al. (2026).",
    title:
      "Accelerated Carbonation Techniques of Recycled Concrete Aggregates: A Systematic Review of Methods, Effects, and Optimal Conditions.",
    detail: "International Journal of Concrete Structures and Materials.",
    href: "https://doi.org/10.1186/s40069-026-00907-3",
  },
  {
    cite: "CarbonCure Technologies. (s. f.).",
    title: "Cómo funciona la tecnología CarbonCure.",
    detail: "Página de la empresa.",
    href: "https://www.carboncure.com/es/como-funciona/",
  },
  {
    cite: "Hay, R., Li, J. y Celik, K. (2022).",
    title:
      "Phase evolution, micromechanical properties, and morphology of calcium (alumino)silicate hydrates C-(A-)S-H under carbonation.",
    detail: "Cement and Concrete Research.",
    href: "https://doi.org/10.1016/j.cemconres.2021.106683",
  },
  {
    cite: "Kumar, S., Gunasekaran, N. K. y Govindarajan, R. (2026).",
    title:
      "CO₂ mineralization in cementitious systems: Technological merits, limitations, and pathways to scalable deployment.",
    detail: "Journal of Building Engineering.",
    href: "https://doi.org/10.1016/j.jobe.2025.115157",
  },
  {
    cite: "Liang et al. (2024).",
    title:
      "Effects of early-age carbonation curing on the properties of cement-based materials: A review.",
    detail: "Journal of Building Engineering.",
    href: "https://doi.org/10.1016/j.jobe.2024.108495",
  },
  {
    cite: "Matschei, T. et al. (2026).",
    title:
      "Test methods for CO₂ mineralization in cement-based materials: A review by RILEM TC 309-MCP.",
    detail: "Materials and Structures, 59, 175.",
    href: "https://doi.org/10.1617/s11527-026-03064-x",
  },
  {
    cite: "Wu et al. (2024).",
    title: "Global CO₂ uptake by cement materials accounts 1930–2023.",
    detail: "Scientific Data.",
    href: "https://doi.org/10.1038/s41597-024-04234-8",
  },
  {
    cite: "Ye, J. et al. (2024).",
    title:
      "CO₂ mineralization of cement-based materials by accelerated CO₂ mineralization and its mineralization degree: A review.",
    detail: "Construction and Building Materials, 444, 137712.",
    href: "https://doi.org/10.1016/j.conbuildmat.2024.137712",
  },
] as const

export const glossary = [
  {
    term: "C-S-H",
    text: "Silicato de calcio hidratado. Es la fase que aporta buena parte de la resistencia del cemento hidratado.",
  },
  {
    term: "C-(A-)S-H",
    text: "La misma familia cuando incluye aluminio. Hay, Li y Celik la señalan como la principal fase aglomerante.",
  },
  {
    term: "Portlandita",
    text: "Hidróxido de calcio, Ca(OH)₂. Aporta calcio que puede reaccionar con el CO₂.",
  },
  {
    term: "Mineralización",
    text: "Incorporar CO₂ a un material rico en calcio para convertirlo en carbonato sólido, sobre todo CaCO₃.",
  },
  {
    term: "f'c",
    text: "Resistencia especificada a compresión. En K1, 28 MPa.",
  },
  {
    term: "f'cr",
    text: "Resistencia de dosificación. En K1 gobierna 32,29 MPa, por la ecuación C.5-1 de la NSR-10.",
  },
  {
    term: "a/c",
    text: "Relación agua/cemento. En K1 se adopta 0,50 porque la exposición S1 no deja pasar de ese valor.",
  },
  {
    term: "MF",
    text: "Módulo de finura de la arena. En la memoria, 2,62, dentro del rango 2,30 a 3,10 de la NTC 174.",
  },
  {
    term: "DAP / EPD",
    text: "Declaración ambiental de producto. Documento verificable del impacto a lo largo del ciclo de vida.",
  },
  {
    term: "UHPC",
    text: "Concreto de ultra alto desempeño. En el artículo de Samuel David Ramos Moscote, resistencias a compresión superiores a 150 MPa.",
  },
  {
    term: "ASTM C1074",
    text: "Norma del método de madurez: estima la resistencia con la historia de temperatura del concreto.",
  },
] as const

export { mixes, mixNotes } from "./mixDesign"
export type { MixId } from "./mixDesign"

const mixStepsRemoved = [
  {
    n: "01",
    title: "Módulo de finura",
    formula: "MF = 262 / 100 = 2,62",
    body: "Se suman los retenidos acumulados de la arena, según la NTC 77, y se dividen por 100. La NTC 174 admite el resultado entre 2,30 y 3,10. La grava cumple el tamaño 67 de esa norma, así que el tamaño máximo disponible es 19 mm.",
    detail: "0 + 2 + 12 + 29 + 52 + 75 + 92 = 262",
  },
  {
    n: "02",
    title: "Resistencia de dosificación",
    formula: "f'cr = 32,29 MPa",
    body: "Con 30 ensayos, el factor de la tabla C.5.3.1.2 es 1,00 y la desviación no se modifica. Se calculan las dos ecuaciones de la NSR-10 y se queda la mayor. Aquí manda C.5-1.",
    detail: "f'c + 1,34s = 28 + 1,34 × 3,2 = 32,29 MPa.  f'c + 2,33s − 3,5 = 28 + 2,33 × 3,2 − 3,5 = 31,96 MPa.",
  },
  {
    n: "03",
    title: "Asentamiento y tamaño máximo",
    formula: "Manda 56,3 mm",
    body: "El asentamiento de 75 mm es el máximo de la tabla del ACI para cimentación, y se usa tal cual. El tamaño máximo lo limita la NSR-10 C.3.3.2. No hay losa ni bomba. El aire atrapado, para piedra de 19 mm sin aire incluido, es 2 %.",
    detail: "600 / 5 = 120 mm, mayor que 3/4 × 75 = 56,3 mm. La grava de 19 mm cabe.",
  },
  {
    n: "04",
    title: "Agua de mezclado",
    formula: "192,7 kg/m³",
    body: "Entre 75 y 100 mm, la tabla de agua del ACI da 205 kg/m³. El aditivo tipo A, NTC 1299:2024, quita el 6 % a esa dosis.",
    detail: "205 × (1 − 0,06) = 205 × 0,94 = 192,7 kg/m³",
  },
  {
    n: "05",
    title: "Relación agua/cemento",
    formula: "a/c = 0,50",
    body: "La resistencia de dosificación cae entre 30 MPa (a/c = 0,54) y 35 MPa (a/c = 0,47) en la tabla del ACI. Se interpola. La exposición S1, NSR-10 C.4, no deja pasar de 0,50 y pide cemento de moderada resistencia a los sulfatos. Se adopta el valor más bajo.",
    detail: "(32,29 − 30) / (35 − 30) = 0,458.  a/c = 0,54 + 0,458 × (0,47 − 0,54) = 0,508.  min(0,508; 0,50) = 0,50.",
  },
  {
    n: "06",
    title: "Cemento y aditivo",
    formula: "385,4 kg/m³ · 7,71 sacos",
    body: "El cemento es el agua neta dividida por la relación adoptada. El aditivo pesa el 0,4 % del cemento. Su volumen ya va dentro del agua, como indica el ACI.",
    detail: "192,7 / 0,50 = 385,4 kg/m³.  Aditivo = 0,4 % × 385,4 = 1,54 kg/m³.",
  },
  {
    n: "07",
    title: "Grava seca",
    formula: "1 008 kg/m³",
    body: "El volumen de grava compactada se interpola entre módulo de finura 2,60 (b/b₀ = 0,64) y 2,80 (0,62). La masa unitaria compactada es la de la NTC 92: 1 580 kg/m³.",
    detail: "b/b₀ = 0,64 + (0,02 / 0,20) × (0,62 − 0,64) = 0,638.  0,638 × 1 580 = 1 008 kg/m³.",
  },
  {
    n: "08",
    title: "Arena y cierre de 1 m³",
    formula: "712,8 kg/m³",
    body: "Cada material ocupa su masa dividida por su densidad. La arena es lo que falta para completar un metro cúbico. La grava no cambia, porque la piedra y la arena son las mismas en el procedimiento de K2, K3 y K4; lo que cambia es la resistencia, la desviación, los ensayos, el asentamiento, el aditivo y la exposición.",
    detail: "Cemento 0,1306 + agua 0,1927 + aire 0,0200 + grava 0,3804 = 0,7237 m³.  Arena = 1 − 0,7237 = 0,2763 m³ × 2 580 kg/m³ = 712,8 kg.",
  },
] as const

export const dosage = [
  { material: "Cemento", amount: "385,4 kg", note: "7,71 sacos de 50 kg · densidad 2 950 kg/m³" },
  { material: "Agua neta", amount: "192,7 kg", note: "205 kg menos el 6 % del aditivo tipo A" },
  { material: "Grava seca", amount: "1 008 kg", note: "b/b₀ = 0,638 · masa unitaria 1 580 kg/m³" },
  { material: "Arena seca", amount: "712,8 kg", note: "Lo que falta para cerrar 1 m³ · densidad 2 580 kg/m³" },
  { material: "Aditivo tipo A", amount: "1,54 kg", note: "0,4 % del cemento. El volumen ya está en el agua." },
  { material: "Aire", amount: "2 %", note: "Piedra de 19 mm, sin aire incluido" },
] as const

export const volumes = [
  { name: "Cemento", share: 13.06, amount: "0,1306 m³", tone: "bg-ink" },
  { name: "Agua", share: 19.27, amount: "0,1927 m³", tone: "bg-pine" },
  { name: "Aire", share: 2, amount: "0,0200 m³", tone: "bg-card ring-1 ring-inset ring-line" },
  { name: "Grava", share: 38.04, amount: "0,3804 m³", tone: "bg-brass" },
  { name: "Arena", share: 27.63, amount: "0,2763 m³", tone: "bg-[#c4b7a2]" },
] as const

export const mixFacts = [
  { label: "f'c", value: "28 MPa" },
  { label: "Ensayos", value: "30" },
  { label: "Desviación", value: "3,2 MPa" },
  { label: "Asentamiento", value: "75 mm" },
  { label: "Exposición", value: "S1" },
  { label: "Cemento", value: "MS" },
  { label: "Tamaño máximo", value: "19 mm" },
  { label: "Aire", value: "2 %" },
] as const

export const norms = [
  "ACI PRC-211.1-22, tablas de agua, relación agua/cemento y grava",
  "NSR-10 C.5.3, resistencia de dosificación",
  "NSR-10 C.3.3.2, tamaño máximo del agregado",
  "NSR-10 C.4, exposición S1 y límite de la relación agua/cemento",
  "NTC 77, granulometría de la arena",
  "NTC 174, módulo de finura y tamaño 67 de la grava",
  "NTC 92, masa unitaria compactada",
  "NTC 1299:2024, aditivo tipo A",
] as const
