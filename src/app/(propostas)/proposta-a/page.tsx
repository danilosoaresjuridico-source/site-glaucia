import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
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

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--a-display", display: "swap" });
const text = Inter({ subsets: ["latin"], variable: "--a-text", display: "swap" });

export const metadata: Metadata = {
  ...proposalMetadata,
  title: { absolute: "Proposta A · Glaucia Soares — Saúde Integrativa" },
  description: proposalDescription,
  openGraph: { title: "Proposta A · Glaucia Soares — Saúde Integrativa", description: proposalDescription, locale: "pt_BR", type: "website" },
  twitter: { card: "summary_large_image", title: "Proposta A · Glaucia Soares — Saúde Integrativa", description: proposalDescription },
};

export default function PropostaA() {
  return (
    <div className={`${display.variable} ${text.variable} ${s.root}`}>
      <header className={s.header}>
        <div className={s.bar}>
          <Link href="/proposta-a" className={s.logo}>
            Glaucia Soares
            <span>Saúde Integrativa</span>
          </Link>
          <nav aria-label="Navegação principal" className={s.nav}>
            <a href="#servicos">Serviços</a>
            <a href="#como-funciona">Como funciona</a>
            <a href="#sobre">Sobre</a>
            <a href="#contato">Contato</a>
          </nav>
          <a className={`${s.btn} ${s.btnSmall}`} href={whatsappBooking} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className={s.icon} />
            Agendar
          </a>
        </div>
      </header>

      <main id="conteudo-principal">
        <section className={s.hero}>
          <div className={s.wrap}>
            <div className={s.heroGrid}>
              <div className={s.heroCopy}>
                <h1 className={s.heroTitle}>
                  O sintoma é o sinal. <span>O cuidado começa pela origem.</span>
                </h1>
                <p className={s.lead}>{heroLead}</p>
                <div className={s.actions}>
                  <a className={s.btn} href={whatsappBooking} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className={s.icon} />
                    Quero agendar minha consulta
                  </a>
                  <a className={s.textLink} href="#como-funciona">Como funciona o atendimento</a>
                </div>
                <ul className={s.creds}>
                  {credentials.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className={s.heroPhoto}>
                <Image
                  src="/images/site/glaucia-poltrona.jpg"
                  alt="Glaucia Soares, terapeuta de Saúde Integrativa, sorrindo"
                  width={1024}
                  height={1536}
                  priority
                  sizes="(max-width: 900px) 92vw, 40vw"
                />
              </div>
            </div>
          </div>
        </section>

        <section className={s.consulta} aria-labelledby="consulta-titulo">
          <div className={s.wrap}>
            <div className={s.consultaCard}>
              <div>
                <p className={s.kicker}>Comece por aqui</p>
                <h2 id="consulta-titulo" className={s.h2}>{consulta.title}</h2>
                <p className={s.body}>{consulta.intro}</p>
                <div className={s.actions}>
                  <a className={s.btn} href={consulta.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className={s.icon} />
                    Agendar minha consulta
                  </a>
                  <Link className={s.textLink} href={`/servicos/${consulta.slug}`}>Ler mais sobre a consulta</Link>
                </div>
              </div>
              <ul className={s.facts}>
                {consulta.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={s.section} id="como-funciona" aria-labelledby="como-titulo">
          <div className={s.wrap}>
            <h2 id="como-titulo" className={s.h2}>Três passos até o seu plano de cuidado</h2>
            <ol className={s.steps}>
              {steps.map((step, index) => (
                <li key={step.title}>
                  <span className={s.stepNum} aria-hidden="true">{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`${s.section} ${s.white}`} id="servicos" aria-labelledby="servicos-titulo">
          <div className={`${s.wrap} ${s.servicesGrid}`}>
            <div className={s.servicesIntro}>
              <h2 id="servicos-titulo" className={s.h2}>Cada desequilíbrio pede um caminho</h2>
              <p className={s.body}>
                Depois da consulta, o seu plano pode reunir estes recursos, na ordem que a avaliação mostrar que o seu organismo precisa.
              </p>
            </div>
            <ol className={s.list}>
              {otherServices.map((service, index) => (
                <li key={service.slug}>
                  <Link href={`/servicos/${service.slug}`} className={s.row}>
                    <span className={s.rowNum}>{String(index + 2).padStart(2, "0")}</span>
                    <span className={s.rowText}>
                      <span className={s.rowTitle}>{service.title}</span>
                      <span className={s.rowDesc}>{service.description}</span>
                    </span>
                    <span className={s.arrow} aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={s.section} id="sobre" aria-labelledby="sobre-titulo">
          <div className={`${s.wrap} ${s.split}`}>
            <div className={s.photoFrame}>
              <Image
                src="/images/site/glaucia-retrato.jpg"
                alt="Retrato de Glaucia Soares em preto e branco"
                width={820}
                height={872}
                sizes="(max-width: 900px) 92vw, 44vw"
              />
            </div>
            <div>
              <h2 id="sobre-titulo" className={s.h2}>Glaucia Soares</h2>
              {about.map((paragraph) => (
                <p key={paragraph} className={s.body}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section className={`${s.section} ${s.white}`} aria-labelledby="pratica-titulo">
          <div className={`${s.wrap} ${s.split} ${s.splitReverse}`}>
            <div className={s.photoFrame}>
              <Image
                src="/images/site/glaucia-equipamento.jpg"
                alt="Glaucia Soares apresentando um equipamento de avaliação biofísica"
                width={864}
                height={1184}
                sizes="(max-width: 900px) 92vw, 40vw"
              />
            </div>
            <div>
              <h2 id="pratica-titulo" className={s.h2}>{practice.title}</h2>
              {practice.paragraphs.map((paragraph) => (
                <p key={paragraph} className={s.body}>{paragraph}</p>
              ))}
              <div className={s.actions}>
                <a className={s.btn} href={whatsappBooking} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className={s.icon} />
                  {practice.cta}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className={s.section} aria-labelledby="kits-titulo">
          <div className={s.wrap}>
            <div className={s.kits}>
              <div>
                <p className={s.kicker}>{kitsIntro.title}</p>
                <h2 id="kits-titulo" className={s.h2}>{kitsIntro.question}</h2>
                <p className={s.body}>{kitsIntro.text}</p>
              </div>
              <Link className={s.btnOutline} href="/kit">Conhecer os kits</Link>
            </div>
            <p className={s.legal}>{legalNotice}</p>
          </div>
        </section>

        <section className={s.contact} id="contato" aria-labelledby="contato-titulo">
          <div className={`${s.wrap} ${s.contactGrid}`}>
            <div>
              <h2 id="contato-titulo" className={s.contactTitle}>Vamos começar pela origem?</h2>
              <a className={s.btnLight} href={whatsappBooking} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className={s.icon} />
                {phone}
              </a>
            </div>
            <dl className={s.contactList}>
              <div>
                <dt>Endereço</dt>
                <dd>
                  <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                    {address.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Horário</dt>
                <dd>{hours}</dd>
              </div>
              <div>
                <dt>Instagram</dt>
                <dd>
                  <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className={s.inline}>
                    <InstagramIcon className={s.icon} />
                    {instagramHandle}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.wrap}>
          <p className={s.footerName}>Glaucia Soares</p>
          <p>Saúde Integrativa · COREN-SP 101464</p>
          <p>São José do Rio Preto/SP</p>
        </div>
      </footer>

      <a className={s.mobileCta} href={whatsappBooking} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon className={s.icon} />
        Agendar pelo WhatsApp
      </a>
    </div>
  );
}
