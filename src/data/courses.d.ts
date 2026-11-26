import type { LucideIcon } from "lucide-react";

export type CategoryId = "all" | "python-backend" | "frontend" | "gamedev";
export type CourseCategory = Exclude<CategoryId, "all">;
export type LevelId = "all" | "Новичок" | "Профи";
export type CourseLevel = Exclude<LevelId, "all">;
export type TariffKey = "basic" | "pro";

export interface FilterOption<T extends string> {
  id: T;
  label: string;
}

export interface CourseModule {
  title: string;
  weeks: string;
  topics: string;
}

export interface CourseTariff {
  name: string;
  subtitle: string;
  price: number;
  oldPrice: number;
  badge?: string;
  perks: string[];
}

export interface Course {
  id: string;
  title: string;
  category: CourseCategory;
  categoryLabel: string;
  level: CourseLevel;
  duration: string;
  lessonsCount: number;
  icon: LucideIcon;
  shortDescription: string;
  fullDescription: string;
  outcome: string;
  stack: string[];
  modules: CourseModule[];
  tariffs: Record<TariffKey, CourseTariff>;
}

export declare const CATEGORY_FILTERS: FilterOption<CategoryId>[];
export declare const LEVEL_FILTERS: FilterOption<LevelId>[];
export declare const COURSES: Course[];
