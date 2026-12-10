import { useLanguage } from "@/contexts/LanguageContext";
import { identity } from "@/content/portfolio";
import { Brand } from "@/components/SiteHeader";
import Footer from "@/components/Footer";

const copy = {
  br: {
    eyebrow: "Privacidade",
    title: "Política de privacidade",
    intro:
      "Esta página explica, em linguagem simples, o que acontece com as informações quando você visita o portfólio Theeussx ou prepara uma mensagem de contato.",
    updated: "Última atualização: 10 de dezembro de 2026",
    sections: [
      [
        "1. Controlador e contato",
        `O controlador é ${identity.name}. Para dúvidas ou solicitações sobre privacidade, escreva para ${identity.email}.`,
      ],
      [
        "2. Quais dados são tratados",
        "O site não possui cadastro, área logada, banco de dados ou envio de formulário para um servidor. No formulário de orçamento, o navegador pode tratar nome, e-mail e os campos opcionais preenchidos para montar um rascunho de mensagem. Esses dados não são enviados por este site: só chegam ao destinatário se você escolher abrir e enviar o e-mail no seu aplicativo.",
      ],
      [
        "3. Finalidades e bases legais",
        "Essas informações são usadas exclusivamente para preparar um contato solicitado por você e podem ser tratadas para a adoção de providências relacionadas a uma possível contratação, quando aplicável. O envio é uma ação sua no aplicativo de e-mail. O site não atribui consentimento a outras finalidades nem usa os dados do briefing para publicidade.",
      ],
      [
        "4. Compartilhamento e transferências",
        "O site não compartilha os dados do formulário com analytics, publicidade ou outros serviços. Ao enviar a mensagem, o conteúdo passa a ser tratado pelo seu provedor de e-mail e pelo provedor usado pelo destinatário, de acordo com as políticas desses serviços. O portfólio não controla essas operações.",
      ],
      [
        "5. Cookies, armazenamento e analytics",
        "O portfólio não utiliza cookies de publicidade, analytics ou pixels de rastreamento. O tema claro/escuro e o idioma podem ser lembrados no localStorage do seu navegador, apenas para preferência da interface. A recusa ou limpeza desse armazenamento não impede o uso do site.",
      ],
      [
        "6. Retenção e segurança",
        "O site não armazena o conteúdo do formulário em servidor. Rascunhos e mensagens enviados por e-mail ficam sob controle do aplicativo e dos provedores envolvidos. A aplicação utiliza HTTPS quando publicada, política de segurança de conteúdo e cabeçalhos de proteção compatíveis com seus recursos.",
      ],
      [
        "7. Direitos do titular",
        "Você pode solicitar confirmação sobre este tratamento, acesso, correção, eliminação quando aplicável, informação sobre compartilhamento, oposição ou outros direitos previstos no art. 18 da Lei nº 13.709/2018 (LGPD). Para isso, use o e-mail acima e descreva o pedido; informações adicionais podem ser necessárias para evitar atendimento indevido.",
      ],
      [
        "8. ANPD e mudanças",
        "Se entender que seus direitos não foram atendidos, você também pode peticionar à Autoridade Nacional de Proteção de Dados (ANPD). Esta política pode ser atualizada quando o funcionamento do site mudar; a data no início da página indica a versão vigente.",
      ],
    ],
    back: "Voltar ao portfólio",
  },
  en: {
    eyebrow: "Privacy",
    title: "Privacy policy",
    intro:
      "This page explains, in plain language, what happens to information when you visit Theeussx or prepare a contact message.",
    updated: "Last updated: December 10, 2026",
    sections: [
      [
        "1. Controller and contact",
        `The controller is ${identity.name}. For privacy questions or requests, email ${identity.email}.`,
      ],
      [
        "2. Information handled",
        "The site has no account, login area, database, or server-side contact submission. In the quote form, your browser may handle your name, email, and any optional fields you fill in to prepare a message draft. This site does not send those details: they only reach the recipient if you choose to open and send the email in your mail application.",
      ],
      [
        "3. Purposes and legal bases",
        "This information is used only to prepare contact requested by you and, where applicable, to take steps related to a possible engagement. Sending is an action you take in your mail application. The site does not treat the briefing as consent for other purposes or use it for advertising.",
      ],
      [
        "4. Sharing and transfers",
        "The site does not share form data with analytics, advertising, or other services. When you send the message, its contents are handled by your email provider and the recipient's provider under their policies. The portfolio does not control those operations.",
      ],
      [
        "5. Cookies, storage, and analytics",
        "The portfolio does not use advertising cookies, analytics, or tracking pixels. Light/dark theme and language may be remembered in your browser's localStorage only as interface preferences. Clearing or refusing that storage does not prevent use of the site.",
      ],
      [
        "6. Retention and security",
        "The site does not store form contents on a server. Drafts and messages sent by email are controlled by the mail application and providers involved. The published application uses HTTPS, a content security policy, and protective headers compatible with its resources.",
      ],
      [
        "7. Your rights",
        "You may request confirmation about this processing, access, correction, deletion where applicable, information about sharing, objection, or other rights under Article 18 of Brazil's LGPD. Use the email above and describe your request; additional information may be needed to prevent unauthorized requests.",
      ],
      [
        "8. ANPD and changes",
        "If you believe your rights were not addressed, you may also petition Brazil's data protection authority (ANPD). This policy may change when the site changes; the date at the top identifies the current version.",
      ],
    ],
    back: "Back to the portfolio",
  },
} as const;

export default function Privacy() {
  const { language } = useLanguage();
  const content = copy[language];
  return (
    <>
      <header className="privacy-header shell">
        <Brand />
        <a className="link" href="/">
          {content.back}
        </a>
      </header>
      <main className="privacy-page shell" id="conteudo">
        <p className="eyebrow">{content.eyebrow}</p>
        <h1>{content.title}</h1>
        <p className="privacy-intro">{content.intro}</p>
        <p className="privacy-updated">{content.updated}</p>
        <div className="privacy-content">
          {content.sections.map(([heading, text], index) => (
            <section key={heading} aria-labelledby={`privacy-section-${index}`}>
              <h2 id={`privacy-section-${index}`}>{heading}</h2>
              <p>{text}</p>
            </section>
          ))}
        </div>
        <a className="button button-primary" href="/">
          {content.back}
        </a>
      </main>
      <Footer />
    </>
  );
}
