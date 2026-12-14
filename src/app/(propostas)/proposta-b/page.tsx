import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import {
  about,
  address,
  consulta,
  credentials,
  heroLead,
  hours,
  instagramHandle,
  instagramUrl,
  kitsIntro,
  legalNotice,
  mapsUrl,
  otherServices,
  phone,
  practice,
  proposalDescription,
  proposalMetadata,
  steps,
  whatsappBooking,
} from "@/components/proposals/content";
import s from "./page.module.css";

const display = Fraunces({ subsets: ["latin"], axes: ["SOFT", "opsz"], variable: "--b-display", display: "swap" });
const text = Hanken_Grotesk({ subsets: ["latin"], variable: "--b-text", display: "swap" });

export const metadata: Metadata = {
  ...proposalMetadata,
  title: { absolute: "Proposta B · Glaucia Soares — Saúde Integrativa" },
  description: proposalDescription,
  openGraph: { title: "Proposta B · Glaucia Soares — Saúde Integrativa", description: proposalDescription, locale: "pt_BR", type: "website" },
  twitter: { card: "summary_large_image", title: "Proposta B · Glaucia Soares — Saúde Integrativa", description: proposalDescription },
};

export default function PropostaB() {
  return (
    <div className={`${display.variable} ${text.variable} ${s.root}`}>
      <header className={s.header}>
        <Link href="/proposta-b" className={s.logo}>
          Glaucia Soares
        </Link>
        <nav aria-label="Navegação principal" className={s.nav}>
          <a href="#consulta">Consulta</a>
          <a href="#cuidados">Cuidados</a>
          <a href="#glaucia">Glaucia</a>
          <a href="#contato">Contato</a>
        </nav>
        <a className={s.cta} href={whatsappBooking} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon className={s.icon} />
          <span>Agendar</span>
        </a>
      </header>

      <main id="conteudo-principal">
        {/* 1 — Abertura imersiva */}
        <section className={s.hero}>
          <div className={s.heroPhoto}>
            <Image
              src="/images/site/glaucia-poltrona.jpg"
              alt="Glaucia Soares, terapeuta de Saúde Integrativa, sorrindo"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 52vw"
            />
          </div>
          <div className={s.heroCopy}>
            <p className={s.place}>Saúde Integrativa — São José do Rio Preto</p>
            <h1 className={s.heroTitle}>
              <span className={s.titleLine}>O sintoma é o sinal.</span>{" "}
              <span className={s.titleLine}>O cuidado começa pela origem.</span>
            </h1>
            <p className={s.lead}>{heroLead}</p>
            <div className={s.actions}>
              <a className={s.cta} href={whatsappBooking} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className={s.icon} />
                <span>Quero agendar minha consulta</span>
              </a>
              <a className={s.ghost} href="#como-funciona">Como funciona</a>
            </div>
          </div>
        </section>

        {/* 2 — Porta de entrada */}
        <section className={s.consulta} id="consulta" aria-labelledby="consulta-titulo">
          <div className={s.consultaInner}>
            <p className={s.big}>
              60<span>–</span>90
              <small>minutos dedicados só a você</small>
            </p>
            <div>
              <p className={s.mark}>A porta de entrada</p>
              <h2 id="consulta-titulo" className={s.h2}>{consulta.title}</h2>
              <p className={s.body}>{consulta.intro}</p>
              <div className={s.actions}>
                <a className={s.cta} href={consulta.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className={s.icon} />
                  <span>Agendar minha consulta</span>
                </a>
                <Link className={s.ghost} href={`/servicos/${consulta.slug}`}>Ler mais</Link>
              </div>
            </div>
          </div>
        </section>

        {/* 3 — Como funciona */}
        <section className={s.steps} id="como-funciona" aria-labelledby="como-titulo">
          <div className={s.inner}>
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
        <section className={s.index} id="cuidados" aria-labelledby="cuidados-titulo">
          <div className={s.inner}>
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
        <section className={s.about} id="glaucia" aria-labelledby="glaucia-titulo">
          <div className={s.aboutPhoto}>
            <Image
              src="/images/site/glaucia-perfil.jpg"
              alt="Glaucia Soares em retrato de perfil, preto e branco"
              fill
              sizes="(max-width: 900px) 100vw, 45vw"
            />
          </div>
          <div className={s.aboutCopy}>
            <h2 id="glaucia-titulo" className={s.h2}>Glaucia Soares</h2>
            <p className={s.aboutLead}>{about[0]}</p>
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
              <div className={s.actions}>
                <a className={s.cta} href={whatsappBooking} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className={s.icon} />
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
                sizes="(max-width: 900px) 90vw, 36vw"
              />
            </div>
          </div>
        </section>

        {/* 7 — Kits */}
        <section className={s.kits} aria-labelledby="kits-titulo">
          <div className={s.inner}>
            <p className={s.mark}>{kitsIntro.title}</p>
            <h2 id="kits-titulo" className={s.kitsTitle}>{kitsIntro.question}</h2>
            <p className={s.body}>{kitsIntro.text}</p>
            <Link className={s.ghostDark} href="/kit">Conhecer os kits</Link>
          </div>
        </section>

        {/* 8 — Contato */}
        <section className={s.contact} id="contato" aria-labelledby="contato-titulo">
          <div className={s.contactPhoto}>
            <Image
              src="/images/site/glaucia-mesa.jpg"
              alt="Glaucia Soares sorrindo, sentada à mesa do consultório"
              fill
              sizes="(max-width: 900px) 100vw, 45vw"
            />
          </div>
          <div className={`${s.inner} ${s.contactInner}`}>
            <h2 id="contato-titulo" className={s.contactTitle}>Vamos começar pela origem?</h2>
            <a className={s.phone} href={whatsappBooking} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className={s.phoneIcon} />
              {phone}
            </a>
            <div className={s.contactGrid}>
              <div>
                <h3>Endereço</h3>
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                  {address.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </a>
              </div>
              <div>
                <h3>Horário</h3>
                <p>{hours}</p>
              </div>
              <div>
                <h3>Instagram</h3>
                <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className={s.inline}>
                  <InstagramIcon className={s.icon} />
                  {instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.inner}>
          <p className={s.legal}>{legalNotice}</p>
          <div className={s.footerRow}>
            <p className={s.footerName}>Glaucia Soares</p>
            <p>Saúde Integrativa · COREN-SP 101464 · São José do Rio Preto/SP</p>
          </div>
        </div>
      </footer>

      <a className={s.mobileCta} href={whatsappBooking} target="_blank" rel="noopener noreferrer" aria-label="Agendar pelo WhatsApp">
        <WhatsAppIcon className={s.icon} />
        <span>Agendar pelo WhatsApp</span>
      </a>
    </div>
  );
}
