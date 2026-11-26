import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { Course } from "@/data/courses";
import { cn, formatRubPrice } from "@/lib/utils";

interface CourseCardProps {
  course: Course;
  onSelect: (course: Course) => void;
}

/**
 * Интерактивная карточка курса Specils в стиле Glassmorphism.
 * Реализует:
 * 1) 3D-наклон (rotateX / rotateY) с пружинной физикой useSpring — движения
 *    имеют живую инерцию, а не дёргаются мгновенно за курсором.
 * 2) Мягкий радиальный блик розово-белого оттенка (#DB3996 + #FCFFFF),
 *    следующий за мышью без лишних ререндеров React.
 * 3) Валидную HTML-семантику: вместо помещения <h3>/<ul> внутрь <button>
 *    используется паттерн stretched-button (after:absolute after:inset-0),
 *    благодаря чему кликабельна вся карточка и сохранена доступность.
 */
export function CourseCard({ course, onSelect }: CourseCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const Icon = course.icon;

  // Нормализованные координаты курсора относительно центра карточки (-0.5 ... +0.5)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  // Позиция светового блика в процентах (0% ... 100%)
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  // Преобразуем смещение курсора в углы 3D-наклона (до ±7 градусов)
  const rawRotateX = useTransform(pointerY, [-0.5, 0.5], [7, -7]);
  const rawRotateY = useTransform(pointerX, [-0.5, 0.5], [-7, 7]);

  // Сглаживаем наклон пружиной, чтобы эффект ощущался физически естественно
  const springConfig = { stiffness: 220, damping: 22, mass: 0.65 };
  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);
  const smoothGlareOpacity = useSpring(glareOpacity, {
    stiffness: 240,
    damping: 26,
  });

  // Динамический CSS-градиент светового блика обновляется напрямую в DOM
  const glareBackground = useMotionTemplate`radial-gradient(280px circle at ${glareX}% ${glareY}%, rgba(219, 57, 150, 0.34), rgba(252, 255, 255, 0.16) 44%, transparent 74%)`;

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    // На сенсорных экранах и при reduced-motion 3D-наклон отключаем
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const relativeX = (event.clientX - rect.left) / rect.width;
    const relativeY = (event.clientY - rect.top) / rect.height;

    pointerX.set(relativeX - 0.5);
    pointerY.set(relativeY - 0.5);
    glareX.set(relativeX * 100);
    glareY.set(relativeY * 100);
    glareOpacity.set(1);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
    glareOpacity.set(0);
  }

  return (
    <motion.article
      layout
      initial={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.95, y: 14 }
      }
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.95, y: 8 }
      }
      transition={{
        layout: { type: "spring", stiffness: 280, damping: 28 },
        opacity: { duration: 0.22 },
        scale: { duration: 0.22 },
      }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className={cn(
          "specils-hover-lift group relative flex h-full w-full flex-col justify-between gap-5 overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-6 text-left shadow-2xl backdrop-blur-xl",
          "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-[#032D47]/48",
          "focus-within:ring-2 focus-within:ring-brand-white focus-within:ring-offset-2 focus-within:ring-offset-transparent"
        )}
      >
        {/* Световой блик, следующий за курсором мыши */}
        {!prefersReducedMotion && (
          <motion.span
            aria-hidden="true"
            style={{
              background: glareBackground,
              opacity: smoothGlareOpacity,
            }}
            className="pointer-events-none absolute inset-0 rounded-3xl"
          />
        )}

        {/* Верхняя часть: иконка, направление, бейдж уровня и заголовок */}
        <div className="relative flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white/15 shadow-inner">
                <Icon aria-hidden="true" className="size-5 text-foreground" />
              </span>
              <span className="truncate text-xs font-semibold tracking-wide text-foreground/82 uppercase">
                {course.categoryLabel}
              </span>
            </div>

            <Badge variant={course.level === "Профи" ? "default" : "glass"}>
              {course.level}
            </Badge>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-heading text-xl leading-snug font-bold text-balance text-foreground">
              {course.title}
            </h3>
            <p className="line-clamp-3 text-sm leading-relaxed text-foreground/86">
              {course.shortDescription}
            </p>
          </div>

          {/* Технологический стек курса */}
          <ul
            role="list"
            aria-label="Технологии курса"
            className="flex flex-wrap gap-1.5 pt-1"
          >
            {course.stack.slice(0, 4).map((tech) => (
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

        {/* Нижняя часть: длительность, цена и доступная кнопка на всю карточку */}
        <div className="flex flex-col gap-4">
          <Separator className="bg-white/20" />

          <div className="flex items-end justify-between gap-3">
            <div className="flex flex-col gap-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground/80">
                <Clock aria-hidden="true" className="size-3.5" />
                {course.duration} · {course.lessonsCount} уроков
              </span>
              <span className="font-heading text-lg font-extrabold tabular-nums text-foreground">
                от {formatRubPrice(course.tariffs.basic.price)}
              </span>
            </div>

            {/* Семантическая кнопка с растянутой областью клика на всю карточку */}
            <button
              type="button"
              onClick={() => onSelect(course)}
              aria-label={`Программа курса «${course.title}»`}
              className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-white/25 bg-white/15 px-3 py-2 text-xs font-semibold text-foreground transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-out)] after:absolute after:inset-0 after:z-10 after:content-[''] group-hover:border-brand-pink/80 group-hover:bg-brand-pink focus-visible:outline-none"
            >
              Программа
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}
