import { Link, useParams } from "react-router-dom"
import { articles, type Block } from "../data/content"

const kicker = "text-[0.7rem] font-medium uppercase tracking-[0.22em] text-muted"

const renderBlock = (block: Block, index: number) => {
  if (block.type === "h") {
    return (
      <h2 key={index} className="pt-6 font-serif text-3xl tracking-[-0.03em] sm:text-4xl">
        {block.text}
      </h2>
    )
  }

  if (block.type === "list") {
    return (
      <ul key={index} className="space-y-2 border-l border-line pl-5">
        {block.items.map((item) => (
          <li key={item} className="leading-relaxed text-ink/85">
            {item}
          </li>
        ))}
      </ul>
    )
  }

  if (block.type === "quote") {
    return (
      <blockquote
        key={index}
        className="border-l-2 border-pine pl-5 font-serif text-2xl leading-snug tracking-[-0.03em] italic"
      >
        {block.text}
      </blockquote>
    )
  }

  if (block.type === "split") {
    return (
      <div key={index} className="grid gap-4 sm:grid-cols-2">
        {[block.left, block.right].map((column) => (
          <div key={column.heading} className="bg-foam p-5">
            <h3 className="font-serif text-2xl tracking-[-0.03em]">{column.heading}</h3>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed">
              {column.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    )
  }

  return (
    <p key={index} className="text-[1.05rem] leading-[1.8] text-ink/88">
      {block.text}
    </p>
  )
}

export const ArticlePage = () => {
  const { slug } = useParams()
  const article = articles.find((item) => item.slug === slug)
  const others = articles.filter((item) => item.slug !== slug)

  if (!article) {
    return (
      <section className="px-5 py-24 sm:px-8">
        <p className={kicker}>Artículo</p>
        <h1 className="mt-4 font-serif text-5xl tracking-[-0.04em]">Esta sala no está en la exposición.</h1>
        <Link
          to="/#articulos"
          className="mt-8 inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm text-paper"
        >
          Volver a los artículos
        </Link>
      </section>
    )
  }

  return (
    <article>
      <header className="relative min-h-[70vh]">
        <img src={article.image} alt={article.alt} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/85 via-pine-deep/30 to-pine-deep/10" />
        <div className="relative flex min-h-[70vh] flex-col justify-end px-5 py-12 sm:px-10">
          <Link
            to="/#articulos"
            className="mb-8 w-fit text-sm text-paper/80 underline decoration-paper/40 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
          >
            Artículos
          </Link>
          <p className="max-w-xl text-[0.7rem] leading-relaxed uppercase tracking-[0.16em] text-paper/70">
            {article.author}
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-[clamp(2.8rem,7vw,5.6rem)] leading-[0.92] font-medium tracking-[-0.045em] text-paper">
            {article.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-snug text-paper/85">{article.lede}</p>
        </div>
      </header>
      <p className="px-5 py-4 text-sm text-muted sm:px-10">{article.caption}</p>
      <div className="mx-auto flex max-w-3xl flex-col gap-6 px-5 py-12 sm:px-8 sm:py-16">
        {article.blocks.map((block, index) => renderBlock(block, index))}
      </div>
      <aside className="border-t border-line px-5 py-14 sm:px-8">
        <div className="mx-auto grid max-w-[1440px] gap-6 md:grid-cols-2">
          {others.map((item) => (
            <Link
              key={item.slug}
              to={`/articulos/${item.slug}`}
              className="group grid grid-cols-[8rem_1fr] gap-4 border border-line bg-card p-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine sm:grid-cols-[11rem_1fr]"
            >
              <img src={item.image} alt="" className="h-28 w-full object-cover sm:h-32" />
              <div className="flex min-w-0 flex-col justify-center pr-3">
                <p className={`${kicker} leading-snug`}>{item.author}</p>
                <p className="mt-2 font-serif text-2xl leading-tight tracking-[-0.03em] group-hover:italic">
                  {item.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </aside>
    </article>
  )
}
