import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { 
  BookOpen, Calculator, Gamepad2, Pencil, Brain, Palette, Printer,
  CheckCircle2, Star, ShieldCheck, Download, Smartphone, HeartHandshake,
  Clock, Baby, X, Zap, Search, Tv, Users, Lightbulb, GraduationCap, Globe
} from "lucide-react";
import { CtaButton } from "@/components/CtaButton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

// --- Data ---

const BASIC_PLAN_URL = "https://pay.kursinha.com/c/69b2eabe405a27cec0c365a0";
const PREMIUM_PLAN_URL = "https://pay.kursinha.com/c/69b2f0e6405a27cec0c365ca";
const POPUP_DISCOUNT_URL = "https://pay.kursinha.com/c/69b2f17c405a27cec0c365d1";

const KIT_CONTENTS = [
  {
    title: "Mais de 2.000 atividades educativas",
    desc: "Material variado para estimular aprendizado, concentração e criatividade nas crianças.",
    icon: BookOpen, color: "text-blue-500", bg: "bg-blue-100"
  },
  {
    title: "Alfabetização e matemática",
    desc: "Atividades simples e práticas para aprender letras, palavras, números e contas.",
    icon: Calculator, color: "text-red-500", bg: "bg-red-100"
  },
  {
    title: "Exercícios de lógica e desenvolvimento",
    desc: "Desafios educativos que estimulam raciocínio, atenção e pensamento.",
    icon: Brain, color: "text-purple-500", bg: "bg-purple-100"
  },
  {
    title: "Jogos e atividades criativas",
    desc: "Desenhos, jogos e tarefas divertidas que fazem a criança aprender brincando.",
    icon: Gamepad2, color: "text-green-500", bg: "bg-green-100"
  },
  {
    title: "Material pronto para usar ou imprimir",
    desc: "Acesse no celular, tablet ou imprima facilmente para a criança usar em casa.",
    icon: Printer, color: "text-indigo-500", bg: "bg-indigo-100"
  },
];

const FOR_WHO = [
  {
    icon: Smartphone,
    color: "text-rose-500",
    bg: "bg-rose-100",
    title: "Seu filho passa muito tempo no celular",
    desc: "e tem dificuldade em se concentrar.",
  },
  {
    icon: Lightbulb,
    color: "text-amber-500",
    bg: "bg-amber-100",
    title: "Você quer estimular o aprendizado",
    desc: "mas não sabe que atividades usar.",
  },
  {
    icon: GraduationCap,
    color: "text-blue-500",
    bg: "bg-blue-100",
    title: "Seu filho perde o interesse",
    desc: "pelas tarefas escolares.",
  },
  {
    icon: Globe,
    color: "text-green-500",
    bg: "bg-green-100",
    title: "Quer atividades educativas",
    desc: "sem perder horas procurando na internet.",
  },
];

const BONUSES = [
  {
    title: "Introdução ao Xadrez para Crianças",
    desc: "Um guia simples para ensinar as crianças a jogar xadrez e desenvolver raciocínio, estratégia e concentração.",
    image: "images/bonus-xadrez.png",
  },
  {
    title: "Guia de Ginástica e Movimento para Crianças",
    desc: "Atividades físicas simples que ajudam a desenvolver coordenação motora, equilíbrio e disciplina.",
    image: "images/bonus-ginastica.png",
  },
  {
    title: "Guia de Rotina Positiva para Crianças",
    desc: "Métodos práticos para ajudar a organizar o dia das crianças com hábitos positivos.",
    image: "images/bonus-rotina.png",
  },
];

const TESTIMONIALS = [
  { name: "Maria Santos", role: "Luanda", text: "Olha, meu filho curtiu mesmo essas atividades. Antes ficava só no celular o dia todo, agora já pede pra fazer os joguinhos do kit. Foi muito bom pra ele.", avatar: "images/testimonial-maria.png" },
  { name: "João Manuel", role: "Benguela", text: "Uso com os miúdos lá na sala e eles gostam bastante. Aprendem brincando mesmo, sem aquela pressão de escola. O material é bem feito.", avatar: "images/testimonial-joao.png" },
  { name: "Ana Paula Costa", role: "Huambo", text: "Aqui em casa foi uma surpresa boa. Já imprimi várias atividades e as crianças ficam ali concentradas, desenhando e resolvendo tudo.", avatar: "images/testimonial-ana.png" },
];

const FAQS = [
  { q: "O material é físico ou digital?", a: "O material é 100% digital. Você recebe acesso para baixar e usar como preferir." },
  { q: "Como recebo?", a: "Após a confirmação do pagamento, você recebe imediatamente um email com o link de acesso seguro." },
  { q: "Posso imprimir?", a: "Sim! Todas as atividades são formatadas e otimizadas para impressão em papel A4 padrão." },
  { q: "Para que idade é indicado?", a: "O material foi desenvolvido por especialistas para crianças entre 3 e 10 anos de idade." },
];

// --- Sections ---

function TopNotificationBar() {
  const today = new Date();
  const day = String(today.getDate()).padStart(2, "0");
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const year = today.getFullYear();
  const dateStr = `${day}/${month}/${year}`;

  return (
    <div className="w-full bg-amber-500 text-white text-center py-2 px-4 flex items-center justify-center shadow-md">
      <span className="text-xs sm:text-sm font-bold tracking-wide">
        ⚠️ Oferta válida apenas hoje – {dateStr}
      </span>
    </div>
  );
}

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

function PricingCountdown() {
  const TWO_HOURS = 2 * 60 * 60;
  const [seconds, setSeconds] = React.useState(() => {
    const saved = sessionStorage.getItem("scarcity_timer");
    if (saved) {
      const { start, total } = JSON.parse(saved);
      const elapsed = Math.floor((Date.now() - start) / 1000);
      return Math.max(0, total - elapsed);
    }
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
    <div className="flex flex-col items-center gap-3 mb-10">
      <p className="text-sm font-semibold text-red-600 uppercase tracking-widest">⏳ Oferta expira em:</p>
      <div className="flex items-center gap-2">
        {[{ label: "Horas", val: h }, { label: "Min", val: m }, { label: "Seg", val: s }].map((item, i) => (
          <React.Fragment key={i}>
            <div className="flex flex-col items-center">
              <span className="bg-red-600 text-white font-black text-2xl sm:text-3xl rounded-xl px-4 py-2 min-w-[3rem] text-center tabular-nums shadow-lg">
                {item.val}
              </span>
              <span className="text-xs text-slate-500 font-semibold mt-1">{item.label}</span>
            </div>
            {i < 2 && <span className="font-black text-2xl text-red-600 mb-5">:</span>}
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
            Acesso imediato
          </div>
          <h1 className="text-[1.6rem] sm:text-5xl lg:text-6xl text-balance leading-tight mb-4 font-extrabold">
            <span className="text-primary">+2.000 atividades educativas</span> para estimular o <span className="text-[#27AE60]">desenvolvimento</span> do seu filho
          </h1>
          <p className="text-base sm:text-2xl font-semibold text-foreground mb-8 text-balance max-w-2xl mx-auto">
            Transforme o tempo de tela do seu filho em aprendizado <span className="text-primary">divertido</span>
          </p>
        </motion.div>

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
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <CtaButton onClick={scrollToPricing} className="animate-pulse-soft w-full sm:w-auto">
              QUERO ACESSAR AGORA
            </CtaButton>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-medium text-slate-600">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-500" /> Acesso imediato</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-500" /> Compra segura</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-500" /> Acesso vitalício</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function WhatYouGet() {
  return (
    <section className="py-20 md:py-32 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl mb-4 font-display font-bold"
          >
            O QUE VOCÊ VAI <span className="text-primary">RECEBER</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {KIT_CONTENTS.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.07 * idx }}
              className="group p-8 rounded-3xl border-2 border-blue-100 bg-white hover:shadow-xl hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center"
            >
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110 shadow-sm", item.bg, item.color)}>
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="font-extrabold text-lg text-slate-800 mb-2">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ForWho() {
  return (
    <section className="py-20 md:py-32 bg-slate-50 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold"
          >
            Este material é para você que…
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {FOR_WHO.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * idx }}
              className="group bg-white p-8 rounded-3xl border-2 border-blue-100 hover:border-primary/30 hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-5 shadow-sm transition-transform group-hover:scale-110", item.bg, item.color)}>
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="font-extrabold text-lg text-slate-800 mb-2">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Solution() {
  return (
    <section className="py-20 md:py-28 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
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
            className="text-3xl md:text-4xl mb-6 font-bold"
          >
            A <span className="text-primary">Solução</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground leading-relaxed"
          >
            O Mega Kit Educacional Infantil reúne <strong>atividades prontas</strong> para usar em casa ou na escola, ajudando as crianças a aprender de forma leve, divertida e longe do excesso de telas.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

function Bonuses() {
  return (
    <section className="py-20 md:py-32 bg-secondary/10 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold mb-4 uppercase leading-snug"
          >
            GARANTA O PLANO <span className="text-secondary">PREMIUM</span> E RECEBA TAMBÉM ESTES{" "}
            <span className="text-primary">3 BÔNUS EXCLUSIVOS</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {BONUSES.map((bonus, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * idx }}
              className="bg-white rounded-[2rem] shadow-lg border-2 border-amber-300 relative overflow-hidden group flex flex-col"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-100 rounded-bl-full -z-10 transition-transform group-hover:scale-110" />
              {bonus.image && (
                <div className="w-full overflow-hidden rounded-t-[2rem]">
                  <img
                    src={`${import.meta.env.BASE_URL}${bonus.image}`}
                    alt={bonus.title}
                    className="w-full h-44 object-cover"
                  />
                </div>
              )}
              <div className="p-8 flex flex-col flex-1">
                {!bonus.image && (
                  <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mb-6 text-yellow-900 shadow-md">
                    <Star className="w-6 h-6 fill-current" />
                  </div>
                )}
                <h3 className="text-xl font-bold mb-3">{bonus.title}</h3>
                <p className="text-muted-foreground">{bonus.desc}</p>
                <div className="mt-6 pt-4 border-t border-border/50 text-sm font-bold text-green-600 uppercase tracking-wider">
                  Presente Exclusivo
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing({ onShowUpsell }: { onShowUpsell: () => void }) {
  const handlePurchasePremium = () => {
    window.open(PREMIUM_PLAN_URL, "_blank");
  };

  return (
    <section id="pricing" className="py-20 md:py-32 bg-slate-50 relative scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-3xl md:text-5xl mb-4 font-display font-bold">
            Escolha o seu plano
          </h2>
          <p className="text-lg text-muted-foreground">
            Acesso vitalício sem mensalidades. Pague apenas uma vez.
          </p>
        </div>

        <PricingCountdown />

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
              <div className="text-4xl font-black font-display text-primary">2.000<span className="text-xl">Kz</span></div>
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
              MAIS VENDIDO
            </div>

            <div className="mb-6 mt-2 text-center">
              <h3 className="text-2xl font-bold text-primary mb-2">Plano Premium</h3>
              <p className="text-muted-foreground">O pacote completo com bônus</p>
            </div>

            <div className="mb-8 text-center">
              <div className="text-base font-semibold text-slate-900 line-through mb-1">18.000Kz</div>
              <div className="text-6xl font-black font-display text-[#27AE60]">5.000<span className="text-3xl">Kz</span></div>
              <p className="text-sm text-muted-foreground mt-1">Incluindo os bônus.</p>
            </div>

            <ul className="space-y-4 mb-8 flex-grow">
              {[
                "+2.000 atividades educativas",
                "Jogos educativos e lógica",
                "Material totalmente imprimível",
                "Acesso digital vitalício",
                "BÔNUS: Introdução ao Xadrez",
                "BÔNUS: Guia de Ginástica e Movimento",
                "BÔNUS: Guia Rotina Positiva"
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

function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl text-center mb-16 font-display font-bold">O que os nossos clientes dizem</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {TESTIMONIALS.map((test, idx) => (
            <div key={idx} className="bg-slate-50 p-8 rounded-3xl border-2 border-blue-400 flex flex-col">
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
  );
}

function Author() {
  return (
    <section className="py-20 md:py-28 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-8"
          >
            Sobre a <span className="text-primary">autora</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl p-8 border-2 border-blue-100 shadow-sm"
          >
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <GraduationCap className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-4">Juliana de Castro</h3>
            <p className="text-slate-600 leading-relaxed text-base">
              Sou Juliana de Castro, pedagoga brasileira, tenho vasta experiência em educação infantil. Minha atuação no Brasil e em Angola me inspirou a criar um método adaptado às realidades dos dois países, capaz de impactar mais de <strong className="text-primary">10.000 crianças</strong> e orientar <strong className="text-[#27AE60]">3.500 famílias</strong>, unindo culturas para uma educação infantil mais humana e eficaz.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Guarantee() {
  const scrollToPricing = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-16 bg-primary text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-6">
          <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center shrink-0">
            <ShieldCheck className="w-12 h-12 text-secondary" />
          </div>
          <div>
            <h2 className="text-3xl font-display font-bold mb-3 text-secondary">Garantia de 7 dias</h2>
            <p className="text-white/90 text-lg mb-6">
              Se você não ficar satisfeito com o material, pode solicitar reembolso dentro de <strong>7 dias</strong>.
            </p>
            <button
              onClick={scrollToPricing}
              className="bg-secondary text-yellow-900 font-black text-base px-8 py-4 rounded-full shadow-lg hover:brightness-110 transition-all duration-200 uppercase tracking-wide"
            >
              QUERO ACESSAR O MEGA KIT
            </button>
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
          <h2 className="text-3xl md:text-4xl text-center mb-12 font-display font-bold">Perguntas Frequentes</h2>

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
    window.open(POPUP_DISCOUNT_URL, "_blank");
  };

  const handleDeclineUpsell = () => {
    setShowUpsell(false);
    window.open(BASIC_PLAN_URL, "_blank");
  };

  return (
    <>
    <TopNotificationBar />
    <ScarcityBanner />
    <div className="min-h-screen font-sans selection:bg-primary/20 selection:text-primary overflow-x-hidden">
      {/* 1 - Hero */}
      <Hero />
      {/* 2 - O que você vai receber */}
      <WhatYouGet />
      {/* 3 - Para quem é */}
      <ForWho />
      {/* 4 - A solução */}
      <Solution />
      {/* 5 - Bônus */}
      <Bonuses />
      {/* 6 - Oferta */}
      <Pricing onShowUpsell={() => setShowUpsell(true)} />
      {/* 7 - Depoimentos */}
      <Testimonials />
      {/* 8 - Sobre a autora */}
      <Author />
      {/* 9 - Garantia */}
      <Guarantee />
      {/* 10 - FAQ */}
      <FAQ />

      {/* Upsell Dialog */}
      <Dialog open={showUpsell} onOpenChange={setShowUpsell}>
        <DialogContent className="sm:max-w-sm rounded-2xl p-0 overflow-hidden border-0 bg-white shadow-2xl">
          <div className="bg-yellow-400 px-6 pt-6 pb-4 text-center">
            <DialogTitle className="text-xl font-black text-yellow-900 mb-1">
              Espere!
            </DialogTitle>
          </div>

          <div className="px-6 py-6">
            <p className="text-slate-700 text-base mb-6 text-center font-medium leading-relaxed">
              Que tal levar o kit completo com todos os bônus por um preço especial? Hoje é só <strong className="text-primary">3.500 Kz</strong>.
            </p>

            <div className="space-y-3">
              <CtaButton onClick={handleAcceptUpsell} className="w-full text-sm shadow-xl" showIcon={false}>
                SIM QUERO O KIT COMPLETO POR 3.000Kz
              </CtaButton>
              <button
                onClick={handleDeclineUpsell}
                className="w-full py-3 text-muted-foreground hover:text-slate-800 text-sm font-medium underline transition-colors"
              >
                Não, quero continuar com o plano básico
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
    </>
  );
}
