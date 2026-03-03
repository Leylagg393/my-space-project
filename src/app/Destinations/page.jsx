import Link from "next/link";

const planets = [
  {
    id: "mars",
    name: "Mars",
    tag: "The Red Planet",
    desc: "Первая колония человечества за пределами Земли.",
    img: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?q=80&w=1000"
  },
  {
    id: "europa",
    name: "Europa",
    tag: "Icy Moon of Jupiter",
    desc: "Океаны под толщей льда, где возможна жизнь.",
    img: "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?q=80&w=1000"
  },
  {
    id: "saturn",
    name: "Saturn",
    tag: "The Ringed Giant",
    desc: "Величественные кольца и захватывающие виды.",
    img: "https://images.unsplash.com/photo-1614732484003-ef9881555dc3?q=80&w=1000"
  },
  
  {
    id: "neptune",
    name: "Neptune",
    tag: "The Blue Abyss",
    desc: "Далекий ледяной гигант на краю солнечной системы.",
    img: "https://upload.wikimedia.org/wikipedia/commons/6/63/Neptune_-_Voyager_2_%2829347980845%29_flatten_crop.jpg"
  }
];

const Destinations = () => {
  return (
    <main className="min-h-screen pt-32 pb-20 px-6 bg-black text-white">
      <div className="max-w-6xl mx-auto mb-16">
        <h1 className="text-5xl font-black tracking-tighter uppercase mb-4">
          Destinations
        </h1>
        <p className="text-gray-500 uppercase tracking-widest text-xs">
          Выберите свой следующий мир для исследования
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {planets.map((planet) => (
          <Link href={`/Destinations/${planet.id}`} key={planet.id} className="group">
            <div className="relative h-[400px] rounded-[40px] overflow-hidden border border-white/5 bg-zinc-900 transition-all duration-500 hover:border-blue-500/50 hover:shadow-[0_0_40px_rgba(59,130,246,0.1)]">
              
              <img 
                src={planet.img} 
                alt={planet.name} 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" 
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-0 left-0 p-10 w-full">
                <span className="text-blue-400 text-[10px] uppercase tracking-[0.3em] font-bold">
                  {planet.tag}
                </span>
                <h2 className="text-4xl font-bold mt-2 group-hover:translate-x-2 transition-transform">
                  {planet.name}
                </h2>
                <p className="text-gray-400 mt-4 text-sm max-w-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  {planet.desc}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
};

export default Destinations;