import { useEffect, useState } from 'react';
import { RespuestaTecTec } from './types';

function App() {
  const [data, setData] = useState<RespuestaTecTec | null>(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const respuesta = await fetch('/api/servicios.json');
        if (!respuesta.ok) throw new Error('Error de conexión');
        const resultado: RespuestaTecTec = await respuesta.json();

        setTimeout(() => {
          setData(resultado);
          setCargando(false);
        }, 1000);
      } catch (error) {
        console.error(error);
        setCargando(false);
      }
    };
    obtenerDatos();
  }, []);

  if (cargando) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#030712]">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500 border-r-4 border-r-transparent"></div>
          <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 font-sans selection:bg-blue-500/30 relative overflow-hidden">
      {/* Fondo Dinámico con micro-animaciones */}
      <div className="absolute top-0 -left-4 w-[500px] h-[500px] bg-blue-600/20 rounded-full mix-blend-screen filter blur-[150px] animate-blob pointer-events-none"></div>
      <div className="absolute top-0 -right-4 w-[500px] h-[500px] bg-violet-600/20 rounded-full mix-blend-screen filter blur-[150px] animate-blob animation-delay-2000 pointer-events-none"></div>
      <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-indigo-600/20 rounded-full mix-blend-screen filter blur-[150px] animate-blob animation-delay-4000 pointer-events-none"></div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navbar Premium Responsive */}
        <nav className="sticky top-0 z-50 w-full backdrop-blur-xl bg-[#0f172a]/80 border-b border-white/10 shadow-lg">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
            <span className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent cursor-default drop-shadow-md">
              TECTEC
            </span>
            <div className="flex gap-4 sm:gap-8 text-xs sm:text-sm font-medium text-slate-300 items-center">
              
              <a href="#servicios" className="relative group hover:text-white transition-colors tracking-wide py-2 hidden sm:block">
                <span>Servicios</span>
                <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-blue-400 to-violet-500 group-hover:w-full transition-all duration-300 rounded-full opacity-0 group-hover:opacity-100"></span>
              </a>
              
              <a href="https://facundomala-porfolio.framer.website/" target="_blank" rel="noopener noreferrer" className="relative group hover:text-white transition-colors tracking-wide py-2 hidden sm:block">
                <span>Proyectos</span>
                <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-blue-400 to-violet-500 group-hover:w-full transition-all duration-300 rounded-full opacity-0 group-hover:opacity-100"></span>
              </a>
              
              <a href="https://wa.me/message/W73CHKPRKJJ7L1" target="_blank" rel="noopener noreferrer" className="relative inline-flex h-9 sm:h-10 items-center justify-center overflow-hidden rounded-full p-[1px] group shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-shadow">
                <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#3b82f6_50%,#E2CBFF_100%)] opacity-70 group-hover:opacity-100 transition-opacity" />
                <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-[#030712] px-5 sm:px-7 py-1 text-xs sm:text-sm font-semibold tracking-wide text-white backdrop-blur-3xl transition-colors group-hover:bg-slate-900/90">
                  Contacto
                </span>
              </a>

            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-24 flex-grow">
          {/* Hero Section */}
          <header className="mb-16 md:mb-24 text-center md:text-left max-w-4xl">
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-sm">
              <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-blue-400">
                Soluciones de Vanguardia
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 md:mb-8 leading-tight tracking-tighter text-white">
              <span className="block">Impulsando tu negocio</span>
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">
                hacia el futuro digital.
              </span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-slate-400 leading-relaxed font-light max-w-2xl mx-auto md:mx-0">
              {data?.descripcion}
            </p>
          </header>

          {/* Grid de Servicios */}
          <section id="servicios" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data?.servicios.map((servicio, index) => (
              <div
                key={servicio.id}
                className="group relative bg-[#0f172a]/60 p-8 rounded-[2rem] border border-white/5 hover:border-blue-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_40px_rgb(59,130,246,0.15)] backdrop-blur-sm overflow-hidden flex flex-col h-full"
                style={{ animationFillMode: 'both', animationDelay: `${index * 100}ms` }}
              >
                {/* Brillo en hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-8">
                    <div className="h-14 w-14 bg-blue-500/10 rounded-2xl flex items-center justify-center group-hover:bg-blue-500 group-hover:shadow-lg group-hover:shadow-blue-500/40 transition-all duration-300">
                      <span className="text-blue-400 group-hover:text-white text-xl font-bold">0{servicio.id}</span>
                    </div>
                    <span className={`text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full font-bold border ${servicio.estado === 'Activo'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      : servicio.estado === 'En progreso'
                        ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}>
                      {servicio.estado}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold mb-6 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-violet-400 transition-all duration-300 tracking-tight">
                    {servicio.titulo}
                  </h3>

                  <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-white/5">
                    {servicio.tecnologias.map((tech) => (
                      <span key={tech} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-white/5 text-slate-300 border border-white/5 group-hover:bg-white/10 group-hover:text-white transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </section>
        </main>

        <footer className="py-8 border-t border-white/5 text-center text-slate-500 text-sm backdrop-blur-md">
          <p className="font-medium tracking-wide">© 2026 {data?.agencia}. Diseñado con un stack hiper-moderno.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
