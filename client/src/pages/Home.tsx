import { useState } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { DiagnosticWizard } from "@/components/DiagnosticWizard";
import { LeadForm } from "@/components/LeadForm";
import { 
  ArrowRight, BarChart3, Target, Megaphone, PenTool, Phone, Search, 
  AlertTriangle, CheckCircle2, TrendingUp, ShieldCheck, Sparkles 
} from "lucide-react";

export default function Home() {
  const [isDiagnosticOpen, setIsDiagnosticOpen] = useState(false);

  return (
    <div className="bg-background min-h-screen text-white overflow-x-hidden font-body">
      
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[90vh] flex items-center justify-center py-20 px-4 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 z-0 bg-grid-pattern opacity-20 pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="container max-w-6xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase leading-tight mb-6">
              Хватит собирать маркетинг <span className="text-primary">по кускам</span>.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed font-light">
              Всё должно работать как система — и приносить деньги. Мы подключаемся как ваш внешний отдел маркетинга под ключ.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 py-8 h-auto rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all uppercase tracking-wide"
                onClick={() => setIsDiagnosticOpen(true)}
              >
                Пройти диагностику в Нейроботе
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground opacity-60">
              *Это бесплатно и займет 7 минут
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- PAIN POINTS --- */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-900">
        <div className="container mx-auto px-4 max-w-6xl">
          <SectionHeading 
            title="Знакомая ситуация?" 
            subtitle="Большинство компаний теряют до 40% бюджета из-за хаоса в процессах"
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Реклама крутится — продаж нет", desc: "Бюджет сливается, клики есть, а касса пуста. ROMI отрицательный." },
              { title: "Подрядчики — лебедь, рак и щука", desc: "Таргетолог кивает на сайт, сеошник на сезон, а продажники на лиды." },
              { title: "Нет системности", desc: "Сегодня густо, завтра пусто. Невозможно планировать рост и масштабирование." }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-card p-8 rounded-xl border border-zinc-800 hover:border-red-500/50 transition-colors group"
              >
                <AlertTriangle className="w-10 h-10 text-red-500 mb-6 opacity-80 group-hover:opacity-100" />
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- DIAGNOSTIC MODAL (Hidden by default, used in sections) --- */}
      <Dialog open={isDiagnosticOpen} onOpenChange={setIsDiagnosticOpen}>
        <DialogContent className="max-w-4xl bg-zinc-950 border-zinc-800 p-0 overflow-hidden">
          <DiagnosticWizard />
        </DialogContent>
      </Dialog>

      {/* --- NEUROBOT SECTION --- */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5"></div>
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <h2 className="text-4xl md:text-5xl font-bold uppercase mb-6 leading-tight">
                Узнайте точки роста <span className="text-primary">за 7 минут</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Наш AI-алгоритм проанализирует ваши ответы и сформирует персональный PDF-отчет с рекомендациями по увеличению прибыли.
              </p>
              <ul className="space-y-4 mb-8">
                {["Аудит текущих каналов", "Поиск утечек бюджета", "План действий на месяц"].map(item => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    </div>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Button 
                onClick={() => setIsDiagnosticOpen(true)}
                size="lg" 
                className="bg-white text-black hover:bg-gray-200 font-bold px-8 py-6 rounded-xl"
              >
                Запустить анализ
              </Button>
            </div>
            <div className="flex-1 relative">
              {/* Decorative UI for Neurobot */}
              <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 relative z-10 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center gap-4 mb-6 border-b border-zinc-800 pb-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <Sparkles className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold">Neurobot Analysis</div>
                    <div className="text-xs text-green-500">Online • Processing</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-2 bg-zinc-800 rounded w-3/4 animate-pulse"></div>
                  <div className="h-2 bg-zinc-800 rounded w-full animate-pulse delay-75"></div>
                  <div className="h-2 bg-zinc-800 rounded w-5/6 animate-pulse delay-150"></div>
                </div>
                <div className="mt-6 p-4 bg-zinc-950 rounded-xl border border-zinc-800">
                  <div className="text-primary text-sm font-mono mb-2">Recommendation #1:</div>
                  <div className="text-sm">Оптимизируйте CPL в канале контекстной рекламы...</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SERVICES --- */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4 max-w-6xl">
          <SectionHeading title="Мы строим систему" subtitle="Полный цикл маркетинга в одних руках" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard 
              icon={<BarChart3 />} 
              title="Сквозная аналитика" 
              description="Видим каждый рубль. Настраиваем дашборды, считаем ROMI, LTV, CAC. Никаких слепых зон."
            />
            <ServiceCard 
              icon={<Target />} 
              title="Трафик (Ads)" 
              description="Яндекс.Директ, Таргет, Telegram Ads. Приводим целевых лидов, а не просто клики."
              delay={0.1}
            />
            <ServiceCard 
              icon={<PenTool />} 
              title="Упаковка и Бренд" 
              description="Смыслы, дизайн, позиционирование. Делаем так, чтобы у вас хотелось купить дорого."
              delay={0.2}
            />
            <ServiceCard 
              icon={<Megaphone />} 
              title="Контент-маркетинг" 
              description="Соцсети, рассылки, статьи. Прогреваем аудиторию и строим доверие к бренду."
              delay={0.3}
            />
            <ServiceCard 
              icon={<Phone />} 
              title="Отдел продаж" 
              description="Внедрение CRM, скрипты, контроль качества. Маркетинг бессилен, если продажи сливают лиды."
              delay={0.4}
            />
            <ServiceCard 
              icon={<Search />} 
              title="SEO и Репутация" 
              description="Органика и работа с отзывами. Вас должны находить и выбирать в поиске."
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* --- CHAOS VS SYSTEM --- */}
      <section className="py-24 bg-zinc-900 border-y border-zinc-800">
        <div className="container mx-auto px-4 max-w-5xl">
          <SectionHeading title="Хаос vs Система" subtitle="Почему одни банкротятся, а другие растут х3" />
          
          <div className="grid md:grid-cols-2 gap-0 border border-zinc-800 rounded-2xl overflow-hidden">
            <div className="p-8 bg-zinc-950/50 border-b md:border-b-0 md:border-r border-zinc-800">
              <h3 className="text-2xl font-bold mb-6 text-red-500 uppercase flex items-center gap-2">
                <AlertTriangle /> Хаос
              </h3>
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex gap-3"><span className="text-red-500">✕</span> Нет единой стратегии</li>
                <li className="flex gap-3"><span className="text-red-500">✕</span> Подрядчики валят вину друг на друга</li>
                <li className="flex gap-3"><span className="text-red-500">✕</span> Бюджет расходуется бесконтрольно</li>
                <li className="flex gap-3"><span className="text-red-500">✕</span> Собственник сам занимается маркетингом</li>
              </ul>
              <div className="mt-8 p-4 bg-red-950/20 rounded border border-red-900/30 text-red-400 font-bold text-center">
                Итог: -100 000 ₽ / мес
              </div>
            </div>
            
            <div className="p-8 bg-zinc-900 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[50px]"></div>
              <h3 className="text-2xl font-bold mb-6 text-primary uppercase flex items-center gap-2">
                <TrendingUp /> Система
              </h3>
              <ul className="space-y-4">
                <li className="flex gap-3"><span className="text-primary">✓</span> Единая стратегия и KPI</li>
                <li className="flex gap-3"><span className="text-primary">✓</span> Команда работает на общий результат</li>
                <li className="flex gap-3"><span className="text-primary">✓</span> Прозрачная отчетность каждую неделю</li>
                <li className="flex gap-3"><span className="text-primary">✓</span> Собственник занимается развитием</li>
              </ul>
              <div className="mt-8 p-4 bg-primary/20 rounded border border-primary/30 text-primary font-bold text-center">
                Итог: +30% ROMI / мес
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- UNIQUE PRODUCTS --- */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <SectionHeading title="Наши спецпродукты" subtitle="Решения для конкретных задач" />
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group relative overflow-hidden rounded-xl aspect-[4/3] bg-zinc-900 border border-zinc-800 p-8 flex flex-col justify-end hover:border-primary transition-all">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
              <BarChart3 className="w-12 h-12 text-zinc-700 group-hover:text-primary transition-colors absolute top-8 left-8" />
              <div className="relative z-10">
                <h4 className="text-xl font-bold mb-2">Финансовый аудит</h4>
                <p className="text-sm text-muted-foreground">Найдем, где вы теряете деньги, и скажем, как это исправить.</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl aspect-[4/3] bg-zinc-900 border border-zinc-800 p-8 flex flex-col justify-end hover:border-primary transition-all">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
              <ShieldCheck className="w-12 h-12 text-zinc-700 group-hover:text-primary transition-colors absolute top-8 left-8" />
              <div className="relative z-10">
                <h4 className="text-xl font-bold mb-2">Антикризисная упаковка</h4>
                <p className="text-sm text-muted-foreground">Быстрый запуск продаж для сложных ниш в условиях неопределенности.</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl aspect-[4/3] bg-zinc-900 border border-zinc-800 p-8 flex flex-col justify-end hover:border-primary transition-all">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
              <Target className="w-12 h-12 text-zinc-700 group-hover:text-primary transition-colors absolute top-8 left-8" />
              <div className="relative z-10">
                <h4 className="text-xl font-bold mb-2">Marketing Dashboard</h4>
                <p className="text-sm text-muted-foreground">Вся аналитика вашего бизнеса на одном экране в реальном времени.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA / FOOTER --- */}
      <footer className="bg-zinc-950 py-24 border-t border-zinc-900">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-4xl md:text-6xl font-bold uppercase mb-8">
            Хаос или Система? <br />
            <span className="text-primary">Выбор за вами.</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Оставьте заявку на обсуждение проекта, и мы подготовим коммерческое предложение с конкретными шагами для вашего бизнеса.
          </p>

          <div className="grid md:grid-cols-2 gap-12 text-left bg-zinc-900/50 p-8 rounded-2xl border border-zinc-800">
            <div>
              <h3 className="text-xl font-bold mb-6">Оставить заявку</h3>
              <LeadForm onSuccess={() => {}} />
            </div>
            <div className="flex flex-col justify-center space-y-6 border-t md:border-t-0 md:border-l border-zinc-800 pt-8 md:pt-0 md:pl-12">
              <div>
                <div className="text-muted-foreground text-sm mb-1">Email</div>
                <div className="text-xl font-bold">hello@agency.system</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm mb-1">Telegram</div>
                <div className="text-xl font-bold text-primary">@SystemAgency</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm mb-1">Телефон</div>
                <div className="text-xl font-bold">+7 (999) 000-00-00</div>
              </div>
            </div>
          </div>
          
          <div className="mt-16 text-sm text-zinc-600">
            © 2024 System Marketing Agency. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
