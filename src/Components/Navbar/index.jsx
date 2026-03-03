import Link from "next/link";

const Navbar = () => {
  return (

    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-black/60 border-b border-white/5">
      
      <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
        
        <div className="text-xl font-black tracking-[0.4em] text-white">
          STELLAR
        </div>

        <div className="flex gap-10 items-center">
          {[
            { name: "Home", path: "/" },
            { name: "Destinations", path: "/Destinations" },
            { name: "Expeditions", path: "/Expeditions" },
            { name: "Ships", path: "/Ships" },
            { name: "Agency", path: "/Agency" },
          ].map((link) => (
            <Link 
              key={link.path}
              href={link.path} 
              className="text-[10px] uppercase tracking-[0.2em] text-gray-400 hover:text-blue-400 hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.8)] transition-all duration-300"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2">
           <div className="w-1 h-1 rounded-full bg-blue-500 animate-pulse"></div>
           <span className="text-[8px] text-blue-500/70 tracking-widest uppercase">System Online</span>
        </div>
        
      </div>
    </nav>
  );
};

export default Navbar;