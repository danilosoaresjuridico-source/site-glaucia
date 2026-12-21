import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { JsonLd } from "@/components/seo/json-ld";
import {
  about,
  address,
  addressUnderRenovation,
  consulta,
  credentials,
  heroLead,
  hours,
  kitsIntro,
  mapsUrl,
  otherServices,
  practice,
  steps,
} from "@/content/home";
import { site } from "@/lib/site";
import s from "./page.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Glaucia Soares",
      jobTitle: "Terapeuta de Saúde Integrativa",
      identifier: "COREN-SP 101464",
      url: site.url,
      sameAs: [site.instagram],
    },
    {
      "@type": "ProfessionalService",
      name: "Glaucia Soares — Saúde Integrativa",
      url: site.url,
      telephone: "+55 17 99682-3466",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rua Dr. Presciliano Pinto, 1693",
        addressLocality: "São José do Rio Preto",
        addressRegion: "SP",
        addressCountry: "BR",
      },
    },
  ],
};

export default function HomePage() {
  return (
    <main id="conteudo-principal">
      <JsonLd data={structuredData} />
      {/* 1 — Abertura imersiva */}
      <section className={s.hero}>
        <div className={s.heroPhoto}>
          <Image
            src="/images/site/glaucia-poltrona.jpg"
            alt="Glaucia Soares, terapeuta de Saúde Integrativa, sorrindo"
            fill
            priority
            sizes="(max-width: 960px) 100vw, 52vw"
          />
        </div>
        <div className={s.heroCopy}>
          <p className={s.place}>Saúde Integrativa — São José do Rio Preto</p>
          <h1 className={s.heroTitle}>
            <span className={s.titleLine}>O sintoma é o sinal.</span>{" "}
            <span className={s.titleLine}>O cuidado começa pela origem.</span>
          </h1>
          <p className={s.lead}>{heroLead}</p>
          <div className="actions">
            <a className="button button-primary" href={site.whatsappBooking} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              <span>Quero agendar minha consulta</span>
            </a>
            <a className="button button-ghost" href="#como-funciona">Como funciona</a>
          </div>
        </div>
      </section>

      {/* 2 — Porta de entrada */}
      <section className={s.consulta} id="consulta" aria-labelledby="consulta-titulo">
        <div className={s.consultaInner}>
          <p className={s.big} data-display>
            60<span>–</span>90
            <small>minutos dedicados só a você</small>
          </p>
          <div>
            <p className={s.mark}>A porta de entrada</p>
            <h2 id="consulta-titulo" className={s.h2}>{consulta.title}</h2>
            <p className={s.body}>{consulta.intro}</p>
            <div className="actions">
              <a className="button button-primary" href={consulta.whatsappUrl} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                <span>Agendar minha consulta</span>
              </a>
              <Link className="button button-ghost" href={`/servicos/${consulta.slug}`}>Ler mais</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3 — Como funciona */}
      <section className={`${s.steps} on-light`} id="como-funciona" aria-labelledby="como-titulo">
        <div className="container">
          <h2 id="como-titulo" className={s.h2}>Três passos até o seu plano de cuidado</h2>
          <ol className={s.stepList}>
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className={s.stepNum} aria-hidden="true">{`0${index + 1}`}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4 — Cuidados */}
      <section className={s.index} id="servicos" aria-labelledby="cuidados-titulo">
        <div className="container">
          <div className={s.indexHead}>
            <h2 id="cuidados-titulo" className={s.h2}>Cada desequilíbrio pede um caminho</h2>
            <p className={s.body}>
              Depois da consulta, o seu plano pode reunir estes recursos, na ordem que a avaliação mostrar que o seu organismo precisa.
            </p>
          </div>
          <ul className={s.indexList}>
            {otherServices.map((service) => (
              <li key={service.slug}>
                <Link href={`/servicos/${service.slug}`} className={s.indexRow}>
                  <span className={s.indexKind}>{service.kind}</span>
                  <span className={s.indexTitle}>{service.title}</span>
                  <span className={s.indexDesc}>{service.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 — Glaucia */}
      <section className={`${s.about} on-light`} id="sobre" aria-labelledby="glaucia-titulo">
        <div className={s.aboutPhoto}>
          <Image
            src="/images/site/glaucia-perfil.jpg"
            alt="Glaucia Soares em retrato de perfil, preto e branco"
            fill
            sizes="(max-width: 960px) 100vw, 45vw"
          />
        </div>
        <div className={s.aboutCopy}>
          <h2 id="glaucia-titulo" className={s.h2}>Glaucia Soares</h2>
          <p className={s.aboutLead} data-display>{about[0]}</p>
          <p className={s.body}>{about[1]}</p>
          <ul className={s.creds}>
            {credentials.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6 — Tecnologia */}
      <section className={s.practice} aria-labelledby="pratica-titulo">
        <div className={s.practiceInner}>
          <div>
            <h2 id="pratica-titulo" className={s.h2}>{practice.title}</h2>
            {practice.paragraphs.map((paragraph) => (
              <p key={paragraph} className={s.body}>{paragraph}</p>
            ))}
            <div className="actions">
              <a className="button button-primary" href={site.whatsappBooking} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                <span>{practice.cta}</span>
              </a>
            </div>
          </div>
          <div className={s.practicePhoto}>
            <Image
              src="/images/site/glaucia-retrato.jpg"
              alt="Retrato de Glaucia Soares em preto e branco, com a mão no rosto"
              width={820}
              height={872}
              sizes="(max-width: 960px) 90vw, 36vw"
            />
          </div>
        </div>
      </section>

      {/* 7 — Kits */}
      <section className={`${s.kits} on-light`} aria-labelledby="kits-titulo">
        <div className="container">
          <p className={s.mark}>{kitsIntro.title}</p>
          <h2 id="kits-titulo" className={s.kitsTitle}>{kitsIntro.question}</h2>
          <p className={s.body}>{kitsIntro.text}</p>
          <div className="actions">
            <Link className="button button-ghost" href="/kit">Conhecer os kits</Link>
          </div>
        </div>
      </section>

      {/* 8 — Contato */}
      <section className={s.contact} id="contato" aria-labelledby="contato-titulo">
        <div className={s.contactPhoto}>
          <Image
            src="/images/site/glaucia-mesa.jpg"
            alt="Glaucia Soares sorrindo, sentada à mesa do consultório"
            fill
            sizes="(max-width: 960px) 100vw, 45vw"
          />
        </div>
        <div className={`container ${s.contactInner}`}>
          <h2 id="contato-titulo" className={s.contactTitle}>Vamos começar pela origem?</h2>
          <a className={s.phone} data-contact-link="whatsapp" href={site.whatsappBooking} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className={s.phoneIcon} />
            <span>{site.phone}</span>
          </a>
          <div className={s.contactGrid}>
            <div>
              <h3>Endereço</h3>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                {address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </a>
              <p className={s.renovation}>
                {addressUnderRenovation.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>
            </div>
            <div>
              <h3>Horário</h3>
              <p>{hours}</p>
            </div>
            <div>
              <h3>Instagram</h3>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={s.inline} data-contact-link="instagram">
                <InstagramIcon className={s.icon} />
                <span>{site.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
