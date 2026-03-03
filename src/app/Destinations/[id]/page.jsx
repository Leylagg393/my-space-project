import React from 'react'
import Link from 'next/link'

const planetsData = {
  "mars": {
    name: "Mars",
    tag: "The Red Planet",
    desc: "Первая колония человечества за пределами Земли. Огромные каньоны, пылевые бури и надежда на новую жизнь.",
    img: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?q=80&w=1000",
    distance: "225M km",
    gravity: "3.71 m/s²"
  },
  "europa": {
    name: "Europa",
    tag: "Icy Moon of Jupiter",
    desc: "Океаны под толщей льда, где возможна жизнь. Самое вероятное место для поиска внеземных организмов.",
    img: "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?q=80&w=1000",
    distance: "628M km",
    gravity: "1.31 m/s²"
  },
  "saturn": {
    name: "Saturn",
    tag: "The Ringed Giant",
    desc: "Величественные кольца и захватывающие виды. Газовый гигант с уникальной системой спутников.",
    img: "https://images.unsplash.com/photo-1614732484003-ef9881555dc3?q=80&w=1000",
    distance: "1.2B km",
    gravity: "10.44 m/s²"
  },
  "neptune": {
    name: "Neptune",
    tag: "The Blue Abyss",
    desc: "Далекий ледяной гигант на краю солнечной системы. Планета вечных штормов и алмазных дождей.",
    img: "https://upload.wikimedia.org/wikipedia/commons/6/63/Neptune_-_Voyager_2_%2829347980845%29_flatten_crop.jpg",
    distance: "4.3B km",
    gravity: "11.15 m/s²"
  }
};

export default async function PlanetDetail({ params }) {
  const { id } = await params;
  const planet = planetsData[id]; 

  if (!planet) {
    return <div className="min-h-screen bg-black text-white pt-40 text-center">Planet {id} not found</div>;
  }

  return (
    <main className="min-h-screen bg-black text-white pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        
       
        <Link href="/destinations" className="text-blue-500 uppercase tracking-widest text-[10px] font-bold hover:text-white transition-colors">
          ← Back to Destinations
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-12 items-center">
          
         
          <div className="relative z-10">
            <span className="text-blue-500 uppercase tracking-[0.4em] text-[10px] font-bold">
              Mission Briefing
            </span>
            <h1 className="text-7xl md:text-9xl font-black uppercase tracking-tighter leading-none mt-4">
              {planet.name}
            </h1>
            <p className="text-xl italic text-gray-400 mt-6">{planet.tag}</p>
            <p className="mt-8 text-gray-500 leading-relaxed text-lg max-w-xl">
              {planet.desc}
            </p>

           
            <div className="flex gap-12 mt-12 border-t border-white/10 pt-10">
              <div>
                <p className="text-[10px] uppercase text-gray-600 tracking-widest mb-1">Distance</p>
                <p className="text-2xl font-mono">{planet.distance}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase text-gray-600 tracking-widest mb-1">Gravity</p>
                <p className="text-2xl font-mono">{planet.gravity}</p>
              </div>
            </div>
          </div>

          
          <div className="relative">
            
            <div className="absolute inset-0 bg-blue-600/20 rounded-full blur-[120px] scale-75 animate-pulse" />
            
            <img 
              src={planet.img} 
              alt={planet.name} 
              className="relative z-10 w-full aspect-square object-cover rounded-full border border-white/10 shadow-2xl"
            />
          </div>

        </div>
      </div>
    </main>
  );
}