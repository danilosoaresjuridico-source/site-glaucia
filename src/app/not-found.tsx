import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="conteudo-principal" className={styles.page}>
        <div className="container">
          <h1>Esta página não foi encontrada</h1>
          <p>O endereço pode ter mudado ou não fazer parte do site. Você pode voltar ao início ou conhecer a coleção de Kits Frequenciais.</p>
          <div className="actions">
            <Link className="button button-primary" href="/">Voltar ao início</Link>
            <Link className="button button-ghost" href="/kit">Conhecer os kits</Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
