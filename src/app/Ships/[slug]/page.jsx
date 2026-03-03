import React from 'react'
import Link from 'next/link'

const shipsData = {
  "1": {
    name: "NV-1 Starkiller",
    class: "Deep Space Interceptor",
    slogan: "Скорость. Маневренность. Неуязвимость.",
    description: "Спроектирован для работы в условиях экстремальной гравитации и высокоскоростной разведки. Оснащен двигателем на антиматерии пятого поколения.",
    specs: { speed: "Mach 25", crew: "2 Pilots", autonomy: "180 Days", shield: "Plasma Level 4" },
    image: "https://images.unsplash.com/photo-1579910541108-d266e768e379?q=80&w=1000"
  },
  "2": {
    name: "Atlas Heavy",
    class: "Galactic Freighter",
    slogan: "Ваш дом среди звезд.",
    description: "Тяжелый транспортный крейсер, предназначенный для перевозки колонистов и ресурсов на дальние рубежи. Обладает усиленным корпусом и системой жизнеобеспечения замкнутого цикла.",
    specs: { speed: "Mach 8", crew: "12 Crew / 50 Pax", autonomy: "2 Years", shield: "Titanium Hull" },
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1000"
  }
};

async function ShipDetail({params}){
    const {id} = await params;
    const ship = shipsData[String(id)];

    if(!ship) return (
      <div className="bg-black min-h-screen text-white flex items-center justify-center italic">
        [ Error: Ship Blueprint Not Found ]
      </div>
    );

    return (
        <main className="min-h-screen bg-black text-white pt-32 pb-20 px-6 md:px-20 relative">
            <div className='absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[120px] -z-10'></div>

            <div className="max-w-6xl mx-auto">
                <Link href="/ships" className="text-blue-500 text-[10px] uppercase tracking-[0.4em] font-bold hover:text-white transition-all">
                   ← Return to Fleet
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16 items-center">
                    
                    <div>
                        <span className="text-gray-500 text-[10px] uppercase tracking-widest border border-white/10 px-3 py-1 rounded-md">
                           {ship.class}
                        </span>
                        
                        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mt-6 leading-none">
                           {ship.name}
                        </h1>
                        
                        <p className="text-xl italic text-blue-400 mt-4 italic font-light">
                           "{ship.slogan}"
                        </p>
                        
                        <p className="mt-8 text-gray-400 leading-relaxed text-lg border-l-2 border-blue-500 pl-6">
                           {ship.description}
                        </p>

                        <div className="grid grid-cols-2 gap-6 mt-12 border-t border-white/5 pt-10">
                            {Object.entries(ship.specs).map(([key, value]) => (
                                <div key={key} className="bg-zinc-900/40 p-5 rounded-2xl border border-white/5">
                                    <p className="text-[9px] uppercase text-gray-500 tracking-widest mb-1">{key}</p>
                                    <p className="text-xl font-mono font-bold text-white uppercase">{value}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative group">
                        <img 
                          src={ship.image} 
                          alt={ship.name} 
                          className="w-full aspect-[4/5] object-cover rounded-[40px] border border-white/10 shadow-2xl opacity-80 group-hover:opacity-100 transition-all duration-700"
                        />
                        <div className="absolute bottom-6 left-6 bg-black/60 backdrop-blur-md border border-white/10 p-4 rounded-2xl">
                           <p className="text-[8px] uppercase tracking-widest text-gray-400">Authentic Visual</p>
                           <p className="text-[10px] font-mono">MODEL-ID: 00{id}-ALPHA</p>
                        </div>
                    </div>

                </div>
            </div>
        </main>
    )
}

export default ShipDetail;