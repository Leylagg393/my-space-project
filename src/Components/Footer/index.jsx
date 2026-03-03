import Link from 'next/link'
import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='bg-black text-white border-t border-white/5 pt-20 pb-10 px-6 md:px-20'>
      <div className='max-w-7xl mx-auto'>
        
        <div className='grid grid-cols-1 md:grid-cols-4 gap-12 mb-20'>
          
          <div className='md:col-span-2'>
            <Link href="/" className='text-2xl font-black uppercase tracking-tighter'>
              Stellar<span className='text-blue-500'>Agency</span>
            </Link>
            <p className='mt-6 text-gray-500 max-w-sm text-sm leading-relaxed'>
              Ведущая технологическая корпорация по освоению дальнего космоса. 
              Мы прокладываем путь к звездам для будущих поколений человечества.
            </p>
          </div>

          <div>
            <h4 className='text-[10px] uppercase font-bold tracking-[0.3em] text-blue-500 mb-6'>Navigation</h4>
            <ul className='space-y-4 text-sm font-medium'>
              <li><Link href="/destinations" className='hover:text-blue-400 transition'>Destinations</Link></li>
              <li><Link href="/expeditions" className='hover:text-blue-400 transition'>Expeditions</Link></li>
              <li><Link href="/ships" className='hover:text-blue-400 transition'>Fleet</Link></li>
              <li><Link href="/agency" className='hover:text-blue-400 transition'>Agency</Link></li>
            </ul>
          </div>

          <div>
            <h4 className='text-[10px] uppercase font-bold tracking-[0.3em] text-blue-500 mb-6'>Contact</h4>
            <ul className='space-y-4 text-sm text-gray-400'>
              <li>Sector 7, Mars Base One</li>
              <li>contact@stellar.agency</li>
              <li className='text-white font-mono'>+7 (999) SPACE-01</li>
            </ul>
          </div>
        </div>

        <div className='pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6'>
          <div className='flex gap-8 text-[10px] uppercase font-bold tracking-widest text-gray-600'>
            <a href="#" className='hover:text-white transition'>Privacy Policy</a>
            <a href="#" className='hover:text-white transition'>Terms of Service</a>
            <a href="#" className='hover:text-white transition'>Cookie Settings</a>
          </div>
          
          <p className='text-[10px] uppercase font-bold tracking-widest text-gray-600'>
            © {currentYear} Stellar Corp. All systems operational.
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer