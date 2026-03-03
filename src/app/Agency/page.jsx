import React from 'react'

const Agency = () => {
  const stats = [
    { label: "Успешных запусков", value: "412" },
    { label: "Основанных колоний", value: "12" },
    { label: "Безопасность полетов", value: "100%" },
    { label: "Лет опыта", value: "10+" }
  ];

  return (
    // bg-black — глубокий черный фон, text-white — основной белый текст
    <div className='min-h-screen bg-black text-white pt-32 pb-20 px-6 md:px-20'>
      <div className='max-w-6xl mx-auto'>
        
        {/* Секция: Манифест */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32'>
          <div className='relative'>
            {/* Декоративное свечение на фоне заголовка */}
            <div className='absolute -top-20 -left-20 w-64 h-64 bg-blue-600/10 rounded-full blur-[120px]'></div>
            
            <span className='relative z-10 text-blue-500 uppercase tracking-[0.4em] text-[10px] font-bold'>
              Established 2088 // System Integrity
            </span>
            <h1 className='relative z-10 text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none mt-4 italic'>
              WE MAKE <br /> SPACE <br /> <span className='text-blue-500'>ACCESSIBLE.</span>
            </h1>
          </div>
          
          <div className='border-l border-white/10 pl-10 py-4'>
            <p className='text-xl md:text-2xl font-light leading-relaxed text-gray-400'>
              Мы не просто строим корабли. Мы строим мосты между мирами. 
              Наша миссия — сделать человечество мультипланетарным видом, 
              сохраняя при этом <span className='text-white font-medium'>бескомпромиссные стандарты безопасности</span>.
            </p>
            <button className='mt-10 px-10 py-4 border border-white/20 text-white uppercase text-[10px] tracking-[0.3em] font-bold hover:bg-white hover:text-black transition-all duration-500 rounded-full'>
              View Codex
            </button>
          </div>
        </div>

        {/* Секция: Статистика (в темных карточках) */}
        <div className='grid grid-cols-2 md:grid-cols-4 gap-6 py-20 border-t border-b border-white/5'>
          {stats.map((item, index) => (
            <div key={index} className='p-8 bg-zinc-900/30 border border-white/5 rounded-3xl hover:border-blue-500/30 transition-all group text-center md:text-left'>
              <span className='block text-5xl md:text-6xl font-black tracking-tighter group-hover:text-blue-500 transition-colors'>
                {item.value}
              </span>
              <span className='text-[9px] uppercase font-bold tracking-[0.2em] text-gray-500 mt-3 block'>
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Секция: Цитата (Финальный акцент) */}
        <div className='mt-40 relative py-20 overflow-hidden rounded-[50px] border border-white/5 bg-gradient-to-b from-zinc-900/50 to-transparent'>
          <div className='relative z-10 text-center max-w-3xl mx-auto px-6'>
             <div className='text-blue-500 text-4xl mb-6 font-serif'>"</div>
             <p className='text-3xl md:text-4xl font-light italic text-gray-200 leading-tight'>
               Космос — это не предел. Это только начало нашей общей истории.
             </p>
             <span className='block mt-10 font-bold uppercase tracking-[0.4em] text-[10px] text-blue-500'>
               — Dr. Aris Thorne // CEO of Stellar
             </span>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Agency