import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { 
  BookOpen, Calculator, Gamepad2, Pencil, Brain, Palette, Printer,
  CheckCircle2, Star, ShieldCheck, Download, Smartphone, HeartHandshake,
  Clock, Baby, X
} from "lucide-react";
import { CtaButton } from "@/components/CtaButton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

// --- Data ---
const KIT_CONTENTS = [
  { title: "Alfabetização", icon: BookOpen, color: "text-blue-500", bg: "bg-blue-100" },
  { title: "Matemática básica", icon: Calculator, color: "text-red-500", bg: "bg-red-100" },
  { title: "Jogos educativos", icon: Gamepad2, color: "text-green-500", bg: "bg-green-100" },
  { title: "Coordenação motora", icon: Pencil, color: "text-yellow-500", bg: "bg-yellow-100" },
  { title: "Desafios de lógica", icon: Brain, color: "text-purple-500", bg: "bg-purple-100" },
  { title: "Atividades criativas", icon: Palette, color: "text-pink-500", bg: "bg-pink-100" },
  { title: "Pronto para imprimir", icon: Printer, color: "text-indigo-500", bg: "bg-indigo-100" },
];

const BONUSES = [
  { title: "Guia de apoio: Autismo", desc: "Estratégias adaptadas para crianças atípicas." },
  { title: "Rotina Positiva", desc: "Como estruturar o dia a dia da criança com leveza." },
  { title: "Desafios Semanais", desc: "Novas atividades para fazer em família toda semana." },
];

const TESTIMONIALS = [
  { name: "Maria Santos", role: "Luanda", text: "Olha, meu filho curtiu mesmo essas atividades. Antes ficava só no celular o dia todo, agora já pede pra fazer os joguinhos do kit. Foi muito bom pra ele.", avatar: "images/testimonial-maria.png" },
  { name: "João Manuel", role: "Benguela", text: "Uso com os miúdos lá na sala e eles gostam bastante. Aprendem brincando mesmo, sem aquela pressão de escola. O material é bem feito.", avatar: "images/testimonial-joao.png" },
  { name: "Ana Paula Costa", role: "Huambo", text: "Aqui em casa foi uma surpresa boa. Já imprimi várias atividades e as crianças ficam ali concentradas, desenhando e resolvendo tudo.", avatar: null },
];

const FAQS = [
  { q: "O material é físico?", a: "Não. O material é 100% digital. Você recebe acesso para baixar e usar como preferir." },
  { q: "Como recebo o material?", a: "Após a confirmação do pagamento, você recebe imediatamente um email com o link de acesso seguro." },
  { q: "Posso imprimir as atividades?", a: "Sim! Todas as atividades são formatadas e otimizadas para impressão em papel A4 padrão." },
  { q: "Por quanto tempo tenho acesso?", a: "Você terá acesso vitalício. Baixe quando e quantas vezes quiser." },
  { q: "Para qual idade é indicado?", a: "O material foi desenvolvido por especialistas para crianças entre 3 e 10 anos de idade." },
];

// --- Sections ---

function ScarcityBanner() {
  const TWO_HOURS = 2 * 60 * 60;
  const [seconds, setSeconds] = React.useState(() => {
    const saved = sessionStorage.getItem("scarcity_timer");
    if (saved) {
      const { start, total } = JSON.parse(saved);
      const elapsed = Math.floor((Date.now() - start) / 1000);
      return Math.max(0, total - elapsed);
    }
    sessionStorage.setItem("scarcity_timer", JSON.stringify({ start: Date.now(), total: TWO_HOURS }));
    return TWO_HOURS;
  });

  React.useEffect(() => {
    if (seconds <= 0) return;
    const id = setInterval(() => setSeconds(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [seconds]);

  const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");

  return (
    <div className="w-full bg-red-600 text-white text-center py-1.5 px-4 flex items-center justify-center gap-2 shadow-md">
      <span className="text-xs sm:text-sm font-bold tracking-wide uppercase whitespace-nowrap">
        Esta oferta é válida somente hoje!
      </span>
      <div className="flex items-center gap-1">
        {[h, m, s].map((unit, i) => (
          <React.Fragment key={i}>
            <span className="bg-white text-red-600 font-extrabold text-xs sm:text-sm rounded px-1.5 py-0.5 min-w-[1.6rem] text-center tabular-nums">
              {unit}
            </span>
            {i < 2 && <span className="font-bold text-sm leading-none">:</span>}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  const scrollToPricing = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/50 to-white pt-12 pb-16 lg:pt-20 lg:pb-24">
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-secondary/20 text-yellow-700 font-bold mb-6 text-sm">
            <Star className="w-4 h-4 mr-2 fill-current" />
            O kit educativo completo para acelerar o aprendizado do seu filho
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl text-balance leading-tight mb-4 font-extrabold">
            <span className="text-primary">+2.000 atividades educativas</span> para estimular o <span className="text-[#27AE60]">aprendizado</span> do seu filho
          </h1>
          <p className="text-xl sm:text-2xl font-semibold text-foreground mb-8 text-balance max-w-2xl mx-auto">
            Transforme o tempo de tela do seu filho em aprendizado divertido
          </p>
        </motion.div>

        {/* Hero Image — after subheadline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mb-10"
        >
          <img
            src={`${import.meta.env.BASE_URL}images/hero-kit.png`}
            alt="Mega Kit Educacional Infantil"
            className="w-full h-auto mx-auto max-w-3xl drop-shadow-xl"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <CtaButton onClick={scrollToPricing} className="animate-pulse-soft w-full sm:w-auto">
              QUERO ACESSAR AGORA
            </CtaButton>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-medium text-slate-600">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-500" /> Acesso imediato</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-500" /> Compra segura</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-500" /> Vitalício</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="py-20 md:py-32 bg-slate-50 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl mb-6"
          >
            Seu filho passa <span className="text-destructive">muito tempo</span> no celular ou na TV?
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground mb-12"
          >
            O excesso de telas prejudica a concentração, a criatividade e o interesse pelos estudos. Mas aprender pode ser divertido quando as atividades são feitas da forma certa.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {[
            { icon: Clock, title: "Falta de Foco", desc: "Dificuldade em manter a atenção nas tarefas" },
            { icon: Brain, title: "Atraso Criativo", desc: "Menos imaginação por excesso de passividade" },
            { icon: Baby, title: "Irritabilidade", desc: "Mudanças de humor ao tirar o aparelho" },
            { icon: BookOpen, title: "Desinteresse", desc: "Afastamento das atividades escolares" },
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * idx }}
              className="bg-white p-6 rounded-3xl shadow-sm border border-border/50 flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mb-4">
                <item.icon className="w-7 h-7 text-red-500" />
              </div>
              <h3 className="font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SolutionAndContents() {
  return (
    <section className="py-20 md:py-32 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center p-3 bg-blue-50 rounded-2xl mb-6 text-primary"
          >
            <ShieldCheck className="w-8 h-8" />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl mb-6 text-balance"
          >
            Conheça o <span className="text-primary">Mega Kit Educacional</span> Infantil
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Um pacote completo com mais de 2.000 atividades educativas criadas para estimular o desenvolvimento da criança de forma divertida. Tudo pronto para usar no celular, tablet ou imprimir.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {KIT_CONTENTS.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * idx }}
              className="group p-6 rounded-3xl border border-border bg-white hover:shadow-xl hover:border-transparent transition-all duration-300 hover:-translate-y-1"
            >
              <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110", item.bg, item.color)}>
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg">{item.title}</h3>
            </motion.div>
          ))}
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 * 7 }}
            className="p-6 rounded-3xl border-2 border-dashed border-primary/30 bg-blue-50/50 flex flex-col justify-center items-center text-center"
          >
            <div className="text-3xl font-display font-bold text-primary mb-2">+2000</div>
            <p className="font-semibold text-slate-700">Atividades no total</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Bonuses() {
  return (
    <section className="py-20 md:py-32 bg-secondary/10 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl mb-4"
          >
            Bônus <span className="text-secondary">Especiais</span> Incluídos
          </motion.h2>
          <p className="text-muted-foreground text-lg">
            Garantindo hoje o Plano Premium, você leva estes guias exclusivos de presente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {BONUSES.map((bonus, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * idx }}
              className="bg-white p-8 rounded-[2rem] shadow-lg border border-yellow-100 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-100 rounded-bl-full -z-10 transition-transform group-hover:scale-110" />
              <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mb-6 text-yellow-900 shadow-md">
                <Star className="w-6 h-6 fill-current" />
              </div>
              <h3 className="text-xl font-bold mb-3">{bonus.title}</h3>
              <p className="text-muted-foreground">{bonus.desc}</p>
              
              <div className="mt-6 pt-4 border-t border-border/50 text-sm font-bold text-green-600 uppercase tracking-wider">
                Presente Exclusivo
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl text-center mb-16 font-display font-bold">Como você recebe?</h2>
        
        <div className="flex flex-col md:flex-row justify-center items-start md:items-center gap-8 md:gap-4 max-w-5xl mx-auto relative">
          {/* Desktop connecting line */}
          <div className="hidden md:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-slate-100 -z-10" />

          {[
            { icon: HeartHandshake, text: "Faça o pagamento" },
            { icon: CheckCircle2, text: "Receba acesso imediato" },
            { icon: Smartphone, text: "Baixe no celular ou PC" },
            { icon: Printer, text: "Use ou imprima quando quiser" },
          ].map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * idx }}
              className="flex-1 flex flex-row md:flex-col items-center gap-4 text-center w-full"
            >
              <div className="w-20 h-20 bg-white border-4 border-primary/20 rounded-full flex items-center justify-center shadow-lg relative bg-clip-padding">
                <step.icon className="w-8 h-8 text-primary" />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-secondary text-yellow-900 rounded-full flex items-center justify-center font-bold text-sm shadow-sm border-2 border-white">
                  {idx + 1}
                </div>
              </div>
              <p className="font-bold text-lg md:mt-2 text-left md:text-center text-slate-700">{step.text}</p>
            </motion.div>
          ))}
        </div>
        
        <p className="text-center mt-16 text-muted-foreground font-medium bg-slate-50 py-3 px-6 rounded-full inline-block mx-auto max-w-fit flex items-center gap-2">
           <Download className="w-5 h-5 text-primary" /> Conteúdo 100% digital com acesso vitalício.
        </p>
      </div>
    </section>
  );
}

function Pricing({ onShowUpsell }: { onShowUpsell: () => void }) {
  const handlePurchasePremium = () => {
    // Simulated checkout redirect
    alert("Redirecionando para o checkout do Plano Premium...");
  };

  return (
    <section id="pricing" className="py-20 md:py-32 bg-slate-50 relative scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl mb-4 font-display">
            Escolha o seu plano
          </h2>
          <p className="text-lg text-muted-foreground">
            Acesso vitalício sem mensalidades. Pague apenas uma vez.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-center">
          
          {/* Basic Plan */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[2rem] p-8 border border-border shadow-sm flex flex-col h-full"
          >
            <div className="mb-6 text-center">
              <h3 className="text-2xl font-bold text-slate-700 mb-2">Plano Básico</h3>
              <p className="text-muted-foreground">Apenas o essencial</p>
            </div>
            
            <div className="mb-8 text-center">
              <div className="text-4xl font-black font-display text-slate-800">2.000<span className="text-xl">Kz</span></div>
            </div>

            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                <span>Acesso ao Mega Kit Educacional</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                <span>+2.000 atividades educativas</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground/60">
                <X className="w-5 h-5 shrink-0 mt-0.5" />
                <span>Não inclui bônus exclusivos</span>
              </li>
            </ul>

            <CtaButton 
              onClick={onShowUpsell} 
              variant="outline" 
              className="w-full"
              showIcon={false}
            >
              QUERO O KIT BÁSICO
            </CtaButton>
          </motion.div>

          {/* Premium Plan */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[2rem] p-8 border-2 border-primary shadow-xl shadow-primary/10 flex flex-col h-full relative md:scale-105 z-10"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1.5 rounded-full font-bold text-sm tracking-wide shadow-md whitespace-nowrap">
              MAIS ESCOLHIDO
            </div>

            <div className="mb-6 mt-2">
              <h3 className="text-2xl font-bold text-primary mb-2">Plano Premium</h3>
              <p className="text-muted-foreground">O pacote completo com bônus</p>
            </div>
            
            <div className="mb-8">
              <div className="text-5xl font-black font-display text-slate-800">5.000<span className="text-2xl">Kz</span></div>
            </div>

            <ul className="space-y-4 mb-8 flex-grow">
              {[
                "+2.000 atividades educativas",
                "Jogos educativos e lógica",
                "Material totalmente imprimível",
                "Acesso digital vitalício",
                "BÔNUS: Guia apoio Autismo",
                "BÔNUS: Guia Rotina Positiva",
                "BÔNUS: Desafios Semanais"
              ].map((feature, i) => (
                <li key={i} className="flex items-start gap-3 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className={i >= 4 ? "text-primary font-bold" : "text-slate-700"}>{feature}</span>
                </li>
              ))}
            </ul>

            <CtaButton 
              onClick={handlePurchasePremium} 
              className="w-full animate-pulse-soft"
            >
              QUERO O KIT COMPLETO
            </CtaButton>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

function Guarantee() {
  return (
    <section className="py-16 bg-primary text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
          <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center shrink-0">
            <ShieldCheck className="w-12 h-12 text-secondary" />
          </div>
          <div>
            <h2 className="text-3xl font-display font-bold mb-3 text-secondary">Garantia Incondicional de 7 dias</h2>
            <p className="text-white/90 text-lg">
              Seu risco é zero! Se você ou seu filho não gostarem do material, basta enviar um único email dentro de 7 dias e devolveremos 100% do valor. Sem burocracia e sem ressentimentos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl text-center mb-12 font-display">Perguntas Frequentes</h2>
          
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b-border/60 py-2">
                <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary transition-colors">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

// --- Main Page Component ---

export default function LandingPage() {
  const [showUpsell, setShowUpsell] = useState(false);

  const handleAcceptUpsell = () => {
    setShowUpsell(false);
    alert("Redirecionando para checkout do Kit Completo com Desconto (3.500Kz)...");
  };

  const handleDeclineUpsell = () => {
    setShowUpsell(false);
    alert("Redirecionando para checkout do Plano Básico (2.000Kz)...");
  };

  return (
    <>
    <ScarcityBanner />
    <div className="min-h-screen font-sans selection:bg-primary/20 selection:text-primary overflow-x-hidden">
      <Hero />
      <Problem />
      <SolutionAndContents />
      <Bonuses />
      
      {/* Testimonials snippet integrated here for flow */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl text-center mb-16 font-display">O que os pais estão dizendo</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {TESTIMONIALS.map((test, idx) => (
              <div key={idx} className="bg-slate-50 p-8 rounded-3xl border border-border flex flex-col">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="italic text-slate-700 mb-6 flex-1">"{test.text}"</p>
                <div className="flex items-center gap-3 mt-auto">
                  {test.avatar ? (
                    <img
                      src={`${import.meta.env.BASE_URL}${test.avatar}`}
                      alt={test.name}
                      className="w-12 h-12 rounded-full object-cover object-top border-2 border-primary/20 shadow-sm"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg shrink-0">
                      {test.name.charAt(0)}
                    </div>
                  )}
                  <div>
                    <div className="font-bold text-slate-800">{test.name}</div>
                    <div className="text-sm text-muted-foreground">{test.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Steps />
      <Pricing onShowUpsell={() => setShowUpsell(true)} />
      <Guarantee />
      <FAQ />

      <footer className="bg-slate-900 text-slate-400 py-12 text-center border-t border-slate-800">
        <div className="container mx-auto px-4">
          <p className="mb-6 font-display text-2xl text-white font-bold tracking-wider">Mega Kit Educacional</p>
          <p className="mb-8 max-w-md mx-auto">Produto digital educativo. Transformando o aprendizado infantil de forma leve e divertida.</p>
          <CtaButton size="default" onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}>
            GARANTIR MEU ACESSO AGORA
          </CtaButton>
          <p className="mt-12 text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Mega Kit Educacional. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      {/* Upsell Dialog */}
      <Dialog open={showUpsell} onOpenChange={setShowUpsell}>
        <DialogContent className="sm:max-w-md md:max-w-lg rounded-[2rem] p-0 overflow-hidden border-0 bg-white shadow-2xl">
          <div className="bg-yellow-400 p-6 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-32 h-32 bg-white/20 rounded-full blur-xl" />
            <DialogTitle className="text-2xl md:text-3xl font-display font-black text-yellow-900 mb-2">
              Espere! Antes de continuar...
            </DialogTitle>
            <DialogDescription className="text-yellow-900/80 font-medium text-base">
              Temos uma oferta única que não será mostrada novamente.
            </DialogDescription>
          </div>
          
          <div className="p-6 md:p-8">
            <p className="text-slate-700 text-lg mb-6 text-center font-medium text-balance">
              Hoje você pode levar o Mega Kit Educacional com <strong className="text-primary">TODOS os bônus exclusivos</strong> por um preço muito especial.
            </p>
            
            <div className="bg-slate-50 rounded-2xl p-6 border border-border mb-8">
              <div className="flex justify-between items-center border-b border-border pb-4 mb-4">
                <span className="font-bold text-slate-700">Preço Normal (Premium)</span>
                <span className="text-muted-foreground line-through decoration-red-500">5.000Kz</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-primary text-xl">Sua Oferta Agora</span>
                <span className="font-black text-3xl font-display text-primary">3.500Kz</span>
              </div>
            </div>

            <div className="space-y-4">
              <CtaButton onClick={handleAcceptUpsell} className="w-full text-lg shadow-xl" showIcon={false}>
                SIM, QUERO O KIT COMPLETO POR 3.500KZ
              </CtaButton>
              <button 
                onClick={handleDeclineUpsell}
                className="w-full py-3 text-muted-foreground hover:text-slate-800 text-sm font-medium underline transition-colors"
              >
                Não, obrigado. Continuar apenas com o plano básico.
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
    </>
  );
}
