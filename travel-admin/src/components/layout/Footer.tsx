export function Footer() {
  return (
    <footer className="border-t border-surface-200 bg-white">
      <div className="mx-auto flex max-w-screen-2xl flex-col gap-1 px-4 py-5 text-xs text-surface-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} Qubic International Travel</p>
        <p>Admin workspace</p>
      </div>
    </footer>
  );
}
