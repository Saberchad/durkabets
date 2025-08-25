export default function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-8 text-sm opacity-80">
        <div>© {new Date().getFullYear()} Одна ошибка - и ты ошибся.
        </div>
        <a href="#hero" className="hover:opacity-100">Наверх ↑</a>
      </div>
    </footer>
  );
}
