"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldAlert, Wifi, Lock, Smartphone, CheckCircle, ChevronRight } from "lucide-react";

export default function Home() {
  const [password, setPassword] = useState("");
  
  // Lógica simples para testar força da senha
  const checkPasswordStrength = (pass: string) => {
    if (pass.length === 0) return { label: "Digite uma senha", color: "text-zinc-500" };
    if (pass.length < 6) return { label: "Muito Fraca", color: "text-red-500" };
    if (pass.length < 10) return { label: "Razoável", color: "text-yellow-500" };
    if (/[A-Z]/.test(pass) && /[!@#$%^&*]/.test(pass)) return { label: "Forte", color: "text-emerald-400" };
    return { label: "Boa", color: "text-blue-400" };
  };

  const strength = checkPasswordStrength(password);

  // Variantes do Framer Motion para animação suave
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-emerald-500 selection:text-zinc-900">
      
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center min-h-[90vh] px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-900 via-zinc-950 to-zinc-950 -z-10"></div>
        
        <motion.div initial="hidden" animate="visible" variants={fadeIn} className="max-w-3xl z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-emerald-950/50 border border-emerald-500/20 text-emerald-400 text-sm font-medium">
            <ShieldAlert size={16} /> Projeto de Extensão
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-500">
            Sua vida inteira está online. <br className="hidden md:block" /> Você sabe como trancá-la?
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto">
            A cibersegurança não é sobre hackers de capuz verde. É sobre proteger seu WhatsApp, seu banco e sua privacidade no dia a dia.
          </p>
          <a href="#dicas" className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 px-8 py-4 rounded-full font-bold transition-all hover:scale-105">
            Comece a se proteger <ChevronRight size={20} />
          </a>
        </motion.div>
      </section>

      {/* Seção 1: Principais Ameaças */}
      <section id="dicas" className="py-24 px-6 max-w-6xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Onde mora o perigo?</h2>
          <p className="text-zinc-400 max-w-xl mx-auto">Os maiores riscos não são vírus complexos, mas armadilhas simples que exploram a nossa desatenção.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl hover:border-emerald-500/30 transition-colors">
            <Smartphone className="text-emerald-400 mb-4" size={32} />
            <h3 className="text-xl font-bold mb-3">Engenharia Social</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Mensagens urgentes pedindo dinheiro via Pix ou SMS sobre "pacotes retidos". O golpista não hackeia o sistema, ele hackeia a mente do usuário usando o desespero.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl hover:border-emerald-500/30 transition-colors">
            <Wifi className="text-emerald-400 mb-4" size={32} />
            <h3 className="text-xl font-bold mb-3">Wi-Fi Público</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Acessar o app do banco no Wi-Fi do aeroporto ou do café é como deixar a porta de casa aberta. Redes abertas podem ser facilmente interceptadas por terce期的ros.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl hover:border-emerald-500/30 transition-colors">
            <Lock className="text-emerald-400 mb-4" size={32} />
            <h3 className="text-xl font-bold mb-3">Vazamento de Dados</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Usar a mesma senha para o e-mail, redes sociais e lojas online significa que, se um site for invadido, todas as suas contas estarão em risco instantâneo.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Seção 2: Testador de Senhas (Interatividade) */}
      <section className="py-24 px-6 bg-zinc-900 border-y border-zinc-800">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="flex-1">
            <h2 className="text-3xl font-bold mb-4">Sua senha sobrevive a um ataque?</h2>
            <p className="text-zinc-400 mb-6">
              Faça o teste ao lado. Uma senha forte não precisa ser um código alienígena. Frases longas como <code className="text-emerald-400">"GostoDePizzaDeCalabresa!"</code> são muito mais seguras do que <code className="text-emerald-400">"S3nh@1"</code>.
            </p>
            <p className="text-xs text-zinc-500">*Fique tranquilo, o que você digitar aqui não é salvo em nenhum lugar e roda apenas no seu navegador.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="flex-1 w-full bg-zinc-950 p-6 rounded-2xl border border-zinc-800">
            <label className="block text-sm font-medium text-zinc-400 mb-2">Digite uma senha para testar</label>
            <input 
              type="text" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors mb-4"
              placeholder="Ex: MinhaSenhaSuperForte2024!"
            />
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-zinc-300">Nível de Segurança:</span>
              <span className={`font-bold ${strength.color}`}>{strength.label}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Checklist Final (CTA) */}
      <section className="py-24 px-6 max-w-3xl mx-auto text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
          <h2 className="text-3xl font-bold mb-8">Faça isso hoje, demore 5 minutos.</h2>
          
          <div className="flex flex-col gap-4 text-left">
            <div className="flex items-center gap-4 bg-zinc-900 p-4 rounded-xl border border-zinc-800">
              <CheckCircle className="text-emerald-400 flex-shrink-0" />
              <p className="text-zinc-300"><strong>Ative o 2FA (Verificação em Duas Etapas)</strong> no WhatsApp e no seu e-mail principal.</p>
            </div>
            <div className="flex items-center gap-4 bg-zinc-900 p-4 rounded-xl border border-zinc-800">
              <CheckCircle className="text-emerald-400 flex-shrink-0" />
              <p className="text-zinc-300"><strong>Use um Gerenciador de Senhas</strong> (como os nativos da Apple ou Google) para não precisar decorar tudo.</p>
            </div>
            <div className="flex items-center gap-4 bg-zinc-900 p-4 rounded-xl border border-zinc-800">
              <CheckCircle className="text-emerald-400 flex-shrink-0" />
              <p className="text-zinc-300"><strong>Desconfie de urgências.</strong> Nenhum banco vai fechar sua conta em 5 minutos se você não clicar num link.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-zinc-500 text-sm border-t border-zinc-900">
        <p>Projeto de Extensão Acadêmica • Desenvolvido com foco em educação e impacto social.</p>
      </footer>
    </div>
  );
}