import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { RotateCcw, SearchX } from "lucide-react";

import { AnimatedBackground } from "@/components/AnimatedBackground";
import { CourseCard } from "@/components/CourseCard";
import { CourseModal } from "@/components/CourseModal";
import { FilterBar } from "@/components/FilterBar";
import { HeroSection } from "@/components/HeroSection";
import { Button } from "@/components/ui/button";
import {
  CATEGORY_FILTERS,
  COURSES,
  LEVEL_FILTERS,
  type CategoryId,
  type Course,
  type LevelId,
} from "@/data/courses";

/** Читает начальные фильтры из URL-параметров (?category=...&level=...) */
function readInitialFilters(): { category: CategoryId; level: LevelId } {
  const params = new URLSearchParams(window.location.search);
  const rawCategory = params.get("category");
  const rawLevel = params.get("level");

  const validCategory = CATEGORY_FILTERS.some((f) => f.id === rawCategory)
    ? (rawCategory as CategoryId)
    : "all";
  const validLevel = LEVEL_FILTERS.some((f) => f.id === rawLevel)
    ? (rawLevel as LevelId)
    : "all";

  return { category: validCategory, level: validLevel };
}

export function App() {
  const initialFilters = useMemo(() => readInitialFilters(), []);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>(
    initialFilters.category
  );
  const [selectedLevel, setSelectedLevel] = useState<LevelId>(
    initialFilters.level
  );
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [isBackgroundPaused, setIsBackgroundPaused] = useState(false);

  // Синхронизируем выбранные фильтры с адресной строкой для удобного шаринга ссылок
  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedCategory !== "all") params.set("category", selectedCategory);
    if (selectedLevel !== "all") params.set("level", selectedLevel);

    const query = params.toString();
    const nextUrl = query
      ? `${window.location.pathname}?${query}${window.location.hash}`
      : `${window.location.pathname}${window.location.hash}`;

    window.history.replaceState(null, "", nextUrl);
  }, [selectedCategory, selectedLevel]);

  // Вычисляем отфильтрованный список курсов по направлению и уровню
  const filteredCourses = useMemo(
    () =>
      COURSES.filter((course) => {
        const matchesCategory =
          selectedCategory === "all" || course.category === selectedCategory;
        const matchesLevel =
          selectedLevel === "all" || course.level === selectedLevel;
        return matchesCategory && matchesLevel;
      }),
    [selectedCategory, selectedLevel]
  );

  function handleResetFilters() {
    setSelectedCategory("all");
    setSelectedLevel("all");
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-dvh flex-col">
        <AnimatedBackground isPaused={isBackgroundPaused} />

        <HeroSection
          totalCourses={COURSES.length}
          isBackgroundPaused={isBackgroundPaused}
          onToggleBackground={() => setIsBackgroundPaused((prev) => !prev)}
        />

        <main
          id="courses"
          tabIndex={-1}
          className="mx-auto flex w-full max-w-6xl flex-1 scroll-mt-6 flex-col gap-8 px-4 pb-20 outline-none sm:px-6 lg:px-8"
        >
          <FilterBar
            selectedCategory={selectedCategory}
            selectedLevel={selectedLevel}
            visibleCount={filteredCourses.length}
            totalCount={COURSES.length}
            onCategoryChange={setSelectedCategory}
            onLevelChange={setSelectedLevel}
            onReset={handleResetFilters}
          />

          {/* Анимированная сетка карточек: layout + AnimatePresence плавно перестраивают сетку */}
          {filteredCourses.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    onSelect={setActiveCourse}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center gap-4 rounded-3xl border border-white/20 bg-[#032D47]/50 p-10 text-center shadow-2xl backdrop-blur-xl">
              <span className="flex size-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                <SearchX aria-hidden="true" className="size-6 text-foreground" />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-heading text-lg font-bold text-foreground">
                  Курсы по выбранным фильтрам не найдены
                </h3>
                <p className="text-sm text-foreground/80">
                  Попробуйте сбросить фильтры, чтобы увидеть все программы Specils.
                </p>
              </div>
              <Button type="button" onClick={handleResetFilters}>
                <RotateCcw data-icon="inline-start" aria-hidden="true" />
                Показать все курсы
              </Button>
            </div>
          )}
        </main>

        <footer className="mx-auto w-full max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#032D47]/40 px-5 py-4 text-xs text-foreground/80 backdrop-blur-xl sm:flex-row">
            <p>
              © 2026 <span translate="no" className="font-semibold text-foreground">Specils</span>. Онлайн-школа практического программирования.
            </p>
            <p>React · Vite · Tailwind CSS · Framer Motion · shadcn/ui</p>
          </div>
        </footer>

        <CourseModal
          course={activeCourse}
          onOpenChange={(isOpen) => {
            if (!isOpen) setActiveCourse(null);
          }}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
