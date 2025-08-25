export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-4">
        <a href="/" className="text-lg font-bold justify-self-start">DurkaBets</a>
        <nav className="hidden gap-6 md:flex justify-self-center" aria-label="Навигация">
          <a href="/sport" className="opacity-80 hover:opacity-100 rounded focus-visible:ring-2 focus-visible:ring-blue-500">Спорт</a>
          <a href="/cybersport" className="opacity-80 hover:opacity-100 rounded focus-visible:ring-2 focus-visible:ring-blue-500">Киберспорт</a>
          <a href="/support" className="opacity-80 hover:opacity-100 rounded focus-visible:ring-2 focus-visible:ring-blue-500">Поддержка</a>
        </nav>
        <div className="hidden md:flex items-center gap-2 justify-self-end">
         <a href="/login" className="rounded-full border border-gray-300 px-4 py-1.5 text-sm
+            hover:shadow active:scale-95 transition
+            focus-visible:ring-2 focus-visible:ring-blue-500">Войти</a>
          <a href="/registration" className="rounded-full bg-blue-600 text-white px-4 py-1.5 text-sm
+            hover:bg-blue-700 active:scale-95 transition
+            focus-visible:ring-2 focus-visible:ring-blue-500">Регистрация</a>
          <button disabled className="rounded-full border border-gray-300 px-4 py-1.5 text-sm
+            disabled:opacity-50 disabled:pointer-events-none">Подрочить</button>
        </div>
      </div>
    </header>
  );
}
