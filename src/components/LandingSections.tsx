import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight, BookOpen, CheckCircle2, Clock3, HeartHandshake, Lightbulb,
  MessageCircle, Play, ShieldCheck, Sparkles, Users, Zap, Target, Gamepad2,
  BookMarked, Flame, Handshake, Smartphone, ChevronDown, Quote, Video, LockKeyhole,
} from "lucide-react";
import { landingConfig as config } from "../config/landing";

const checkout = config.checkoutUrl;
const categories = [
  { icon: Users, title: "Quebra-gelo", text: "Comece o encontro com leveza e conexão." },
  { icon: Handshake, title: "Integração", text: "Aproxime quem já se conhece e quem chegou agora." },
  { icon: Sparkles, title: "Descontração", text: "Crie momentos leves e cheios de alegria." },
  { icon: BookMarked, title: "Com a Bíblia", text: "Atividades que conectam diversão e Palavra." },
  { icon: Target, title: "Fé e propósito", text: "Converse sobre escolhas, valores e caminhada." },
  { icon: Lightbulb, title: "Reflexão", text: "Abra espaço para conversas que edificam." },
  { icon: HeartHandshake, title: "Comunhão", text: "Fortaleça vínculos e senso de pertencimento." },
  { icon: Gamepad2, title: "Jogos e desafios", text: "Movimente o grupo com desafios em equipe." },
  { icon: Flame, title: "Momentos de avivamento", text: "Prepare momentos de entrega e busca espiritual." },
];
const painPoints = [
  { icon: Users, title: "Jovens quietos e tímidos", text: "Ninguém quer participar e o clima fica pesado." },
  { icon: Clock3, title: "Falta de tempo", text: "A semana corre e você só lembra de preparar a dinâmica na última hora." },
  { icon: Zap, title: "Improviso", text: "Você acaba repetindo as mesmas atividades ou inventando na hora." },
  { icon: Smartphone, title: "Pouca participação", text: "Os jovens ficam no celular e a interação não acontece." },
  { icon: ShieldCheck, title: "Medo de errar", text: "Insegurança de escolher uma atividade que não funcione." },
];
const faqs = [
  ["O Acervo é digital?", "Sim. Você recebe acesso por e-mail logo após a confirmação do pagamento e pode abrir no celular, tablet ou computador."],
  ["As dinâmicas servem para qualquer culto de jovens?", "Sim. Há opções para diferentes tamanhos de grupo, idades e momentos do culto."],
  ["Preciso ter experiência como líder?", "Não. Cada dinâmica tem passo a passo simples, com objetivo, materiais necessários e tempo estimado."],
  ["Posso usar em pequenos grupos?", "Sim, há dinâmicas para grupos pequenos, células e encontros menores."],
  ["Como recebo o Acervo?", "Por e-mail, imediatamente após a aprovação do pagamento."],
  ["Por quanto tempo terei acesso?", "O acesso é vitalício, com atualizações semanais incluídas."],
  ["É mensalidade?", "Não. O pagamento é único, sem mensalidades ou cobranças recorrentes."],
  ["Quais formas de pagamento?", config.paymentMethods],
  ["Como funciona a garantia?", "Você tem 7 dias para testar. Se não gostar, basta solicitar o reembolso e devolvemos 100% do valor, conforme o Código de Defesa do Consumidor."],
];

function SectionHeading({ eyebrow, title, accent, description }: { eyebrow?: string; title: string; accent?: string; description?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title} {accent && <span>{accent}</span>}</h2>{description && <p>{description}</p>}</div>;
}
function CTA({ children = "Quero acessar agora", className = "" }: { children?: ReactNode; className?: string }) {
  return <a className={`cta-button ${className}`} href={checkout} target="_blank" rel="noreferrer">{children}<ArrowRight size={19} /></a>;
}
function VideoPlayer({ url, label = "Apresentação do Acervo" }: { url: string; label?: string }) {
  const [playing, setPlaying] = useState(false);
  const isPlaceholder = !url || url.includes("COLE_AQUI");
  const youtube = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]+)/);
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (!isPlaceholder && youtube) return <div className="video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${youtube[1]}`} title={label} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div>;
  if (!isPlaceholder && vimeo) return <div className="video-frame"><iframe src={`https://player.vimeo.com/video/${vimeo[1]}`} title={label} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen /></div>;
  if (!isPlaceholder && /\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) return <div className="video-frame"><video controls playsInline preload="metadata" src={url}>{label}</video></div>;
  return <div className="video-frame video-placeholder">
    <div className="video-placeholder-art"><div className="play-orb"><Play fill="currentColor" size={27} /></div><span className="video-label">{label}</span><span className="video-caption">Conheça o Acervo por dentro</span></div>
    {!isPlaceholder ? <a className="video-open" href={url} target="_blank" rel="noreferrer">Assistir apresentação <ArrowRight size={16} /></a> : <span className="video-edit-note">Adicione o link do vídeo em src/config/landing.ts</span>}
  </div>;
}

export function HeroSection() {
  return <section className="hero-section"><div className="container hero-grid"><div className="hero-copy">
    <span className="top-label"><Users size={15} /> Para líderes de jovens</span>
    <h1>Chega de culto de jovens parado: tenha <span>+500 dinâmicas</span> prontas para usar</h1>
    <p className="hero-subtitle">Quebre o gelo, aumente a participação e aproxime os jovens, sem perder horas preparando ou pesquisando no Google.</p>
    <div className="hero-video-mobile"><VideoPlayer url={config.heroVideoUrl} /></div>
    <CTA />
    <div className="trust-row"><span><Zap size={15} /> Acesso imediato</span><i /> <span><CheckCircle2 size={15} /> Pagamento único</span><i /> <span><ShieldCheck size={15} /> 7 dias de garantia</span></div>
  </div><div className="hero-visual"><VideoPlayer url={config.heroVideoUrl} /></div></div></section>;
}
export function PainSection() {
  return <section className="section section-soft"><div className="container"><SectionHeading title="Você já passou por isso no culto de jovens?" description="Organizar um encontro envolvente pode ser um desafio — especialmente quando o tempo é curto." />
    <div className="pain-grid">{painPoints.map(({icon:Icon,title,text})=><article className="pain-card" key={title}><span className="icon-tile"><Icon size={22}/></span><h3>{title}</h3><p>{text}</p></article>)}</div>
    <p className="transition-line">Existe um jeito mais simples de conduzir seus encontros.</p>
  </div></section>;
}
function ProductMockup() {
  return <div className="mockup-stage" aria-label="Representação ilustrativa do Acervo em diferentes dispositivos"><div className="mockup-glow"/><div className="mockup-book"><div className="book-top"><span>ACERVO PARA LÍDERES</span><div className="book-mark"><Users size={25}/></div><strong>+500<br/>DINÂMICAS</strong><small>PARA CULTO DE JOVENS</small><div className="book-line"/></div><div className="book-side"/></div><div className="device-tablet"><div className="device-screen"><div className="screen-kicker">IDEIAS PRONTAS PARA SEU ENCONTRO</div><strong>Conexão que transforma</strong><div className="screen-lines"><i/><i/><i/></div><div className="screen-chips"><b>Quebra-gelo</b><b>Reflexão</b></div></div></div><div className="device-phone"><div className="phone-screen"><span>DINÂMICA #024</span><strong>Quem sou eu?</strong><small>Objetivo • Tempo • Como fazer</small><div className="phone-lines"/></div></div><div className="device-laptop"><div className="laptop-screen"><div className="laptop-bar"/><div className="laptop-content"><b>Escolha uma dinâmica</b><span/><span/><span/></div></div><div className="laptop-base"/></div></div>;
}
export function SolutionSection() {
  return <section className="section"><div className="container"><SectionHeading eyebrow="A solução para seus encontros" title="Conheça o Acervo" accent="+500 Dinâmicas para Culto de Jovens" description="Dinâmicas prontas, organizadas por tema e objetivo, com passo a passo para você escolher e aplicar. Mais clareza na preparação e mais espaço para viver o encontro com os jovens."/>
    <ProductMockup/><div className="category-grid">{categories.map(({icon:Icon,title,text})=><article className="category-card" key={title}><span className="icon-tile"><Icon size={21}/></span><h3>{title}</h3><p>{text}</p></article>)}</div>
    <div className="bonus-block"><SectionHeading eyebrow="E tem mais" title="E você ainda leva" accent="4 bônus" description="Quatro recursos extras para apoiar sua organização e enriquecer cada encontro."/><div className="bonus-grid">{config.bonuses.map((bonus,index)=><article className="bonus-card" key={bonus.title}><div className={`bonus-cover cover-${index+1}`}>{bonus.cover ? <img src={bonus.cover} alt={`Capa de ${bonus.title}`} loading="lazy"/> : <><span>BÔNUS {index+1}</span><BookOpen size={34}/><strong>{bonus.title}</strong></>}</div><div className="bonus-info"><h3>{bonus.title}</h3><p>{bonus.description}</p><span className="bonus-value"><s>R$ {bonus.value}</s> <b>Grátis</b></span></div></article>)}</div></div><div className="center-cta"><CTA /></div>
  </div></section>;
}
export function OfferSection() {
  return <section className="section section-soft" id="oferta"><div className="container"><SectionHeading eyebrow="Oferta especial" title="Tudo isso por um" accent="valor simbólico" description="Um único pagamento para ter o Acervo completo sempre à mão."/>
    <div className="offer-card"><span className="offer-ribbon">Oferta especial</span><div className="offer-mockup"><ProductMockup/></div><div className="offer-price"><span className="old-price">De R$ {config.originalPrice}</span><strong><small>R$</small>{config.price}</strong><span className="one-time">Pagamento único. Sem mensalidade.</span></div>
      <ul className="included-list">{["+500 dinâmicas para culto de jovens",...config.bonuses.map((b,i)=>`Bônus ${i+1}: ${b.title}`),"Atualizações semanais","Acesso imediato e vitalício","Garantia de 7 dias"].map(item=><li key={item}><CheckCircle2 size={18}/>{item}</li>)}</ul>
      <CTA className="offer-cta"/><p className="secure-note"><LockKeyhole size={14}/> Compra segura • Acesso imediato por e-mail</p>
    </div>
  </div></section>;
}
export function TestimonialsSection() {
  return <section className="section"><div className="container"><SectionHeading title="Líderes de jovens que já transformaram seus encontros" description="Veja aqui relatos reais de quem utiliza o Acervo. Substitua os espaços abaixo por depoimentos autorizados."/>
    <div className="testimonial-grid">{config.testimonials.map((item,index)=><article className="testimonial-card" key={index}><div className="testimonial-image">{item.image ? <img src={item.image} alt={`Foto de ${item.role}`} loading="lazy"/> : <div className="image-placeholder"><MessageCircle size={24}/><span>Adicione uma foto autorizada</span></div>}</div><strong>{item.name}</strong><span>{item.role}</span>{item.quote ? <><Quote size={20} className="quote-icon"/><p>“{item.quote}”</p></> : <p className="testimonial-pending">Espaço reservado para um depoimento real.</p>}</article>)}
      <article className="testimonial-card video-testimonial"><div className="testimonial-video"><VideoPlayer url={config.testimonialVideoUrl} label="Vídeo-depoimento" /></div><strong>Vídeo-depoimento</strong><span>Adicione um vídeo real de um líder</span></article>
    </div>
  </div></section>;
}
export function FAQSection() {
  const [open,setOpen] = useState<number | null>(0);
  return <section className="section section-soft"><div className="container faq-container"><SectionHeading title="Perguntas frequentes" description="Tire suas dúvidas antes de começar."/><div className="faq-list">{faqs.map(([question,answer],index)=><div className={`faq-item ${open===index?"is-open":""}`} key={question}><button aria-expanded={open===index} onClick={()=>setOpen(open===index?null:index)}><span>{question}</span><ChevronDown size={19}/></button>{open===index&&<p>{answer}</p>}</div>)}</div></div></section>;
}
export function GuaranteeSection() {
  return <section className="section guarantee-section"><div className="container guarantee-inner"><div className="guarantee-seal"><ShieldCheck size={31}/><strong>7 dias</strong><span>de garantia</span></div><div><h2>Experimente o Acervo com <span>tranquilidade</span></h2><p>Garantia incondicional de 7 dias. Se não gostar por qualquer motivo, devolvemos todo o seu dinheiro, conforme o Código de Defesa do Consumidor. Risco zero para você.</p></div><CTA /></div></section>;
}
export function FooterSection() {
  return <footer className="site-footer"><div className="container"><div className="footer-main"><div className="footer-brand"><span className="brand-icon"><Users size={20}/></span><strong>{config.brand}</strong><p>Mais conexão, participação e propósito em cada encontro.</p></div><div className="footer-links"><a href={config.termsUrl}>Termos de Uso</a><a href={config.privacyUrl}>Política de Privacidade</a><a href={`mailto:${config.contactEmail}`}>Contato</a><a href={config.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a></div></div><div className="legal-copy"><p>Este site não é afiliado ao Facebook, Instagram ou Google. Os resultados podem variar de pessoa para pessoa.</p><p>© {new Date().getFullYear()} {config.brand}. Todos os direitos reservados.</p><p>{config.responsible}</p></div></div></footer>;
}
export function MobileStickyCTA() {
  const [visible,setVisible] = useState(false);
  useEffect(()=>{const onScroll=()=>setVisible(window.scrollY>520);window.addEventListener("scroll",onScroll,{passive:true});onScroll();return()=>window.removeEventListener("scroll",onScroll)},[]);
  return visible ? <div className="mobile-sticky-cta"><CTA/></div> : null;
}
