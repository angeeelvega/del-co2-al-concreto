import { dosage, mixFacts, mixSteps, norms, volumes } from "../data/content"

const kicker = "text-[0.7rem] font-medium uppercase tracking-[0.22em] text-muted"

export const MixPage = () => {
  return (
    <article>
      <header className="relative min-h-[58vh]">
        <img
          src="/photos/fresh.jpg"
          alt="Concreto fresco extendido sobre el refuerzo mientras se allana"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/80 via-pine-deep/20 to-transparent" />
        <div className="relative flex min-h-[58vh] flex-col justify-end px-5 py-12 sm:px-10">
          <p className="text-[0.7rem] uppercase tracking-[0.22em] text-paper/70">
            ACI PRC-211.1-22 · NSR-10 · base seca
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2.8rem,7vw,5.4rem)] leading-[0.92] font-medium tracking-[-0.045em] text-paper">
            K1, un metro cúbico
          </h1>
          <p className="mt-4 max-w-lg text-paper/85">
            Cimentación. 28 MPa, 30 ensayos, desviación de 3,2 MPa, asentamiento de 75 mm y aditivo tipo A.
          </p>
        </div>
      </header>

      <section className="px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-[1100px] rounded-[28px] bg-card px-6 py-8 shadow-[0_24px_70px_rgba(22,21,19,0.06)] sm:px-10 sm:py-10">
          <p className={kicker}>Dosificación por m³</p>
          <p className="mt-4 font-serif text-[clamp(4rem,10vw,7rem)] leading-none tracking-[-0.055em]">385,4</p>
          <p className="mt-2 text-muted">kg de cemento · 7,71 sacos de 50 kg · relación a/c 0,50</p>
          <ul className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-6 sm:grid-cols-4">
            {mixFacts.slice(0, 4).map((fact) => (
              <li key={fact.label}>
                <p className="text-xs uppercase tracking-[0.16em] text-muted">{fact.label}</p>
                <p className="mt-1 font-serif text-2xl tracking-[-0.03em]">{fact.value}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 pb-8 sm:px-8">
        <ul className="mx-auto grid max-w-[1100px] grid-cols-2 gap-px bg-line sm:grid-cols-4">
          {mixFacts.slice(4).map((fact) => (
            <li key={fact.label} className="bg-paper px-4 py-4">
              <p className="text-xs uppercase tracking-[0.16em] text-muted">{fact.label}</p>
              <p className="mt-1 font-serif text-2xl">{fact.value}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-5 py-8 sm:px-8">
        <div className="mx-auto max-w-[1100px]">
          <h2 className="font-serif text-3xl tracking-[-0.03em]">El metro cúbico, en volúmenes</h2>
          <div className="mt-6 flex h-14 overflow-hidden rounded-full" aria-hidden="true">
            {volumes.map((part) => (
              <div key={part.name} className={part.tone} style={{ width: `${part.share}%` }} />
            ))}
          </div>
          <ul className="mt-5 grid gap-3 sm:grid-cols-5">
            {volumes.map((part) => (
              <li key={part.name}>
                <p className="text-sm">{part.name}</p>
                <p className="text-sm text-muted">{part.amount}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            La suma cierra en 1,0000 m³. Densidad del cemento 2 950 kg/m³, de la grava 2 650 kg/m³ y de la arena
            2 580 kg/m³, como usa la memoria en el paso 8.
          </p>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-8">
        <div className="mx-auto max-w-[1100px]">
          <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] tracking-[-0.04em]">Ocho pasos</h2>
          <ol className="mt-8 divide-y divide-line border-y border-line">
            {mixSteps.map((step) => (
              <li key={step.n} className="grid gap-4 py-8 lg:grid-cols-12">
                <p className="font-serif text-3xl text-brass lg:col-span-1">{step.n}</p>
                <div className="lg:col-span-6">
                  <h3 className="font-serif text-2xl tracking-[-0.03em] sm:text-3xl">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink/80">{step.body}</p>
                </div>
                <div className="lg:col-span-5">
                  <p className="font-serif text-2xl leading-snug tracking-[-0.03em]">{step.formula}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-5 py-8 sm:px-8">
        <div className="mx-auto max-w-[1100px]">
          <h2 className="font-serif text-3xl tracking-[-0.03em]">Tabla por metro cúbico</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <caption className="sr-only">Dosificación de diseño de K1, en base seca, por metro cúbico</caption>
              <thead>
                <tr className="border-b border-ink text-[0.7rem] uppercase tracking-[0.16em] text-muted">
                  <th scope="col" className="py-3 pr-4 font-medium">
                    Material
                  </th>
                  <th scope="col" className="py-3 pr-4 font-medium">
                    Cantidad
                  </th>
                  <th scope="col" className="py-3 font-medium">
                    De dónde sale
                  </th>
                </tr>
              </thead>
              <tbody>
                {dosage.map((row) => (
                  <tr key={row.material} className="border-b border-line">
                    <th scope="row" className="py-4 pr-4 font-serif text-xl font-medium">
                      {row.material}
                    </th>
                    <td className="py-4 pr-4 tabular-nums">{row.amount}</td>
                    <td className="py-4 text-muted">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="grid gap-px bg-line lg:grid-cols-2">
        <div className="bg-paper px-5 py-12 sm:px-10">
          <h2 className="font-serif text-3xl tracking-[-0.03em]">Normas de esta memoria</h2>
          <ul className="mt-6 space-y-3 text-sm leading-relaxed">
            {norms.map((norm) => (
              <li key={norm} className="border-b border-line pb-3">
                {norm}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-foam px-5 py-12 sm:px-10">
          <h2 className="font-serif text-3xl tracking-[-0.03em]">K2, K3 y K4</h2>
          <p className="mt-5 leading-relaxed text-ink/80">
            La memoria recorre K1 para que el mismo procedimiento se repita en los otros tres concretos. Cambian la
            resistencia, la desviación, el número de ensayos, el asentamiento, el aditivo y la exposición. Esos datos
            no están en esta página, así que aquí solo se publica K1, con los números de su memoria.
          </p>
          <p className="mt-4 leading-relaxed text-ink/80">
            En el paso 8, la masa unitaria de 1,580 y la grava de 1,0080 están en toneladas por metro cúbico en la
            cuenta original. Aquí se escriben como 1 580 kg/m³ y 1 008 kg/m³, que es la misma cantidad.
          </p>
        </div>
      </section>
    </article>
  )
}
