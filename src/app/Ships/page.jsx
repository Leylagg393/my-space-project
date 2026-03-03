import Link from 'next/link'
import React from 'react'

const Ships = () => {
    const ships_obj = [
        {id: 1, name : "NV-1 Starkiller", slogan: "Скорость. Маневренность. Неуязвимость.", characteristic : "Идеален для глубокой разведки."},
        {id: 2, name : "Atlas Heavy", slogan: "Ваш дом среди звезд.", characteristic : "Максимальная защита и комфорт для 50 пассажиров."}
    ]

  return (
    <div className='min-h-screen bg-black text-white pt-32 pb-20 px-6 md:px-20'>
        
        <div className='max-w-6xl mx-auto'>
            <header className='mb-20'>
                <span className='text-blue-500 uppercase tracking-[0.4em] text-[10px] font-bold'>
                    Orbital Fleet / 2026
                </span>
                <h1 className='text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none mt-4 text-white'>
                    Our <br /> Starfleet
                </h1>
                <p className='mt-8 text-gray-400 max-w-xl text-lg font-light border-l-2 border-blue-500 pl-6'>
                    Инженерные шедевры, способные преодолевать парсеки за считанные недели.
                </p>
            </header>

            <div className="ships grid grid-cols-1 md:grid-cols-2 gap-8">
                {ships_obj.map((ship)=>(
                    <Link href={`/Ships/${ship.id}`} key={ship.id} className="group"> 
                        <div className="ship border border-white/10 p-10 h-full flex flex-col justify-between transition-all duration-500 bg-zinc-900/50 backdrop-blur-sm hover:border-blue-500 hover:bg-zinc-800">
                            
                            <div>
                                <div className='flex justify-between items-start mb-10'>
                                    <span className='text-[10px] font-bold uppercase tracking-widest text-gray-500'>
                                        Model // 00{ship.id}
                                    </span>
                                    <div className='flex items-center gap-2'>
                                        <div className='w-2 h-2 rounded-full bg-blue-500 animate-pulse'></div>
                                        <span className='text-[10px] font-bold uppercase tracking-widest text-blue-500'>
                                            Ready
                                        </span>
                                    </div>
                                </div>

                                <h3 className='text-4xl font-black uppercase mb-4 group-hover:text-blue-400 transition-colors duration-300'>
                                    {ship.name}
                                </h3>
                                
                                <p className='text-xl italic font-medium mb-6 text-gray-300'>
                                    "{ship.slogan}"
                                </p>
                                
                                <div className='mt-6 pt-6 border-t border-white/5'>
                                    <p className='text-sm leading-relaxed text-gray-500 group-hover:text-gray-300 transition-opacity'>
                                        {ship.characteristic}
                                    </p>
                                </div>
                            </div>

                            <div className='mt-12 flex items-center text-[10px] font-bold uppercase tracking-[0.3em] text-blue-500'>
                                View Technical Specs 
                                <span className='ml-4 group-hover:translate-x-3 transition-transform duration-300'>→</span>
                            </div>

                        </div>
                    </Link>
                ))}
            </div>
        </div>
    </div>
  )
}

export default Ships