const finenessStep = {
  n: "01",
  title: "Módulo de finura",
  formula: "MF = 262 / 100 = 2,62",
  body: "Se suman los retenidos acumulados de la arena, según la NTC 77, y se dividen por 100. La NTC 174 admite el resultado entre 2,30 y 3,10. La grava cumple el tamaño 67, así que el tamaño máximo disponible es 19 mm. La arena y la grava son las mismas en las cuatro mezclas.",
  detail: "0 + 2 + 12 + 29 + 52 + 75 + 92 = 262",
} as const

const gravelStep = {
  n: "07",
  title: "Grava seca",
  formula: "1 008 kg/m³",
  body: "El volumen de grava compactada se interpola entre módulo de finura 2,60 (b/b₀ = 0,64) y 2,80 (0,62). La masa unitaria compactada, NTC 92, es 1 580 kg/m³. La grava seca queda en 1 008,0 kg/m³ en las cuatro mezclas, porque el tamaño y la arena no cambian. No se descontó el 10 % que el ACI permite, sin obligar, para bombeo.",
  detail:
    "b/b₀ = 0,64 + (0,02 / 0,20) × (0,62 − 0,64) = 0,638.  0,638 × 1 580 = 1 008,0 kg/m³. El documento escribe 1.008,0 con punto de miles: aquí, 1 008 kg/m³.",
} as const

const aire = { name: "Aire", share: 0.02, amount: "0,0200 m³", tone: "bg-card ring-1 ring-inset ring-line" }
const grava = { name: "Grava", share: 0.3804, amount: "0,3804 m³", tone: "bg-brass" }

export const mixes = [
  {
    id: "k1",
    code: "K1",
    element: "Cimentación",
    lede: "Cimentación en S1 y C1, colocada por canaleta. 28 MPa, 30 ensayos, desviación de 3,2 MPa, asentamiento de 75 mm y aditivo tipo A (6 % de agua, dosis 0,4 %).",
    cement: "385,4",
    cementLine: "kg de cemento · 7,71 sacos · relación a/c 0,50 · cemento MS",
    facts: [
      { label: "f'c", value: "28 MPa" },
      { label: "f'cr", value: "32,29 MPa" },
      { label: "a/c", value: "0,50" },
      { label: "Asentamiento", value: "75 mm" },
      { label: "Exposición", value: "S1 y C1" },
      { label: "Cemento", value: "MS" },
      { label: "Desviación", value: "3,2 MPa" },
      { label: "Aire", value: "2 %" },
    ],
    volumes: [
      { name: "Cemento", share: 0.1306, amount: "0,1306 m³", tone: "bg-ink" },
      { name: "Agua", share: 0.1927, amount: "0,1927 m³", tone: "bg-pine" },
      aire,
      grava,
      { name: "Arena", share: 0.2763, amount: "0,2763 m³", tone: "bg-[#c4b7a2]" },
    ],
    volumeNote:
      "La suma cierra en 1,0000 m³. En el paso 8 la memoria usa cemento MS a 2 950 kg/m³, agua a 1 000 kg/m³, grava a 2 650 kg/m³ y arena a 2 580 kg/m³.",
    steps: [
      finenessStep,
      {
        n: "02",
        title: "Resistencia de dosificación",
        formula: "f'cr = 32,29 MPa",
        body: "Con 30 ensayos, el factor de la tabla C.5.3.1.2 es 1,00 y la desviación no se modifica. Se calculan las dos ecuaciones de la NSR-10 y se queda la mayor. Aquí manda C.5-1.",
        detail:
          "f'c + 1,34s = 28 + 1,34 × 3,2 = 32,29 MPa.  f'c + 2,33s − 3,5 = 28 + 2,33 × 3,2 − 3,5 = 31,96 MPa.",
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
        body: "La resistencia de dosificación cae entre 30 MPa (a/c = 0,54) y 35 MPa (a/c = 0,47). Se interpola. La exposición S1, NSR-10 C.4, no deja pasar de 0,50 y pide cemento MS. C1 no limita la relación. Se adopta el valor más bajo.",
        detail:
          "(32,29 − 30) / 5 = 0,458.  a/c = 0,54 + 0,458 × (0,47 − 0,54) = 0,508.  mín(0,508; 0,50) = 0,50.",
      },
      {
        n: "06",
        title: "Cemento y aditivo",
        formula: "385,4 kg/m³ · 7,71 sacos",
        body: "El cemento es el agua neta dividida por la relación adoptada. El aditivo pesa el 0,4 % del cemento. Su volumen ya va dentro del agua, como indica el ACI.",
        detail: "192,7 / 0,50 = 385,4 kg/m³ = 7,71 sacos.  La tabla da 1,54 kg/m³ de aditivo.",
      },
      gravelStep,
      {
        n: "08",
        title: "Arena y cierre de 1 m³",
        formula: "712,8 kg/m³",
        body: "Cada material ocupa su masa dividida por su densidad. La arena es lo que falta para completar un metro cúbico. La tabla resumen redondea esta arena a 713 kg. El paso 8 y la tabla de volúmenes dan 712,8 kg.",
        detail:
          "Cemento 385,4 / 2 950 = 0,1306 m³. Agua 0,1927 m³. Grava 1 008 / 2 650 = 0,3804 m³. Aire 0,0200 m³. Suma 0,7237 m³. Arena = 1 − 0,7237 = 0,2763 m³ × 2 580 = 712,8 kg.",
      },
    ],
    dosage: [
      { material: "Cemento MS", amount: "385,4 kg", note: "7,71 sacos · densidad 2 950 kg/m³" },
      { material: "Agua neta", amount: "192,7 kg", note: "205 kg menos el 6 % del aditivo tipo A" },
      { material: "Grava seca", amount: "1 008 kg", note: "b/b₀ = 0,638 · masa unitaria 1 580 kg/m³" },
      { material: "Arena seca", amount: "712,8 kg", note: "0,2763 m³ × 2 580 kg/m³. La tabla resumen dice 713 kg." },
      { material: "Aditivo tipo A", amount: "1,54 kg", note: "Dosis 0,4 % del cemento. El volumen ya está en el agua." },
      { material: "Aire", amount: "2 %", note: "0,0200 m³ · piedra de 19 mm, sin aire incluido" },
    ],
    norms: [
      "ACI PRC-211.1-22, tablas de agua, relación agua/cemento y grava",
      "NSR-10 C.5.3, resistencia de dosificación. Gobierna C.5-1",
      "NSR-10 C.3.3.2, tamaño máximo del agregado",
      "NSR-10 C.4, exposición S1: máximo 0,50 y cemento MS. C1 no limita la relación",
      "NTC 77 y NTC 174, granulometría, módulo de finura y tamaño 67",
      "NTC 92, masa unitaria compactada",
      "NTC 1299:2024, aditivo tipo A",
    ],
  },
  {
    id: "k2",
    code: "K2",
    element: "Muro impermeable",
    lede: "Muro impermeable en P1 y S1, bombeado por tubería de 125 mm. El expediente lo nombra como muros de sótano; esta memoria lo calcula como muro impermeable. 28 MPa, 30 ensayos, desviación de 3,2 MPa, asentamiento de 125 mm y aditivo tipo D (8 % de agua, dosis 0,5 %).",
    cement: "387,3",
    cementLine: "kg de cemento · 7,75 sacos · relación a/c 0,50 · cemento MS",
    facts: [
      { label: "f'c", value: "28 MPa" },
      { label: "f'cr", value: "32,29 MPa" },
      { label: "a/c", value: "0,50" },
      { label: "Asentamiento", value: "125 mm" },
      { label: "Exposición", value: "P1 y S1" },
      { label: "Cemento", value: "MS" },
      { label: "Desviación", value: "3,2 MPa" },
      { label: "Aire", value: "2 %" },
    ],
    volumes: [
      { name: "Cemento", share: 0.1313, amount: "0,1313 m³", tone: "bg-ink" },
      { name: "Agua", share: 0.1937, amount: "0,1937 m³", tone: "bg-pine" },
      aire,
      grava,
      { name: "Arena", share: 0.2747, amount: "0,2747 m³", tone: "bg-[#c4b7a2]" },
    ],
    volumeNote:
      "La suma cierra en 1,0000 m³. El cemento es MS, densidad 2 950 kg/m³. Grava 2 650 kg/m³ y arena 2 580 kg/m³. La tabla da estos volúmenes y no repite cada cociente de K2.",
    steps: [
      finenessStep,
      {
        n: "02",
        title: "Resistencia de dosificación",
        formula: "f'cr = 32,29 MPa",
        body: "K2 tiene 30 ensayos y s = 3,2 MPa. El factor es 1,00. La tabla da C.5-1 = 32,29 MPa y C.5-2 = 31,96 MPa. Gobierna C.5-1, igual que en K1.",
        detail:
          "La cuenta 28 + 1,34 × 3,2 = 32,29 MPa y 28 + 2,33 × 3,2 − 3,5 = 31,96 MPa está escrita en K1, con estas mismas entradas. La tabla se la asigna también a K2.",
      },
      {
        n: "03",
        title: "Asentamiento y tamaño máximo",
        formula: "Manda 37,5 mm",
        body: "El asentamiento especificado es 125 mm. La tabla del ACI para muros llega a 100 mm; la diferencia se obtiene con el aditivo tipo D, no con más agua. Se bombea por tubería de 125 mm. El aire atrapado, para 19 mm sin aire incluido, es 2 %.",
        detail:
          "La tabla da 60 mm por formaleta (300 mm), 60 mm por barras (80 mm), 37,5 mm por recubrimiento (50 mm) y 41,7 mm por el tubo. Manda 37,5 mm. La grava de 19 mm cumple. El recubrimiento no está en C.3.3.2; la memoria lo revisa con el mismo tres cuartos.",
      },
      {
        n: "04",
        title: "Agua de mezclado",
        formula: "193,7 kg/m³",
        body: "125 mm no cae en un rango de la tabla. Se interpola entre 100 mm (205 kg/m³) y 150 mm (216 kg/m³). El tipo D quita el 8 %.",
        detail:
          "205 + 25/50 × 11 = 210,5 kg/m³. La memoria dice que 210,5 kg/m³ menos 8 % son 193,7 kg/m³.",
      },
      {
        n: "05",
        title: "Relación agua/cemento",
        formula: "a/c = 0,50",
        body: "Por resistencia, para 32,29 MPa, la memoria da 0,508. P1 y S1 piden 0,50, y S1 pide cemento MS. Se adopta el menor. Manda la durabilidad.",
        detail:
          "a/c adoptada = 0,500. La interpolación hasta 0,508 está escrita en K1. Aquí la tabla repite 0,508 por resistencia y 0,50 por durabilidad.",
      },
      {
        n: "06",
        title: "Cemento y aditivo",
        formula: "387,3 kg/m³ · 7,75 sacos",
        body: "La tabla fija el cemento en 387,3 kg/m³ y 7,75 sacos. El aditivo tipo D va al 0,5 % del cemento: 1,94 kg/m³. Su volumen ya va dentro del agua.",
        detail:
          "La memoria no escribe la división 193,7 / 0,50 para K2. Publica 387,3 kg/m³ junto al agua neta de 193,7 kg/m³ y la relación 0,50.",
      },
      gravelStep,
      {
        n: "08",
        title: "Arena y cierre de 1 m³",
        formula: "708,6 kg/m³",
        body: "La arena es el volumen que falta para cerrar 1 m³. La tabla de volúmenes suma 1,0000 m³. La tabla resumen redondea la arena a 709 kg. Esta placa usa 708,6 kg, el cierre de volúmenes.",
        detail:
          "Cemento 0,1313 m³, agua 0,1937 m³, grava 0,3804 m³, aire 0,0200 m³, arena 0,2747 m³. Arena seca 708,6 kg. La memoria no reescribe cada masa dividida por su densidad en K2.",
      },
    ],
    dosage: [
      { material: "Cemento MS", amount: "387,3 kg", note: "7,75 sacos · densidad 2 950 kg/m³" },
      { material: "Agua neta", amount: "193,7 kg", note: "210,5 kg menos el 8 % del aditivo tipo D" },
      { material: "Grava seca", amount: "1 008 kg", note: "b/b₀ = 0,638 · la misma piedra de las cuatro mezclas" },
      { material: "Arena seca", amount: "708,6 kg", note: "0,2747 m³. La tabla resumen dice 709 kg." },
      { material: "Aditivo tipo D", amount: "1,94 kg", note: "Dosis 0,5 % del cemento. El volumen ya está en el agua." },
      { material: "Aire", amount: "2 %", note: "0,0200 m³ · piedra de 19 mm, sin aire incluido" },
    ],
    norms: [
      "ACI PRC-211.1-22 y ACI PRC-304.2, bomba: el agregado no supera un tercio del tubo",
      "NSR-10 C.5.3. Gobierna C.5-1, f'cr = 32,29 MPa",
      "NSR-10 C.3.3.2. Manda 37,5 mm y la grava de 19 mm cumple",
      "NSR-10 C.4, P1 y S1: máximo 0,50. S1 pide cemento MS",
      "NTC 1299:2024, reductor y retardante tipo D",
    ],
  },
  {
    id: "k3",
    code: "K3",
    element: "Columnas",
    lede: "Columna en C1, bombeada, con espaciamiento libre de 60 mm. 35 MPa, 30 ensayos, desviación de 3,0 MPa, asentamiento de 150 mm y aditivo tipo F (15 % de agua, dosis 1,0 %).",
    cement: "427,2",
    cementLine: "kg de cemento · 8,54 sacos · relación a/c 0,430 · cemento GU",
    facts: [
      { label: "f'c", value: "35 MPa" },
      { label: "f'cr", value: "39,02 MPa" },
      { label: "a/c", value: "0,430" },
      { label: "Asentamiento", value: "150 mm" },
      { label: "Exposición", value: "C1" },
      { label: "Cemento", value: "GU" },
      { label: "Desviación", value: "3,0 MPa" },
      { label: "Aire", value: "2 %" },
    ],
    volumes: [
      { name: "Cemento", share: 0.1424, amount: "0,1424 m³", tone: "bg-ink" },
      { name: "Agua", share: 0.1836, amount: "0,1836 m³", tone: "bg-pine" },
      aire,
      grava,
      { name: "Arena", share: 0.2736, amount: "0,2736 m³", tone: "bg-[#c4b7a2]" },
    ],
    volumeNote:
      "La suma cierra en 1,0000 m³. El cemento es GU, densidad 3 000 kg/m³. Grava 2 650 kg/m³ y arena 2 580 kg/m³. La tabla da estos volúmenes y no repite cada cociente de K3.",
    steps: [
      finenessStep,
      {
        n: "02",
        title: "Resistencia de dosificación",
        formula: "f'cr = 39,02 MPa",
        body: "30 ensayos, s = 3,0 MPa, factor 1,00. La tabla da C.5-1 = 39,02 MPa y C.5-2 = 38,49 MPa. Gobierna C.5-1.",
        detail:
          "La memoria no despliega 35 + 1,34 × 3,0 ni 35 + 2,33 × 3,0 − 3,5. Publica los dos resultados y dice que manda C.5-1.",
      },
      {
        n: "03",
        title: "Asentamiento y tamaño máximo",
        formula: "Manda 30 mm",
        body: "El asentamiento especificado es 150 mm. La tabla de columnas llega a 100 mm. El espaciamiento libre es de 60 mm, se bombea y el aditivo es un reductor de alto rango tipo F. La tabla del ACI no contempla ese aditivo. El aire atrapado es 2 %.",
        detail:
          "La tabla da 100 mm por formaleta (500 mm), 45 mm por barras (60 mm), 30 mm por recubrimiento (40 mm) y 41,7 mm por el tubo. Manda 30 mm. La memoria escribe que tres cuartos del recubrimiento de 40 mm son 30 mm, y que 19 mm caben.",
      },
      {
        n: "04",
        title: "Agua de mezclado",
        formula: "183,6 kg/m³",
        body: "A 150 mm la tabla de agua da 216 kg/m³. El tipo F quita el 15 %.",
        detail: "La memoria dice que el agua de 216 kg/m³ baja 15 % por el tipo F y queda en 183,6 kg/m³.",
      },
      {
        n: "05",
        title: "Relación agua/cemento",
        formula: "a/c = 0,430",
        body: "C1 no limita la relación agua/cemento. Para 39,02 MPa la tabla da 0,430. Manda la resistencia. El cemento es de uso general, GU.",
        detail:
          "La tabla de referencia trae 35 MPa con 0,47 y 40 MPa con 0,42. La memoria no muestra la interpolación: publica 0,430.",
      },
      {
        n: "06",
        title: "Cemento y aditivo",
        formula: "427,2 kg/m³ · 8,54 sacos",
        body: "La memoria fija el cemento en 427,2 kg/m³, con GU, y 8,54 sacos. El aditivo tipo F va al 1,0 % del cemento: 4,27 kg/m³. El volumen del aditivo ya va dentro del agua.",
        detail:
          "No escribe la división del agua neta de 183,6 kg/m³ entre 0,430. El resultado publicado es 427,2 kg/m³.",
      },
      gravelStep,
      {
        n: "08",
        title: "Arena y cierre de 1 m³",
        formula: "705,9 kg/m³",
        body: "La arena cierra el metro cúbico. La tabla resumen redondea a 706 kg. Esta placa usa 705,9 kg, el cierre de volúmenes.",
        detail:
          "Cemento 0,1424 m³, agua 0,1836 m³, grava 0,3804 m³, aire 0,0200 m³, arena 0,2736 m³. Suma 1,0000 m³. Arena seca 705,9 kg.",
      },
    ],
    dosage: [
      { material: "Cemento GU", amount: "427,2 kg", note: "8,54 sacos · densidad 3 000 kg/m³" },
      { material: "Agua neta", amount: "183,6 kg", note: "216 kg menos el 15 % del aditivo tipo F" },
      { material: "Grava seca", amount: "1 008 kg", note: "b/b₀ = 0,638 · la misma piedra de las cuatro mezclas" },
      { material: "Arena seca", amount: "705,9 kg", note: "0,2736 m³. La tabla resumen dice 706 kg." },
      { material: "Aditivo tipo F", amount: "4,27 kg", note: "Dosis 1,0 % del cemento. El volumen ya está en el agua." },
      { material: "Aire", amount: "2 %", note: "0,0200 m³ · piedra de 19 mm, sin aire incluido" },
    ],
    norms: [
      "ACI PRC-211.1-22. A 150 mm la tabla de agua da 216 kg/m³",
      "ACI PRC-304.2, un tercio de la tubería de 125 mm son 41,7 mm",
      "NSR-10 C.5.3. Gobierna C.5-1, f'cr = 39,02 MPa. C.5-2 da 38,49 MPa",
      "NSR-10 C.4, categoría C1: no limita la relación agua/cemento",
      "NTC 121:2023, cemento de uso general GU, densidad 3 000 kg/m³",
      "NTC 1299:2024, reductor de alto rango tipo F",
    ],
  },
  {
    id: "k4",
    code: "K4",
    element: "Losas",
    lede: "Losa en C1. La memoria usa torta superior de 60 mm y nervio de 120 mm; el expediente la nombra losa aligerada. 28 MPa, 22 ensayos, s = 3,4 MPa, asentamiento de 125 mm y aditivo tipo D (8 % de agua, dosis 0,5 %).",
    cement: "395,2",
    cementLine: "kg de cemento · 7,90 sacos · relación a/c 0,49 · cemento GU",
    facts: [
      { label: "f'c", value: "28 MPa" },
      { label: "f'cr", value: "32,90 MPa" },
      { label: "a/c", value: "0,49" },
      { label: "Asentamiento", value: "125 mm" },
      { label: "Exposición", value: "C1" },
      { label: "Cemento", value: "GU" },
      { label: "s modificada", value: "3,604 MPa" },
      { label: "Aire", value: "2 %" },
    ],
    volumes: [
      { name: "Cemento", share: 0.1317, amount: "0,1317 m³", tone: "bg-ink" },
      { name: "Agua", share: 0.1937, amount: "0,1937 m³", tone: "bg-pine" },
      aire,
      grava,
      { name: "Arena", share: 0.2742, amount: "0,2742 m³", tone: "bg-[#c4b7a2]" },
    ],
    volumeNote:
      "La suma cierra en 1,0000 m³. El cemento es GU, densidad 3 000 kg/m³. Grava 2 650 kg/m³ y arena 2 580 kg/m³. La tabla da estos volúmenes y no repite cada cociente de K4.",
    steps: [
      finenessStep,
      {
        n: "02",
        title: "Resistencia de dosificación",
        formula: "f'cr = 32,90 MPa",
        body: "K4 tiene 22 ensayos. Entre 20 ensayos (factor 1,08) y 25 (factor 1,03) la norma pide interpolar. La desviación modificada entra en las dos ecuaciones. Gobierna C.5-2, el ensayo individual.",
        detail:
          "Factor = 1,08 + 2/5 × (1,03 − 1,08) = 1,06.  s = 3,4 × 1,06 = 3,604 MPa.  C.5-2: 28 + 2,33 × 3,604 − 3,5 = 32,90 MPa.  C.5-1 figura en la tabla como 32,83 MPa, sin el producto escrito.",
      },
      {
        n: "03",
        title: "Asentamiento y tamaño máximo",
        formula: "Manda 20 mm",
        body: "El asentamiento especificado es 125 mm. La tabla de losas llega a 75 mm. La torta superior tiene 60 mm, se bombea y lleva tipo D. El aire atrapado es 2 %.",
        detail:
          "Un tercio de la torta de 60 mm son 20 mm. Un quinto del nervio de 120 mm son 24 mm. Tres cuartos de las barras de 60 mm son 45 mm. Tres cuartos del recubrimiento de 30 mm son 22,5 mm. Un tercio de la tubería son 41,7 mm. Manda 20 mm. La grava de 19 mm cumple.",
      },
      {
        n: "04",
        title: "Agua de mezclado",
        formula: "193,7 kg/m³",
        body: "El agua de tabla es la misma interpolación de 125 mm que en K2, y el tipo D también quita el 8 %. La tabla asigna a K4 agua de tabla 210,5 kg/m³ y agua neta 193,7 kg/m³.",
        detail: "205 + 25/50 × 11 = 210,5 kg/m³. La frase «210,5 kg/m³ menos 8 % son 193,7 kg/m³» está escrita al explicar K2, con la misma agua y la misma reducción.",
      },
      {
        n: "05",
        title: "Relación agua/cemento",
        formula: "a/c = 0,49",
        body: "C1 no limita la relación. Para 32,90 MPa la tabla da 0,499. Esa relación se redondea hacia abajo a 0,49, y por eso el cemento sube. Manda la resistencia. Cemento GU. En la tabla resumen la relación adoptada figura como 0,490.",
        detail: "La memoria no muestra la interpolación que produce 0,499. Sí escribe el redondeo a 0,49.",
      },
      {
        n: "06",
        title: "Cemento y aditivo",
        formula: "395,2 kg/m³ · 7,90 sacos",
        body: "Con la relación redondeada, la memoria escribe 193,7 / 0,49 = 395,2 kg/m³ de GU y 7,90 sacos. El aditivo tipo D va al 0,5 % del cemento: 1,98 kg/m³.",
        detail:
          "Al comentar un vaciado, la memoria menciona un cemento anterior de K4, 387,8 kg/m³, de antes de redondear la relación. La dosificación adoptada es 395,2 kg/m³. Aquí no se usa 387,8 como dosis de diseño.",
      },
      gravelStep,
      {
        n: "08",
        title: "Arena y cierre de 1 m³",
        formula: "707,5 kg/m³",
        body: "La arena cierra el metro cúbico. La tabla resumen redondea a 707 kg. Esta placa usa 707,5 kg. Más adelante la memoria vuelve a tomar 707,5 kg de arena seca y 1 008,0 kg de grava seca.",
        detail:
          "Cemento 0,1317 m³, agua 0,1937 m³, grava 0,3804 m³, aire 0,0200 m³, arena 0,2742 m³. Suma 1,0000 m³. Arena seca 707,5 kg.",
      },
    ],
    dosage: [
      { material: "Cemento GU", amount: "395,2 kg", note: "7,90 sacos · 193,7 / 0,49. Densidad 3 000 kg/m³" },
      { material: "Agua neta", amount: "193,7 kg", note: "210,5 kg menos el 8 % del aditivo tipo D" },
      { material: "Grava seca", amount: "1 008 kg", note: "b/b₀ = 0,638 · la misma piedra de las cuatro mezclas" },
      { material: "Arena seca", amount: "707,5 kg", note: "0,2742 m³. La tabla resumen dice 707 kg." },
      { material: "Aditivo tipo D", amount: "1,98 kg", note: "Dosis 0,5 % del cemento. El volumen ya está en el agua." },
      { material: "Aire", amount: "2 %", note: "0,0200 m³ · piedra de 19 mm, sin aire incluido" },
    ],
    norms: [
      "ACI PRC-211.1-22. Agua de 125 mm interpolada a 210,5 kg/m³",
      "NSR-10 C.5.3.1.2, factor 1,06 para 22 ensayos. Gobierna C.5-2: 32,90 MPa",
      "NSR-10 C.3.3.2. Manda la torta: 20 mm. La grava de 19 mm cumple",
      "NSR-10 C.4, categoría C1: no limita la relación agua/cemento",
      "NTC 121:2023, cemento GU. NTC 1299:2024, aditivo tipo D",
    ],
  },
] as const

export type MixId = (typeof mixes)[number]["id"]

export const mixNotes = [
  "K1, K2, K3 y K4 están resueltos en la memoria. K1 se recorre con las ocho cuentas. K2, K3 y K4 están en las tablas de la sección 4 y en los párrafos que las acompañan. Donde un producto o una interpolación no aparece, el paso lo dice y no se completa.",
  "La arena de la tabla resumen está redondeada al kilogramo: 713, 709, 706 y 707 kg. El cierre de volúmenes da 712,8, 708,6, 705,9 y 707,5 kg. Cada placa usa el cierre.",
  "La grava se anota 1.008,0 kg/m³, con punto de miles. Es 1 008 kg/m³ en las cuatro mezclas.",
  "Los sacos publicados son 7,71, 7,75, 8,54 y 7,90. La memoria no escribe la masa de cada saco.",
  "Con la humedad de referencia, arena al 4,0 % y grava al 0,5 %, el agua a añadir en la mezcladora es 179,6 kg/m³ en K1, 180,7 en K2, 170,7 en K3 y 180,6 en K4. No es el agua neta de diseño.",
  "El concreto de los pilotes se especifica aparte. La memoria pide no diseñarlo por el ACI PRC-211.1-22. No hay una quinta dosificación en esta página.",
] as const
