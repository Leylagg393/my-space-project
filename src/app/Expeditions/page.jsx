import Link from 'next/link'
import React from 'react'

const Expeditions = () => {
    const cards_obj = [
       {id: 1, name : 'Project "Red Dawn"' , tag: "Mars Sector", description : "Создание первого постоянного аванпоста в долине Маринера. Подготовка почвы для будущих поколений."},
       {id: 2, name : 'Operation "Deep Abyss"' , tag: "Jupiter System", description : "Погружение под ледяной щит спутника Юпитера. Поиск признаков биологической активности в океане."},
       {id: 3, name : 'Mission "Ring Master"' , tag: "Saturn Rings", description : "Сверхсложная стыковка с ледяными обломками колец для добычи редких изотопов."}
    ]

  return (
    <div className='min-h-screen bg-black text-white pt-32 pb-20 px-6 md:px-20'>
        
        <div className='max-w-4xl mb-20'>
            <span className='text-blue-500 uppercase tracking-[0.4em] text-[10px] font-bold'>
                Strategic Mission Briefing
            </span>
            <h1 className='text-5xl md:text-7xl font-black uppercase tracking-tighter mt-4 leading-none'>
                Active Strategic <br /> Missions
            </h1>
            <p className='mt-6 text-gray-500 max-w-xl text-lg font-light'>
                Присоединяйтесь к операциям по освоению дальнего космоса. 
                Каждая миссия — это шаг в неизвестность.
            </p>
        </div>

        <div className="max-w-5xl space-y-6">
           {cards_obj.map((card)=>(
            <Link href={`/expeditions/${card.id}`} key={card.id} className="block group"> 
                <div className="relative overflow-hidden border border-white/10 p-10 rounded-[32px] bg-zinc-900/50 backdrop-blur-sm transition-all duration-500 hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)]">
                    
                    <div className="absolute top-10 right-10 text-white/5 text-6xl font-black group-hover:text-blue-500/10 transition-colors">
                        0{card.id}
                    </div>

                    <div className="relative z-10">
                        <span className="text-blue-400 text-[10px] uppercase tracking-widest font-bold">
                            {card.tag || "Classified Sector"}
                        </span>
                        
                        <h3 className="text-3xl font-bold mt-2 group-hover:translate-x-2 transition-transform duration-300">
                            {card.name} 
                        </h3>
                        
                        <p className="text-gray-400 mt-4 max-w-2xl text-sm leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                            {card.description} 
                        </p>

                        <div className="mt-8 flex items-center text-[10px] uppercase tracking-widest font-bold text-blue-500">
                            View Mission Details 
                            <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
                        </div>
                    </div>
                </div>
            </Link>
           ))}
        </div>
    </div>
  )
}

export default Expeditions