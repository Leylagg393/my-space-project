import Link from "next/link";

const Home = () => {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 bg-black overflow-hidden">
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[120px] pointer-events-none" />

      <h1 className="text-[12vw] md:text-[10vw] font-black leading-[0.8] tracking-tighter text-white drop-shadow-[0_10px_30px_rgba(255,255,255,0.2)]">
        BEYOND <br /> 
        <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">
          THE STARS
        </span>
      </h1>

      <p className="mt-10 max-w-lg text-gray-400 text-sm md:text-base uppercase tracking-[0.3em] font-light leading-relaxed">
        Путешествие в глубокий космос начинается здесь. <br />
        Ваше будущее среди созвездий.
      </p>
      <Link 
        href="/destinations" 
        className="mt-12 px-10 py-4 bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] rounded-full hover:bg-blue-500 hover:text-white transition-all duration-500 shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-blue-500/50"
      >
        Book a Mission
      </Link>

      <div className="absolute bottom-10 flex flex-col items-center gap-4 opacity-30">
        <span className="text-[8px] uppercase tracking-[0.5em]">Scroll to explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
      </div>

    </main>
  );
};

export default Home;