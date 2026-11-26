import { Filter, RotateCcw } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CATEGORY_FILTERS,
  LEVEL_FILTERS,
  type CategoryId,
  type LevelId,
} from "@/data/courses";

interface FilterBarProps {
  selectedCategory: CategoryId;
  selectedLevel: LevelId;
  visibleCount: number;
  totalCount: number;
  onCategoryChange: (category: CategoryId) => void;
  onLevelChange: (level: LevelId) => void;
  onReset: () => void;
}

/**
 * Панель живой фильтрации курсов по направлению и уровню сложности.
 * Построена на доступных компонентах Tabs из shadcn/ui с полной
 * поддержкой клавиатурной навигации стрелками.
 */
export function FilterBar({
  selectedCategory,
  selectedLevel,
  visibleCount,
  totalCount,
  onCategoryChange,
  onLevelChange,
  onReset,
}: FilterBarProps) {
  const hasActiveFilters =
    selectedCategory !== "all" || selectedLevel !== "all";

  return (
    <section className="flex flex-col gap-4 rounded-3xl border border-white/20 bg-[#032D47]/48 p-4 shadow-2xl backdrop-blur-xl sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-xl border border-white/20 bg-white/10">
            <Filter aria-hidden="true" className="size-4 text-foreground" />
          </span>
          <div className="flex flex-col">
            <h2 className="font-heading text-base font-bold text-foreground sm:text-lg">
              Каталог программ
            </h2>
            <p
              aria-live="polite"
              className="text-xs font-medium tabular-nums text-foreground/80"
            >
              Показано {visibleCount} из {totalCount} курсов
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <Button type="button" variant="outline" size="sm" onClick={onReset}>
              <RotateCcw data-icon="inline-start" aria-hidden="true" />
              Сбросить
            </Button>
          )}
          <Badge variant="glass" className="hidden tabular-nums sm:inline-flex">
            {visibleCount} доступно
          </Badge>
        </div>
      </div>

      {/* Два независимых блока фильтров: направление и уровень */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 flex-col gap-1.5">
          <span className="text-xs font-semibold tracking-wide text-foreground/78 uppercase">
            Направление
          </span>
          <Tabs
            value={selectedCategory}
            onValueChange={(value) => onCategoryChange(value as CategoryId)}
          >
            <TabsList
              aria-label="Фильтр по направлениям"
              className="flex h-auto max-w-full flex-wrap justify-start gap-1"
            >
              {CATEGORY_FILTERS.map((filter) => (
                <TabsTrigger key={filter.id} value={filter.id}>
                  {filter.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold tracking-wide text-foreground/78 uppercase">
            Уровень подготовки
          </span>
          <Tabs
            value={selectedLevel}
            onValueChange={(value) => onLevelChange(value as LevelId)}
          >
            <TabsList aria-label="Фильтр по уровню подготовки">
              {LEVEL_FILTERS.map((filter) => (
                <TabsTrigger key={filter.id} value={filter.id}>
                  {filter.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
