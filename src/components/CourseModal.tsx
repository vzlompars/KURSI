import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Sparkles,
  Trophy,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Course, TariffKey } from "@/data/courses";
import { cn, formatRubPrice } from "@/lib/utils";

interface CourseModalProps {
  course: Course | null;
  onOpenChange: (open: boolean) => void;
}

/**
 * Универсальное модальное окно курса на базе shadcn/ui Dialog.
 * Показывает модули программы, стек технологий, анимированный
 * переключатель тарифа («Базовый» / «Про») и кнопку записи с
 * микро-анимацией подтверждения заявки.
 */
export function CourseModal({ course, onOpenChange }: CourseModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedTariff, setSelectedTariff] = useState<TariffKey>("pro");
  const [isEnrolled, setIsEnrolled] = useState(false);

  // Сбрасываем выбранный тариф и статус заявки при открытии нового курса
  useEffect(() => {
    if (course) {
      setSelectedTariff("pro");
      setIsEnrolled(false);
    }
  }, [course]);

  if (!course) {
    return null;
  }

  const Icon = course.icon;
  const activeTariff = course.tariffs[selectedTariff];
  const monthlyEstimate = Math.round(activeTariff.price / 12);
  const isPro = selectedTariff === "pro";

  function handleTariffChange(nextValue: string) {
    setSelectedTariff(nextValue as TariffKey);
    // Если пользователь переключил тариф после нажатия, позволяем оформить новый выбор
    setIsEnrolled(false);
  }

  return (
    <Dialog open={Boolean(course)} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex size-10 items-center justify-center rounded-2xl border border-white/25 bg-white/15">
              <Icon aria-hidden="true" className="size-5 text-foreground" />
            </span>
            <Badge variant="glass">{course.categoryLabel}</Badge>
            <Badge variant={course.level === "Профи" ? "default" : "secondary"}>
              {course.level}
            </Badge>
          </div>

          <DialogTitle>{course.title}</DialogTitle>
          <DialogDescription>{course.fullDescription}</DialogDescription>
        </DialogHeader>

        {/* Ключевые параметры и стек технологий */}
        <div className="flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-foreground/90 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Clock aria-hidden="true" className="size-4 text-[#FF8FD0]" />
              {course.duration}
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <BookOpen aria-hidden="true" className="size-4 text-[#FF8FD0]" />
              {course.lessonsCount} уроков
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Trophy aria-hidden="true" className="size-4 text-[#FF8FD0]" />
              {course.outcome}
            </span>
          </div>

          <Separator className="bg-white/15" />

          <ul
            aria-label="Стек технологий курса"
            className="flex flex-wrap gap-1.5"
          >
            {course.stack.map((tech) => (
              <li key={tech}>
                <Badge
                  variant="secondary"
                  className="font-mono text-[11px] font-medium"
                >
                  <span translate="no">{tech}</span>
                </Badge>
              </li>
            ))}
          </ul>
        </div>

        {/* Подробная программа курса (4–5 модулей) */}
        <section className="flex flex-col gap-3">
          <h3 className="font-heading text-base font-bold text-foreground">
            Программа обучения ({course.modules.length} модулей)
          </h3>

          <ol role="list" className="flex flex-col gap-2.5">
            {course.modules.map((moduleItem, index) => (
              <li
                key={moduleItem.title}
                className="flex items-start gap-3 rounded-2xl border border-white/15 bg-[#02263C]/55 p-3.5"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-brand-pink/90 text-xs font-extrabold tabular-nums text-foreground">
                  {index + 1}
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-foreground">
                      {moduleItem.title}
                    </span>
                    <span className="text-xs font-medium text-foreground/75">
                      {moduleItem.weeks}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-foreground/82">
                    {moduleItem.topics}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Интерактивный переключатель тарифа с плавной сменой цены и бонусов */}
        <section className="flex flex-col gap-3">
          <div className="flex flex-col gap-2.5">
            <h3 className="font-heading text-base font-bold text-foreground">
              Выберите формат обучения
            </h3>
            <Tabs
              value={selectedTariff}
              onValueChange={handleTariffChange}
              className="w-full"
            >
              <TabsList
                aria-label="Переключатель тарифа"
                className="grid w-full grid-cols-1 gap-1 sm:grid-cols-2"
              >
                <TabsTrigger value="basic" className="text-xs sm:text-sm">
                  Базовый — самостоятельно
                </TabsTrigger>
                <TabsTrigger value="pro" className="text-xs sm:text-sm">
                  Про — с личным наставником
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div
            className={cn(
              "relative overflow-hidden rounded-2xl border p-4 transition-[border-color,box-shadow,background-color] duration-200 ease-[var(--ease-out)] sm:p-5",
              isPro
                ? "border-brand-pink/80 bg-[#042A44]/78 shadow-[0_0_36px_-10px_rgba(219,57,150,0.65)]"
                : "border-white/20 bg-white/10"
            )}
          >
            {/* AnimatePresence плавно сменяет цену и список бонусов (лёгкий blur сглаживает переход) */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selectedTariff}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 8, filter: "blur(2px)" }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, y: 0, filter: "blur(0px)" }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -6, filter: "blur(2px)" }
                }
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                className="flex flex-col gap-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-heading text-lg font-bold text-foreground">
                        Тариф «{activeTariff.name}»
                      </span>
                      {activeTariff.badge && (
                        <Badge variant="default">
                          <Sparkles data-icon="inline-start" aria-hidden="true" />
                          {activeTariff.badge}
                        </Badge>
                      )}
                    </div>
                    <span className="text-xs font-medium text-foreground/80">
                      {activeTariff.subtitle}
                    </span>
                  </div>

                  <div className="flex flex-col items-start sm:items-end">
                    <span className="text-xs font-medium tabular-nums text-foreground/65 line-through">
                      {formatRubPrice(activeTariff.oldPrice)}
                    </span>
                    <span className="font-heading text-2xl font-extrabold tabular-nums text-foreground">
                      {formatRubPrice(activeTariff.price)}
                    </span>
                    <span className="text-xs font-medium tabular-nums text-foreground/80">
                      или от {formatRubPrice(monthlyEstimate)} / мес.
                    </span>
                  </div>
                </div>

                <ul className="flex flex-col gap-2">
                  {activeTariff.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-2 text-xs leading-relaxed text-foreground/92 sm:text-sm"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-[#FF8FD0]"
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Подвал модалки с CTA-кнопкой и микро-анимацией успешной заявки */}
        <DialogFooter className="border-t border-white/15 pt-4">
          <div aria-live="polite" className="min-h-5 text-xs font-medium text-foreground/85">
            {isEnrolled
              ? `Заявка на тариф «${activeTariff.name}» принята — куратор Specils свяжется с вами в течение 15 минут.`
              : "Бесплатный вводный урок и возврат в течение 14 дней."}
          </div>

          <motion.div
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="w-full sm:w-auto"
          >
            <Button
              type="button"
              size="lg"
              onClick={() => setIsEnrolled(true)}
              className={cn(
                "w-full min-w-52 sm:w-auto",
                isEnrolled && "ring-2 ring-white/70"
              )}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isEnrolled ? (
                  <motion.span
                    key="enrolled"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.92 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Check data-icon="inline-start" aria-hidden="true" />
                    Заявка отправлена!
                  </motion.span>
                ) : (
                  <motion.span
                    key="cta"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    Записаться на курс
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
          </motion.div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
