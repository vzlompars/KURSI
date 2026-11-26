interface AnimatedBackgroundProps {
  /** Позволяет пользователю остановить фоновое движение (WCAG 2.2.2). */
  isPaused: boolean;
}

/**
 * Полноэкранный живой градиентный фон витрины Specils.
 * Построен на фирменном небесно-голубом #0593C6 с плавно дрейфующими
 * размытыми сферами (голубой, белый блик и акцентный розовый #DB3996).
 * Движение работает через CSS transform на GPU-композиторе и автоматически
 * отключается при prefers-reduced-motion: reduce.
 */
export function AnimatedBackground({ isPaused }: AnimatedBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      data-bg-paused={isPaused ? "true" : "false"}
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[linear-gradient(145deg,#0593C6_0%,#0477A8_46%,#034E73_100%)]"
    >
      {/* Верхняя небесно-голубая сфера для объёма и воздушности */}
      <div className="specils-orb-1 absolute -top-32 -left-24 size-[34rem] rounded-full bg-[#35C6F4]/45 blur-[96px] sm:size-[44rem]" />

      {/* Акцентная ярко-розовая сфера #DB3996, создающая фирменный цветовой ритм */}
      <div className="specils-orb-2 absolute top-[14%] -right-24 size-[30rem] rounded-full bg-[#DB3996]/55 blur-[110px] sm:size-[40rem]" />

      {/* Нижняя глубокая океаническо-розовая сфера для плавного градиента внизу страницы */}
      <div className="specils-orb-3 absolute -bottom-36 left-[22%] size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(252,255,255,0.22)_0%,rgba(5,147,198,0.45)_48%,rgba(219,57,150,0.28)_100%)] blur-[105px] sm:size-[42rem]" />

      {/* Тонкая инженерная сетка для ощущения технологичности */}
      <div
        className="absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(252, 255, 255, 0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(252, 255, 255, 0.45) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Мягкая тёмно-голубая виньетка по краям, усиливающая контраст белого текста #FCFFFF */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_65%_at_50%_20%,rgba(2,44,69,0.24)_0%,rgba(2,34,54,0.52)_100%)]" />
    </div>
  );
}
