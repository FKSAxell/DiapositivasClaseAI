import { ShieldAlert, AlertTriangle, Scale, Brain, Lightbulb, CheckCircle, Database } from 'lucide-react';
import { motion } from 'motion/react';

// Slide 9: Reflexión
export function Slide9() {
  const questions = [
    { text: "¿Podemos confiar completamente en las predicciones de la IA?", icon: ShieldAlert },
    { text: "¿Qué riesgos existen en decisiones automatizadas?", icon: AlertTriangle },
    { text: "¿Cómo influye la calidad de los datos en los resultados?", icon: Database },
  ];

  return (
    <div className="flex flex-col h-full w-full justify-center max-w-5xl mx-auto">
      <div className="flex items-center justify-center gap-4 mb-16">
        <Scale className="w-12 h-12 text-rose-500" />
        <h2 className="text-4xl font-display font-bold text-slate-100">Reflexión Ética</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {questions.map((q, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="glass border-t-4 border-rose-500 rounded-2xl p-8 shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 group-hover:opacity-20 transition-all duration-500">
               <q.icon className="w-32 h-32 text-rose-500" />
            </div>
            <div className="relative z-10">
               <q.icon className="w-8 h-8 text-rose-400 mb-6" />
               <p className="text-xl font-medium text-slate-200 leading-relaxed font-display">
                  {q.text}
               </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Slide 10: Cierre
export function Slide10() {
  const conclusions = [
    "El análisis predictivo mejora la calidad del software al anticipar fallos.",
    "Los modelos de Machine Learning apoyan de manera objetiva la toma de decisiones.",
    "Los datos constituyen el activo estratégico principal para estas organizaciones.",
    "El desarrollo de estas competencias permite aplicar la IA a problemas de la industria."
  ];

  return (
    <div className="flex flex-col h-full w-full max-w-5xl mx-auto justify-center">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-display font-bold text-slate-100 mb-4">Conclusiones Principales</h2>
        <div className="w-24 h-1 bg-brand-500 mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 mb-16">
         {conclusions.map((text, i) => (
            <motion.div 
               key={i}
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: i * 0.15 }}
               className="flex items-start gap-4"
            >
               <CheckCircle className="w-6 h-6 text-brand-400 shrink-0 mt-1" />
               <p className="text-xl text-slate-300 leading-relaxed">{text}</p>
            </motion.div>
         ))}
      </div>

      <motion.div 
         initial={{ opacity: 0, scale: 0.95 }}
         animate={{ opacity: 1, scale: 1 }}
         transition={{ delay: 0.8 }}
         className="mt-8 glass rounded-3xl p-10 text-center relative overflow-hidden tech-gradient"
      >
         <Lightbulb className="w-12 h-12 text-white absolute opacity-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[5]" />
         <p className="text-3xl font-display font-light text-white italic relative z-10 leading-snug">
            "Los datos explican el pasado,<br/> 
            <span className="font-bold drop-shadow-md">
               pero la inteligencia artificial ayuda a construir el futuro.
            </span>"
         </p>
      </motion.div>
    </div>
  );
}
