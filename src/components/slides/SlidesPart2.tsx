import { Bug, Activity, Layers, Repeat, Clock, ArrowRight, BrainCircuit, Users, Target, CheckCircle2, TrendingUp, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

// Slide 5: Variables
export function Slide5() {
  const data = [
    { icon: Bug, name: "Incidencias", value: "Histórico de fallos", color: "text-red-400" },
    { icon: Layers, name: "Líneas de Código", value: "Volumen (LOC)", color: "text-blue-400" },
    { icon: Activity, name: "Complejidad", value: "Ciclomática / Cognitiva", color: "text-amber-400" },
    { icon: Repeat, name: "Frecuencia", value: "Commits / Cambios", color: "text-emerald-400" },
    { icon: Clock, name: "T. Promedio", value: "Tiempo de corrección", color: "text-purple-400" },
  ];

  return (
    <div className="flex flex-col h-full w-full max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-display font-bold text-slate-100 mb-4">Variables del Caso</h2>
        <p className="text-xl text-slate-400">Conjunto de datos simplificado para el análisis</p>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <div className="w-full glass rounded-2xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-3 bg-white/5 p-6 border-b border-white/10 text-slate-300 font-semibold tracking-wide uppercase text-sm">
             <div className="col-span-1">Variable</div>
             <div className="col-span-2">Descripción / Métrica</div>
          </div>
          <div className="divide-y divide-white/10">
             {data.map((row, i) => (
                <motion.div 
                   key={i}
                   initial={{ opacity: 0, x: -20 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: i * 0.1 }}
                   className="grid grid-cols-3 p-6 items-center hover:bg-white/5 transition-colors"
                >
                   <div className="col-span-1 flex items-center gap-4">
                      <div className={`p-2 rounded-lg bg-white/5 border border-white/10 ${row.color}`}>
                         <row.icon className="w-6 h-6" />
                      </div>
                      <span className="font-medium text-slate-200">{row.name}</span>
                   </div>
                   <div className="col-span-2 text-slate-400">
                      {row.value}
                   </div>
                </motion.div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Slide 6: Construcción
export function Slide6() {
  const steps = [
    { title: "Selección", desc: "de variables predictoras", icon: Target },
    { title: "Definición", desc: "de variable objetivo (Fallo: Sí/No)", icon: Target },
    { title: "Entrenamiento", desc: "del modelo (Machine Learning)", icon: BrainCircuit },
    { title: "Generación", desc: "de predicciones probabilísticas", icon: TrendingUp },
    { title: "Decisiones", desc: "basadas en el riesgo detectado", icon: CheckCircle2 },
  ];

  return (
    <div className="flex flex-col h-full w-full">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-display font-bold text-slate-100 mb-4">Construcción Conceptual del Modelo</h2>
        <p className="text-xl text-slate-400">Flujo de trabajo de Machine Learning</p>
      </div>

      <div className="flex-1 flex flex-col md:flex-row items-center justify-between gap-4 max-w-6xl mx-auto w-full relative">
         <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-800 -translate-y-1/2 hidden md:block z-0" />
         
         {steps.map((step, idx) => (
            <motion.div 
               key={idx}
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: idx * 0.15 }}
               className="relative z-10 flex flex-col items-center flex-1"
            >
               <div className="w-20 h-20 rounded-2xl glass border-t-2 border-brand-400 flex items-center justify-center shrink-0 mb-6 shadow-[0_0_20px_rgba(34,211,238,0.2)]">
                  <step.icon className="w-8 h-8 text-brand-400" />
               </div>
               <div className="text-center px-2">
                  <div className="text-sm text-brand-500 font-mono font-bold mb-2">PASO {idx + 1}</div>
                  <h3 className="text-lg font-bold text-slate-200 mb-1">{step.title}</h3>
                  <p className="text-sm text-slate-400 leading-tight">{step.desc}</p>
               </div>
            </motion.div>
         ))}
      </div>
    </div>
  );
}

// Slide 7: Actividad Colaborativa
export function Slide7() {
  return (
    <div className="flex flex-col h-full w-full max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-12">
        <Users className="w-10 h-10 text-indigo-400" />
        <h2 className="text-4xl font-display font-bold text-slate-100">Actividad Colaborativa</h2>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-5 gap-8">
         <div className="md:col-span-3 space-y-6">
            <h3 className="text-2xl font-light text-slate-300 mb-6 border-b border-slate-700 pb-4">Instrucciones para el equipo:</h3>
            
            {[
               "Analizar las variables provistas en el conjunto de datos.",
               "Identificar los factores críticos de éxito para la predicción.",
               "Diseñar una propuesta básica de modelo predictivo.",
               "Justificar la selección de variables y el enfoque."
            ].map((instruction, i) => (
               <motion.div 
                  key={i}
                  initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i*0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl glass"
               >
                  <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold shrink-0">
                     {i + 1}
                  </div>
                  <p className="text-lg text-slate-200 pt-1">{instruction}</p>
               </motion.div>
            ))}
         </div>
         
         <div className="md:col-span-2 glass border-2 border-dashed border-indigo-500/30 rounded-3xl flex flex-col items-center justify-center p-8 text-center min-h-[300px]">
            <BrainCircuit className="w-16 h-16 text-indigo-500/50 mb-6" />
            <h4 className="text-xl font-bold text-indigo-200 mb-2">Espacio de Trabajo</h4>
            <p className="text-indigo-200/60 text-sm">Discutan y plasmen su modelo conceptual aquí.</p>
         </div>
      </div>
    </div>
  );
}

// Slide 8: Resultados
export function Slide8() {
  const competencies = [
    { name: "Pensamiento analítico", val: 90 },
    { name: "Resolución de problemas", val: 85 },
    { name: "Ciencia de datos", val: 80 },
    { name: "IA Aplicada", val: 95 },
    { name: "Decisiones basadas en evidencia", val: 85 },
  ];

  return (
    <div className="flex flex-col h-full w-full max-w-5xl mx-auto items-center justify-center">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-display font-bold text-slate-100 mb-4">Competencias Desarrolladas</h2>
        <p className="text-xl text-slate-400">Resultados esperados de la sesión</p>
      </div>

      {/* Horizontal Bar Chart Infographic */}
      <div className="w-full max-w-3xl space-y-8">
         {competencies.map((comp, i) => (
            <motion.div key={i} className="space-y-2">
               <div className="flex justify-between text-sm font-medium">
                  <span className="text-slate-200 uppercase tracking-widest">{comp.name}</span>
               </div>
               <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                     initial={{ width: 0 }}
                     whileInView={{ width: `${comp.val}%` }}
                     viewport={{ once: true }}
                     transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                     className="h-full bg-gradient-to-r from-brand-600 to-emerald-400 rounded-full"
                  />
               </div>
            </motion.div>
         ))}
      </div>
    </div>
  );
}
