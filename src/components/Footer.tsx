export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-2 mb-6">
            <img src="/logo.png" alt="PAUDapp Logo" className="h-10 w-auto opacity-90" />
            <span className="font-heading font-bold text-2xl tracking-tight text-white">
              PAUD<span className="text-primary">app</span>
            </span>
          </div>
          
          <p className="max-w-md text-slate-400 mb-12">
            Solusi digital terintegrasi untuk mengelola pendidikan anak usia dini dengan lebih efisien dan profesional.
          </p>
          
          <div className="border-t border-slate-800 pt-8 w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-sm text-slate-500">
            <p>
              &copy; {new Date().getFullYear()} PAUDapp. Semua hak cipta dilindungi.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Syarat Penggunaan</a>
              <a href="#" className="hover:text-white transition-colors">Privasi</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
