import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowDown, Pause, Play, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  totalCourses: number;
  isBackgroundPaused: boolean;
  onToggleBackground: () => void;
}

const STATS = [
  { value: "6", label: "практических программ" },
  { value: "3", label: "ключевых IT-направления" },
  { value: "1-на-1", label: "код-ревью с наставником" },
];

/**
 * Шапка и Hero-блок витрины Specils.
 * Каскадное появление элементов реализовано через staggerChildren
 * с пружинной физикой (spring) из Framer Motion.
 */
export function HeroSection({
  totalCourses,
  isBackgroundPaused,
  onToggleBackground,
}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  // Контейнер управляет каскадной задержкой дочерних элементов (65 мс — быстро и живо)
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.065,
        delayChildren: prefersReducedMotion ? 0 : 0.04,
      },
    },
  };

  // Пружинная физика для каждого блока Hero (без резкого scale(0))
  const itemVariants: Variants = {
    hidden: prefersReducedMotion
      ? { opacity: 0 }
      : { opacity: 0, y: 18, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: prefersReducedMotion
        ? { duration: 0.2 }
        : {
            type: "spring",
            stiffness: 260,
            damping: 24,
            mass: 0.85,
          },
    },
  };

  return (
    <header className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pt-5 pb-12 sm:px-6 sm:pt-7 sm:pb-16 lg:px-8">
      {/* Ссылка для быстрого перехода к основному контенту с клавиатуры */}
      <a
        href="#courses"
        className="sr-only fixed top-4 left-4 z-50 rounded-xl bg-brand-ocean px-4 py-2 text-sm font-semibold text-foreground shadow-xl focus:not-sr-only"
      >
        Перейти к каталогу курсов
      </a>

      {/* Верхняя панель навигации */}
      <nav
        aria-label="Основная"
        className="flex items-center justify-between gap-4 rounded-2xl border border-white/20 bg-[#032D47]/40 px-4 py-2.5 shadow-xl backdrop-blur-xl sm:px-5"
      >
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 rounded-lg py-0.5 text-lg font-extrabold tracking-tight text-foreground"
        >
          <span className="relative flex size-9 items-center justify-center rounded-xl border border-white/30 bg-white/15 shadow-inner">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-5 text-foreground"
              fill="none"
            >
              <path
                d="M7 8.5L12 5.5L17 8.5V15.5L12 18.5L7 15.5V8.5Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="12" r="2.6" fill="#DB3996" />
            </svg>
          </span>
          <span translate="no" className="font-heading text-xl">
            Specils
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Кнопка паузы фонового движения (WCAG 2.2.2) — без aria-pressed, т.к. текст меняется */}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onToggleBackground}
            aria-label={
              isBackgroundPaused
                ? "Запустить анимацию фона"
                : "Поставить анимацию фона на паузу"
            }
            className="text-foreground/85"
          >
            {isBackgroundPaused ? (
              <Play data-icon="inline-start" aria-hidden="true" />
            ) : (
              <Pause data-icon="inline-start" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {isBackgroundPaused ? "Запустить фон" : "Пауза фона"}
            </span>
          </Button>

          <Button asChild size="sm">
            <a href="#courses">Выбрать курс</a>
          </Button>
        </div>
      </nav>

      {/* Основной контент Hero с каскадным появлением */}
      <motion.div
        id="top"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center"
      >
        <motion.div variants={itemVariants}>
          <Badge variant="glass" className="px-3.5 py-1 text-xs sm:text-sm">
            <Sparkles
              data-icon="inline-start"
              aria-hidden="true"
              className="text-[#FF8FD0]"
            />
            Набор 2026 открыт · {totalCourses} программ с практикой
          </Badge>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="font-heading text-4xl leading-[1.08] font-extrabold tracking-tight text-balance text-foreground drop-shadow-[0_4px_24px_rgba(2,32,51,0.45)] sm:text-5xl lg:text-6xl"
        >
          Твой быстрый старт в&nbsp;IT вместе со{" "}
          <span
            translate="no"
            className="relative inline-block px-1 text-foreground"
          >
            Specils
            <span
              aria-hidden="true"
              className="absolute inset-x-0 -bottom-0.5 -z-10 h-2.5 rounded-full bg-brand-pink/90 blur-[0.5px]"
            />
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="max-w-2xl rounded-2xl border border-white/15 bg-[#032D47]/35 px-5 py-3.5 text-base leading-relaxed text-pretty text-foreground/92 shadow-lg backdrop-blur-md sm:text-lg"
        >
          От первой строки кода до продакшен-сервисов, интерфейсов уровня{" "}
          <span translate="no">Design Engineering</span> и собственных 3D-игр.
          Учись на реальных задачах с код-ревью и живым портфолио.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-3 pt-1"
        >
          <motion.div whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}>
            <Button asChild size="lg">
              <a href="#courses">
                Смотреть все курсы
                <ArrowDown data-icon="inline-end" aria-hidden="true" />
              </a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Стеклянная полоса с ключевыми показателями школы */}
        <motion.ul
          variants={itemVariants}
          aria-label="Ключевые преимущества Specils"
          className="mt-2 grid w-full max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {STATS.map((stat) => (
            <li
              key={stat.label}
              className="flex flex-col items-center gap-1 rounded-2xl border border-white/20 bg-[#032D47]/42 px-4 py-3.5 shadow-xl backdrop-blur-xl"
            >
              <span className="font-heading text-2xl font-extrabold tabular-nums text-foreground">
                {stat.value}
              </span>
              <span className="text-xs font-medium text-foreground/82 sm:text-sm">
                {stat.label}
              </span>
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </header>
  );
}
