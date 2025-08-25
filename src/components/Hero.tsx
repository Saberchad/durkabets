export default function Hero() {
  return (
    <section id="hero" className="mx-auto w-full max-w-6xl px-4 py-20 text-center">
      <p className="mx-auto mb-3 inline-block rounded-full border px-3 py-1 text-xs opacity-80">
        Учебный проект • без реальных ставок
      </p>
      <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight md:text-5xl">
        Мини-лендинг спортивной платформы
      </h1>
      <p className="mx-auto mt-3 max-w-2xl opacity-80">
        Чистый UI, адаптив, базовые секции. Никаких платежей, только демо.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a href="#features" className="rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition">Смотреть фичи</a>
        <a href="#ыгззщке" className="rounded-xl border px-4 py-2 hover:shadow">Контакты</a>
      </div>
    </section>
  );
}
