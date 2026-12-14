import { Link } from "react-router-dom"
import { SalaWalker } from "../components/SalaWalker"
import { articles, checks, essayAuthor, group, methods, rail, stats, variables } from "../data/content"

const kicker = "text-[0.7rem] font-medium uppercase tracking-[0.22em] text-muted"

const HomePage = () => {
  return (
    <>
      <section id="exposicion" className="scroll-mt-16 lg:grid lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12">
        <div className="relative h-[52vh] min-h-[280px] sm:h-[62vh] lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:h-auto lg:min-h-[calc(100svh-4rem)]">
          <img
            src="/photos/cantilever.jpg"
            alt="Edificio de concreto blanco en voladizo, con vanos profundos y cielo despejado"
            className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
          />
          <p className="absolute bottom-4 left-4 rounded-full bg-paper/90 px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.16em] text-ink">
            Concreto visto · referencia visual
          </p>
        </div>
        <div className="flex flex-col justify-between px-5 py-10 sm:px-8 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:px-10 lg:py-14">
          <p className={kicker}>Exposición</p>
          <div className="mt-10 lg:mt-0">
            <h1 className="max-w-[11ch] font-serif text-[clamp(3.6rem,8vw,6.6rem)] leading-[0.86] font-medium tracking-[-0.05em]">
              Del CO₂
              <span className="mt-1 block italic font-normal">al concreto</span>
            </h1>
            <p className="mt-6 max-w-sm text-lg leading-snug text-ink/80">
              Mineralizar para construir con menor huella.
            </p>
          </div>
          <div className="mt-10 flex flex-col gap-6 lg:mt-0">
            <div>
              <p className="max-w-sm text-sm leading-relaxed text-muted">
                Exposición del grupo. El ensayo «Mineralización de <span className="whitespace-nowrap">CO₂</span> en el concreto» es de {essayAuthor}.
              </p>
              <ul className="mt-3 space-y-1">
                {group.map((person) => (
                  <li key={person.name} className="text-sm leading-snug text-ink">
                    {person.name}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/#inyeccion"
                className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
              >
                Entrar a las salas
              </Link>
              <Link
                to="/mezcla"
                className="inline-flex h-11 items-center rounded-full border border-line bg-card px-5 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
              >
                Memoria de mezcla
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-12">
          <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] font-medium tracking-[-0.04em] lg:col-span-5">
            Más que guardar un gas: dejarlo convertido en mineral de la obra.
          </h2>
          <div className="max-w-xl space-y-5 text-[1.05rem] leading-[1.75] text-ink/85 lg:col-span-6 lg:col-start-7">
            <p>
              El concreto es versátil, resistente y relativamente económico. Su aglomerante más usado, el cemento
              Portland, arrastra emisiones de CO₂: una parte sale de la descarbonatación de la caliza al fabricar el
              clínker, y otra del combustible y la energía de los hornos. Bajar esa huella exige actuar en la
              producción del cemento y también en el diseño, la fabricación y el aprovechamiento de los materiales.
            </p>
            <p>
              La mineralización incorpora dióxido de carbono a materiales ricos en calcio y lo transforma en
              carbonatos sólidos, sobre todo carbonato de calcio. El gas deja de almacenarse como gas y queda como
              una fase mineral dentro del material. Puede aplicarse al concreto fresco, a prefabricados, a agregados
              reciclados y a polvos cementicios de residuos.
            </p>
            <p>
              No es una solución automática ni es lo mismo que la carbonatación natural de una estructura en servicio.
              La mineralización controlada se diseña para capturar y para cumplir. La carbonatación no controlada
              puede bajar la alcalinidad del concreto reforzado y favorecer la corrosión del acero si el frente llega
              a las armaduras. El beneficio ambiental va con control de calidad y con verificación de durabilidad.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Galería de referencias" className="border-t border-line py-8">
        <div className="mx-auto max-w-[1440px] overflow-x-auto pb-4 snap-x snap-mandatory scroll-pl-5 sm:scroll-pl-8 lg:scroll-pl-16">
          <div className="flex w-max items-end gap-4 px-5 sm:px-8 lg:px-16">
            {rail.map((photo) => (
              <figure key={photo.src} className="w-[72vw] shrink-0 snap-start sm:w-72">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className={`${photo.height} w-full object-cover`}
                  loading="lazy"
                />
                <figcaption className="mt-3 text-[0.7rem] uppercase tracking-[0.18em] text-muted">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="relative min-h-[78vh]">
        <img
          src="/photos/curves.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/80 via-pine-deep/25 to-pine-deep/10" />
        <figure className="relative flex min-h-[78vh] items-end px-5 py-12 sm:px-10">
          <blockquote className="max-w-4xl">
            <p className="font-serif text-[clamp(1.8rem,4.4vw,3.5rem)] leading-[1.12] font-normal tracking-[-0.03em] text-paper italic">
              «El C-(A-)S-H, principal fase aglomerante del cemento, puede captar entre el 33,43 % y el 35,2 % de CO₂.»
            </p>
            <figcaption className="mt-5 text-sm tracking-wide text-paper/80">Hay, Li y Celik, 2022</figcaption>
          </blockquote>
        </figure>
      </section>

      <section id="salas" className="scroll-mt-16 px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="max-w-2xl">
            <p className={kicker}>Cuatro salas</p>
            <h2 className="mt-4 font-serif text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.95] font-medium tracking-[-0.045em]">
              Tecnologías que ya pueden entrar a la producción
            </h2>
          </div>

          <p className="mt-4 max-w-xl text-ink/75">
            Cuatro salas, una a la vez. Puedes saltar con los botones o seguir con Siguiente.
          </p>
          <SalaWalker />
        </div>
      </section>

      <section className="bg-pine-deep px-5 py-16 text-paper sm:px-8 lg:py-20">
        <div className="mx-auto max-w-[1440px]">
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-paper/60">Dentro del material</p>
          <p className="mt-6 max-w-4xl font-serif text-[clamp(2rem,5vw,4.2rem)] leading-[1.05] italic tracking-[-0.03em]">
            Ca(OH)₂ + CO₂ → CaCO₃ + H₂O
          </p>
          <p className="mt-4 max-w-xl text-paper/75">
            También puede escribirse desde el óxido de calcio: CaO + CO₂ → CaCO₃. En el C-S-H el proceso es más
            complejo: el CO₂ extrae calcio y deja carbonato junto con un gel de sílice más pobre en calcio.
          </p>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "El CO₂ se incorpora", "Dosis controlada en el mezclado o en el curado."],
              ["02", "Se disuelve", "El gas interactúa con la humedad de los poros."],
              ["03", "Reacciona con el calcio", "El calcio está en las fases cementicias."],
              ["04", "Precipita CaCO₃", "El carbonato mineral queda en la matriz."],
            ].map(([step, title, text]) => (
              <li key={step} className="border-t border-paper/20 pt-4">
                <p className="text-xs tracking-[0.18em] text-paper/50">{step}</p>
                <h3 className="mt-3 font-serif text-2xl tracking-[-0.03em]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/75">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className={kicker}>La reacción</p>
            <h2 className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.98] font-medium tracking-[-0.04em]">
              El carbonato ocupa poros. La dosis decide si eso ayuda.
            </h2>
          </div>
          <div className="max-w-xl space-y-5 text-[1.05rem] leading-[1.75] text-ink/85 lg:col-span-6 lg:col-start-7">
            <p>
              El cemento hidratado contiene silicato de calcio hidratado, el C-S-H, responsable de buena parte de la
              resistencia, y portlandita, Ca(OH)₂. Los dos aportan calcio. Hay, Li y Celik describieron calcita,
              vaterita y aragonito, y cambios en las propiedades micromecánicas.
            </p>
            <p>
              En la práctica el CO₂ tiene que llegar a la superficie y difundirse por los poros. Allí se disuelve en
              la humedad, forma especies carbonatadas y reacciona con los iones de calcio. El carbonato precipita y
              puede ocupar parte del espacio poroso. Cuánto avanza depende del calcio, del agua, de la concentración,
              de la temperatura, de la porosidad y del tiempo.
            </p>
            <p>
              No hay una receta única. La precipitación de CaCO₃ puede densificar zonas de la matriz y, en ciertas
              condiciones, mejorar la resistencia inicial, bajar la absorción o modificar la permeabilidad. Si la
              reacción descalcifica de más el C-S-H, altera la fase que da cohesión. La caída del pH importa sobre
              todo en concreto reforzado, porque la alcalinidad protege al acero.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-[1440px]">
          <h3 className="font-serif text-3xl tracking-[-0.03em]">Variables que deciden el resultado</h3>
          <ul className="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {variables.map((item) => (
              <li key={item.name} className="bg-paper p-6">
                <h4 className="font-serif text-2xl tracking-[-0.03em]">{item.name}</h4>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-foam px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className={kicker}>Antes de usarlo en estructura</p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,4vw,3.3rem)] leading-[1] font-medium tracking-[-0.04em]">
              Llegar a una resistencia no alcanza.
            </h2>
            <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-ink/80">
              En una aplicación estructural hay que comprobar, como mínimo, este conjunto. En prefabricados no
              estructurales, las verificaciones se ajustan al uso y a la norma de producto.
            </p>
          </div>
          <ul className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {checks.map((item, index) => (
              <li key={item} className="flex gap-4 border-b border-pine/15 pb-3 text-[1.02rem]">
                <span className="w-8 shrink-0 text-sm text-brass">0{index + 1}</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] items-start gap-12 lg:grid-cols-12">
          <figure className="lg:col-span-5">
            <img
              src="/photos/lab.jpg"
              alt="Investigadora observando una muestra en un microscopio de laboratorio"
              className="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
            <figcaption className="mt-3 text-sm text-muted">
              Referencia de laboratorio. La fenolftaleína muestra profundidad; no pesa el CO₂ fijado.
            </figcaption>
          </figure>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className={kicker}>Cuánto quedó de verdad</p>
            <h2 className="mt-4 font-serif text-[clamp(2.1rem,4vw,3.5rem)] leading-[0.98] font-medium tracking-[-0.04em]">
              El gas que entra no es el gas que se queda.
            </h2>
            <p className="mt-5 text-[1.05rem] leading-[1.75] text-ink/85">
              Parte del CO₂ puede no reaccionar, salir de la cámara o quedarse en el suministro. La cuantificación
              compara el contenido del material antes y después, con muestras representativas. Matschei et al. (2026),
              en el informe de RILEM TC 309-MCP, advierten que la medición es compleja por la heterogeneidad, las
              fases carbonatadas y la interferencia de los agregados. Ye et al. (2024) revisan el grado de
              mineralización.
            </p>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {methods.map((method) => (
                <li key={method.name} className="grid gap-2 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
                  <p className="font-serif text-xl">{method.name}</p>
                  <p className="text-sm leading-relaxed text-ink/75">{method.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 border border-line bg-card px-5 py-5 font-serif text-2xl leading-snug tracking-[-0.03em] sm:text-3xl">
              Eficiencia (%) = (CO₂ mineralizado / CO₂ suministrado) × 100
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Esa eficiencia no es la reducción neta de emisiones. El beneficio climático pide un análisis de ciclo
              de vida: captura, purificación, compresión, transporte, electricidad, operación y vida útil.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <p className={kicker}>Una cifra global, leída con cuidado</p>
          <h2 className="mt-4 max-w-3xl font-serif text-[clamp(2.1rem,4vw,3.6rem)] leading-[1] font-medium tracking-[-0.04em]">
            Los materiales cementicios ya reincorporan CO₂. Dirigir esa capacidad es otra cosa.
          </h2>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((item) => (
              <li key={item.value} className="border-t border-ink pt-4">
                <p className="font-serif text-[clamp(2.4rem,4vw,3.4rem)] leading-none tracking-[-0.04em]">
                  {item.value}
                </p>
                <p className="mt-4 text-sm leading-relaxed">{item.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <img
          src="/photos/coast.jpg"
          alt="Casa blanca de concreto junto a una alberca, con palma y cielo abierto"
          className="h-[52vh] w-full object-cover lg:h-full lg:min-h-[640px]"
          loading="lazy"
        />
        <div className="flex flex-col justify-center bg-card px-5 py-14 sm:px-10 lg:px-14">
          <p className={kicker}>Colombia</p>
          <h2 className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.98] font-medium tracking-[-0.04em]">
            Del laboratorio a la obra, por donde se puede controlar.
          </h2>
          <div className="mt-6 space-y-4 text-[1.05rem] leading-[1.75] text-ink/85">
            <p>
              Una ruta prudente empieza por bloques, adoquines, prefabricados y el tratamiento de agregados
              reciclados. Ahí se ajustan los ciclos y se muestrea por lote. Después, si el desempeño está demostrado,
              se evalúan usos más exigentes.
            </p>
            <p>
              Para columnas, vigas, losas o cimentaciones, el diseño y la aceptación siguen el proyecto y la NSR-10
              con sus modificaciones vigentes. La mineralización no reemplaza los controles de siempre y no autoriza,
              por sí sola, a bajar cemento, cambiar la relación agua/cemento o relajar la durabilidad. La aprobación
              se apoya en ensayos, trazabilidad y evidencia.
            </p>
            <p>
              El ensayo de resistencia a la carbonatación, que estudia durabilidad, no es el ensayo que cuantifica el
              CO₂ incorporado a propósito. Son preguntas vecinas, y no son la misma pregunta.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-12">
          <h2 className="font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.98] font-medium tracking-[-0.04em] lg:col-span-4">
            Lo que queda en pie
          </h2>
          <ol className="grid gap-8 lg:col-span-8 lg:grid-cols-3">
            {[
              "Sirve para fijar parte del CO₂ como carbonato estable y para explorar la microestructura. Las vías concretas son la inyección, el curado de prefabricados, los agregados reciclados y los polvos.",
              "El resultado depende de composición, humedad, temperatura, concentración, porosidad y tiempo. Hay que medir el carbono fijado y mirar resistencia, trabajabilidad y durabilidad.",
              "Es una herramienta más dentro de descarbonizar: menos clínker, mezclas mejor dosificadas, energía más eficiente, material reciclado y desempeño verificado en la vida útil.",
            ].map((text, index) => (
              <li key={text} className="border-t border-line pt-4">
                <p className="text-xs tracking-[0.18em] text-brass">0{index + 1}</p>
                <p className="mt-4 text-[1.02rem] leading-relaxed">{text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="mx-auto mt-12 max-w-[1440px]">
          <Link
            to="/fuentes"
            className="inline-flex h-11 items-center rounded-full border border-ink px-5 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
          >
            Ver la bibliografía
          </Link>
        </div>
      </section>

      <section id="articulos" className="scroll-mt-16 border-t border-line px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className={kicker}>Sala de lectura</p>
              <h2 className="mt-3 font-serif text-[clamp(2.3rem,5vw,4rem)] leading-[0.95] font-medium tracking-[-0.045em]">
                Tres artículos
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              UHPC, madurez en obra y declaraciones ambientales. Textos de Cristina Isabel Díaz Ropero, Ian David
              Padilla Oviedo y Samuel David Ramos Moscote.
            </p>
          </div>
          <ul className="mt-10 grid gap-3 md:grid-cols-3">
            {articles.map((article) => (
              <li key={article.slug}>
                <Link
                  to={`/articulos/${article.slug}`}
                  className="group relative block h-[78vw] min-h-[420px] overflow-hidden md:h-[34rem] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
                >
                  <img
                    src={article.image}
                    alt=""
                    className="h-full w-full object-cover motion-safe:transition motion-safe:duration-700 motion-safe:group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/80 via-pine-deep/15 to-transparent" />
                  <div className="absolute right-0 bottom-0 left-0 p-6 text-paper">
                    <p className="max-w-full text-[0.7rem] leading-snug uppercase tracking-[0.14em] text-paper/70">
                      {article.author}
                    </p>
                    <h3 className="mt-2 font-serif text-[clamp(1.8rem,3vw,2.5rem)] leading-[1.02] tracking-[-0.03em]">
                      {article.title}
                    </h3>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8">
        <Link
          to="/mezcla"
          className="mx-auto grid max-w-[1440px] overflow-hidden bg-ink text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 lg:p-14">
            <p className="text-[0.7rem] uppercase tracking-[0.22em] text-paper/60">
              Memoria de dosificación · K1 a K4
            </p>
            <div className="mt-10">
              <p className="font-serif text-[clamp(3.2rem,7vw,6rem)] leading-none tracking-[-0.05em]">385,4</p>
              <p className="mt-2 text-paper/70">kg de cemento por metro cúbico</p>
            </div>
            <p className="mt-10 max-w-md text-sm leading-relaxed text-paper/75">
              Esta placa es K1: f'c 28 MPa, f'cr 32,29 MPa, a/c 0,50, asentamiento 75 mm, exposición S1 y C1. La
              memoria también trae K2, K3 y K4.
            </p>
          </div>
          <div className="grid grid-cols-2 border-t border-paper/15 lg:col-span-5 lg:border-t-0 lg:border-l">
            {[
              ["Agua", "192,7 kg"],
              ["Grava", "1 008 kg"],
              ["Arena", "712,8 kg"],
              ["Aditivo A", "1,54 kg"],
            ].map(([label, value], index) => (
              <div
                key={label}
                className={[
                  "border-paper/15 p-6 sm:p-8",
                  index % 2 === 0 ? "border-r" : "",
                  index < 2 ? "border-b" : "",
                ].join(" ")}
              >
                <p className="text-xs uppercase tracking-[0.16em] text-paper/50">{label}</p>
                <p className="mt-3 font-serif text-3xl tracking-[-0.03em]">{value}</p>
              </div>
            ))}
          </div>
        </Link>
      </section>
    </>
  )
}

export { HomePage }
