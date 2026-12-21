import Image from "next/image";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { legalNotice } from "@/content/home";
import { site } from "@/lib/site";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  return (
    <>
      <footer className={styles.footer}>
        <div className="container">
          <p className={styles.legal}>{legalNotice}</p>
          <div className={styles.row}>
            <Image
              className={styles.logo}
              src="/images/marca/logo-glaucia-aurora.png"
              alt="Gláucia Soares, terapeuta integrativa"
              width={1142}
              height={880}
            />
            <p>
              Saúde Integrativa · <span className="no-break">COREN-SP 101464</span> · São José do Rio Preto/SP
            </p>
          </div>
        </div>
      </footer>
      {/* No celular o WhatsApp fica sempre à mão; no computador, o botão está no cabeçalho fixo. */}
      <div className={styles.mobileCta}>
        <a className="button button-primary" href={site.whatsappBooking} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          <span>Agendar pelo WhatsApp</span>
        </a>
      </div>
    </>
  );
}
