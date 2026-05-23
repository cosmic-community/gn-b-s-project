export default function Footer() {
  return (
    <footer className="border-t border-manga-border mt-20 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-500">
        <p>© {new Date().getFullYear()} Çgn B's Project. An epic manga journey.</p>
      </div>
    </footer>
  );
}