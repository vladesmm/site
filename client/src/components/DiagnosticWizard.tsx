import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSubmitDiagnostic } from "@/hooks/use-marketing";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check, ArrowRight, Loader2, Sparkles } from "lucide-react";

const QUESTIONS = [
  {
    id: 1,
    question: "Какой у вас сейчас средний ежемесячный оборот?",
    options: ["До 500 тыс. руб.", "500 тыс. - 3 млн руб.", "3 млн - 10 млн руб.", "Более 10 млн руб."],
  },
  {
    id: 2,
    question: "Сколько рекламных каналов вы используете?",
    options: ["1-2 канала", "3-5 каналов", "Более 5 каналов", "Не используем / только сарафанка"],
  },
  {
    id: 3,
    question: "Считаете ли вы ROMI (возврат инвестиций в маркетинг)?",
    options: ["Да, по каждому каналу", "Считаем только общую прибыль", "Нет, не считаем", "Что такое ROMI?"],
  },
  {
    id: 4,
    question: "Есть ли у вас CRM-система?",
    options: ["Да, активно используем", "Есть, но используем как записную книжку", "Нет, ведем в Excel/блокноте"],
  },
  {
    id: 5,
    question: "Как часто вы проводите планерки с отделом маркетинга/продаж?",
    options: ["Ежедневно/Еженедельно", "Раз в месяц", "Случайно / когда есть проблемы", "Нет отдела маркетинга"],
  },
  {
    id: 6,
    question: "Есть ли у вас прописанная маркетинговая стратегия на 6 месяцев?",
    options: ["Да, четкий план с KPI", "Есть примерное понимание", "Нет, действуем по ситуации"],
  },
  {
    id: 7,
    question: "Какая главная проблема в маркетинге сейчас?",
    options: ["Мало лидов", "Лиды есть, но дорогие", "Лиды есть, но не покупают", "Непонятно, куда уходит бюджет"],
  },
];

export function DiagnosticWizard() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [email, setEmail] = useState("");
  const { mutate, isPending, isSuccess } = useSubmitDiagnostic();

  const handleAnswer = (answer: string) => {
    setAnswers(prev => ({ ...prev, [`q${step + 1}`]: answer }));
    if (step < QUESTIONS.length) {
      setTimeout(() => setStep(step + 1), 300);
    }
  };

  const handleSubmit = () => {
    mutate({
      email,
      answers,
    });
  };

  if (isSuccess) {
    return (
      <div className="bg-zinc-900 border border-primary/20 p-8 rounded-2xl text-center">
        <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-2xl font-bold mb-4">Отчет формируется!</h3>
        <p className="text-muted-foreground mb-6">
          Наш нейробот уже анализирует ваши ответы. Подробный PDF-отчет с рекомендациями будет отправлен на {email} в течение 7 минут.
        </p>
        <Button onClick={() => window.location.reload()} variant="outline">
          Пройти заново
        </Button>
      </div>
    );
  }

  const currentQuestion = QUESTIONS[step];
  const isLastStep = step === QUESTIONS.length;
  const progress = ((step) / QUESTIONS.length) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto bg-card rounded-2xl border border-zinc-800 overflow-hidden shadow-2xl shadow-primary/5">
      {/* Header */}
      <div className="bg-zinc-900 p-6 border-b border-zinc-800 flex justify-between items-center">
        <div className="flex items-center gap-2 text-primary font-bold">
          <Sparkles className="w-5 h-5" />
          <span>NEUROBOT DIAGNOSTIC</span>
        </div>
        <span className="text-sm text-muted-foreground">
          {step < QUESTIONS.length ? `Вопрос ${step + 1} из ${QUESTIONS.length}` : "Финал"}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="h-1 bg-zinc-800 w-full">
        <motion.div 
          className="h-full bg-primary"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <div className="p-8 min-h-[400px] flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {!isLastStep ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-2xl font-bold mb-8 leading-relaxed">
                {currentQuestion.question}
              </h3>
              <div className="space-y-3">
                {currentQuestion.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(option)}
                    className="w-full text-left p-4 rounded-xl border border-zinc-700 hover:border-primary hover:bg-primary/10 transition-all duration-200 flex items-center justify-between group"
                  >
                    <span className="font-medium">{option}</span>
                    <ArrowRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="final"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-4">Анализ завершен на 99%</h3>
                <p className="text-muted-foreground">
                  Чтобы получить персональный отчет и рекомендации по внедрению системы маркетинга, введите ваш email.
                </p>
              </div>
              
              <div className="max-w-md mx-auto space-y-4">
                <Input
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-zinc-900 border-zinc-700 h-14 text-lg"
                />
                <Button 
                  onClick={handleSubmit}
                  disabled={!email || isPending}
                  className="w-full h-14 text-lg font-bold uppercase"
                >
                  {isPending ? <Loader2 className="animate-spin mr-2" /> : "Получить отчет"}
                </Button>
                <p className="text-xs text-zinc-500 text-center mt-4">
                  Ваши данные конфиденциальны и не будут переданы третьим лицам.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
