import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { services, type ServiceContent } from "@/content/services";
import styles from "./service-page.module.css";

function withNonBreakingHyphens(text: string) {
  return text.replaceAll("-", "‑");
}

export function ServicePage({ service }: { service: ServiceContent }) {
  const [lead, ...paragraphs] = service.paragraphs;
  const others = services.filter(({ slug }) => slug !== service.slug);

  return (
    <main id="conteudo-principal">
      <header className={styles.hero}>
        <div className={`container ${service.image ? styles.heroWithImage : ""}`}>
          <div>
            <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
              <Link href="/">Início</Link> <span aria-hidden="true">/</span>{" "}
              <Link href="/#servicos">Cuidados</Link> <span aria-hidden="true">/</span>{" "}
              <span aria-current="page">{service.title}</span>
            </nav>
            <h1>{service.title}</h1>
            <p className={styles.lead}>{withNonBreakingHyphens(lead)}</p>
            <div className="actions">
              <a className="button button-primary" href={service.whatsappUrl} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                <span>Agendar pelo WhatsApp</span>
              </a>
            </div>
          </div>
          {service.image ? (
            <Image
              className={styles.image}
              src={service.image.src}
              alt={service.image.alt}
              width={service.image.width}
              height={service.image.height}
              priority
              sizes="(max-width: 960px) 90vw, 42vw"
            />
          ) : null}
        </div>
      </header>

      <article className={`${styles.content} on-light`}>
        <div className={`container ${styles.contentGrid}`}>
          <div className={styles.reading}>
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{withNonBreakingHyphens(paragraph)}</p>
            ))}
          </div>
          <aside className={styles.note} aria-labelledby="antes-de-agendar">
            <h2 id="antes-de-agendar">Antes de agendar</h2>
            <p>{withNonBreakingHyphens(service.note)}</p>
          </aside>
        </div>
      </article>

      <section className={styles.invite} aria-labelledby="convite">
        <div className="container">
          <h2 id="convite">{withNonBreakingHyphens(service.quote)}</h2>
          <div className="actions">
            <a className="button button-primary" href={service.whatsappUrl} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              <span>Quero agendar</span>
            </a>
          </div>
        </div>
      </section>

      <nav className={styles.others} aria-labelledby="outros-cuidados">
        <div className="container">
          <h2 id="outros-cuidados">Outros cuidados</h2>
          <ul>
            {others.map((other) => (
              <li key={other.slug}>
                <Link href={`/servicos/${other.slug}`}>{other.cardTitle ?? other.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </main>
  );
}
