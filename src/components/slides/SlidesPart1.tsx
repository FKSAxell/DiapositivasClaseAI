import { BrainCircuit, Code, Database, LineChart, HelpCircle, Target, TrendingUp, GitBranch, History } from 'lucide-react';
import { motion } from 'motion/react';

// Slide 1: Portada
export function Slide1() {
  return (
    <div className="flex flex-col h-full items-center justify-center text-center space-y-12">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 }}
        className="flex gap-6 mb-4"
      >
        <div className="p-4 glass rounded-xl border-l-2 border-brand-400"><BrainCircuit className="w-12 h-12 text-brand-400" /></div>
        <div className="p-4 glass rounded-xl border-l-2 border-blue-500"><Database className="w-12 h-12 text-blue-400" /></div>
        <div className="p-4 glass rounded-xl border-l-2 border-indigo-500"><Code className="w-12 h-12 text-indigo-400" /></div>
        <div className="p-4 glass rounded-xl border-l-2 border-purple-500"><LineChart className="w-12 h-12 text-purple-400" /></div>
      </motion.div>

      <div className="space-y-6">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight tracking-tight">
          Aprendizaje Automático para la <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            Predicción de Fallos en Software
          </span>
        </h1>
        <p className="text-2xl text-slate-400 font-light">Simulación de clase basada en competencias</p>
      </div>

      <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl opacity-80 text-sm font-mono tracking-widest uppercase">
        <div className="flex flex-col items-center gap-2 text-brand-300">
           <div className="h-px w-8 bg-brand-500/50" />
           Inteligencia artificial
        </div>
        <div className="flex flex-col items-center gap-2 text-indigo-300">
           <div className="h-px w-8 bg-indigo-500/50" />
           Machine Learning
        </div>
        <div className="flex flex-col items-center gap-2 text-emerald-300">
           <div className="h-px w-8 bg-emerald-500/50" />
           Ciencia de datos
        </div>
        <div className="flex flex-col items-center gap-2 text-fuchsia-300">
           <div className="h-px w-8 bg-fuchsia-500/50" />
           Desarrollo de software
        </div>
      </div>
    </div>
  );
}

// Slide 2: Situación problemática
export function Slide2() {
  return (
    <div className="flex flex-col h-full justify-center space-y-12 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-4">
        <HelpCircle className="w-10 h-10 text-amber-500" />
        <h2 className="text-4xl font-display font-bold text-slate-100">Situación Problemática</h2>
      </div>

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative glass border-l-4 border-amber-500 p-8 md:p-12 rounded-r-2xl"
      >
        <p className="text-2xl md:text-3xl leading-relaxed text-slate-200 font-light">
          "Una empresa de software recibe miles de reportes de errores cada semana y necesita anticipar <strong className="text-amber-400 font-semibold">qué módulos presentan mayor probabilidad de fallar</strong> para optimizar recursos y reducir costos."
        </p>
      </motion.div>

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="flex justify-center pt-8"
      >
        <div className="glass border-t border-white/10 rounded-full px-8 py-4 inline-flex items-center gap-4 shadow-xl shadow-brand-900/20">
          <BrainCircuit className="w-6 h-6 text-brand-400" />
          <p className="text-xl font-medium text-brand-100">
            ¿Cómo pueden los datos históricos ayudarnos a predecir errores futuros?
          </p>
        </div>
      </motion.div>
    </div>
  );
}

// Slide 3: Objetivos de aprendizaje
export function Slide3() {
  const objectives = [
    { title: "Identificar", desc: "variables relevantes para construir modelos predictivos.", icon: Target, color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20" },
    { title: "Analizar", desc: "datos relacionados con la calidad del software.", icon: LineChart, color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20" },
    { title: "Diseñar", desc: "una propuesta básica de modelo predictivo.", icon: Code, color: "text-fuchsia-400", bg: "bg-fuchsia-400/10", border: "border-fuchsia-400/20" },
    { title: "Interpretar", desc: "resultados para la toma de decisiones.", icon: TrendingUp, color: "text-amber-400", bg: "bg-amber-400/10", border: "border-amber-400/20" },
  ];

  return (
    <div className="flex flex-col h-full space-y-12">
      <div className="text-center">
        <h2 className="text-4xl font-display font-bold text-slate-100 mb-4">Competencias a Desarrollar</h2>
        <p className="text-xl text-slate-400">Objetivos de la sesión interactiva</p>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 items-center place-content-center max-w-5xl mx-auto w-full">
        {objectives.map((obj, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.15 }}
            className={`flex items-start gap-6 p-6 rounded-2xl glass ${obj.border}`}
          >
            <div className={`p-4 rounded-xl bg-slate-900/50 shadow-inner ${obj.color}`}>
              <obj.icon className="w-8 h-8" />
            </div>
            <div>
              <h3 className={`text-2xl font-bold mb-2 ${obj.color}`}>{obj.title}</h3>
              <p className="text-lg text-slate-300 leading-relaxed">{obj.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Slide 4: Fundamentos
export function Slide4() {
  return (
    <div className="flex flex-col h-full">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-display font-bold text-slate-100 mb-4">Fundamentos del Análisis Predictivo</h2>
        <p className="text-xl text-slate-400">La evolución de los datos hacia el futuro</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 flex-1 justify-center items-center">
        {/* Left Column - Definitions */}
        <div className="w-full lg:w-1/2 space-y-6">
          <div className="glass p-6 rounded-2xl">
            <h3 className="text-xl font-bold text-brand-400 mb-3 flex items-center gap-2"><History className="w-5 h-5"/> Análisis Predictivo</h3>
            <p className="text-slate-300">Uso de datos, algoritmos estadísticos y técnicas de aprendizaje automático para identificar la probabilidad de resultados futuros basándose en datos históricos.</p>
          </div>
          <div className="glass p-6 rounded-2xl">
            <h3 className="text-xl font-bold text-indigo-400 mb-3 flex items-center gap-2"><BrainCircuit className="w-5 h-5"/> Machine Learning</h3>
            <p className="text-slate-300">Rama de la IA que permite que los sistemas aprendan y mejoren a partir de la experiencia (datos) sin ser programados explícitamente para esa tarea.</p>
          </div>
        </div>

        {/* Right Column - Comparison Timeline */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative">
           <div className="absolute left-[39px] top-4 bottom-4 w-1 bg-slate-700 rounded-full" />
           
           <div className="space-y-12 w-full relative z-10">
              <div className="flex items-center gap-8">
                 <div className="w-16 h-16 rounded-full glass border-2 border-slate-500 flex items-center justify-center shrink-0 z-10">
                    <History className="w-6 h-6 text-slate-400" />
                 </div>
                 <div>
                    <h4 className="text-xl font-bold text-slate-300">Análisis Descriptivo</h4>
                    <p className="text-slate-400 line-clamp-2">¿Qué pasó y por qué? (Reportes pasados)</p>
                 </div>
              </div>

              <div className="flex items-center gap-8">
                 <div className="w-16 h-16 rounded-full glass active-tab border-l-0 border-4 !border-brand-400 flex items-center justify-center shrink-0 z-10">
                    <Target className="w-6 h-6 text-brand-400" />
                 </div>
                 <div>
                    <h4 className="text-xl font-bold text-brand-300">Análisis Predictivo</h4>
                    <p className="text-brand-100/70">¿Qué pasará? (Probabilidad de fallo)</p>
                 </div>
              </div>

              <div className="flex items-center gap-8">
                 <div className="w-16 h-16 rounded-full glass border-2 border-indigo-500 flex items-center justify-center shrink-0 z-10">
                    <GitBranch className="w-6 h-6 text-indigo-400" />
                 </div>
                 <div>
                    <h4 className="text-xl font-bold text-indigo-300">Análisis Prescriptivo</h4>
                    <p className="text-indigo-100/70">¿Qué debemos hacer? (Automatización)</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
