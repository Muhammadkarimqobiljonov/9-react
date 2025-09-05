import React from 'react'
import Header from './components/Header'
import Main from './components/Main'

const App = () => {
  return (
    <div className='bg-gradient-to-l from-amber-800 to-blue-900 '>
      <div className='w-[1250px] mx-auto'>
        <div className='mb-[100px]'>
          <Header name={'Products'} />
        </div>

        <div className='flex justify-between mt-[30px]'>
          <Main bg_color="bg-[#CBCBCB]" btn_color="bg-[#A5A5A5]" first_t={'NIKE AIR FORCE 1 ‘07 (white/black)'} second_t={'$89.99'} />
          <Main bg_color="bg-[#5CA7FF]" btn_color="bg-[#FFC700]" first_t={'NIKE AIR FORCE 1 ‘07 (white/black)'} second_t={'$89.99'} />
          <Main bg_color="bg-[#D083FF]" btn_color="bg-[#00FFB2]" first_t={'NIKE AIR FORCE 1 ‘07 (white/black)'} second_t={'$89.99'} />
        </div>

        <div className='flex justify-between mt-[30px] pb-[100px]'>
          <Main bg_color="bg-[#FF99E2]" btn_color="bg-[yellow]" first_t={'NIKE AIR FORCE 1 ‘07 (white/black)'} second_t={'$89.99'} />
          <Main bg_color="bg-[#C5C1C7]" btn_color="bg-[#00FFB2]" first_t={'NIKE AIR FORCE 1 ‘07 (white/black)'} second_t={'$89.99'} />
          <Main bg_color="bg-[#5CFF62]" btn_color="bg-[#FFC700]" first_t={'NIKE AIR FORCE 1 ‘07 (white/black)'} second_t={'$89.99'} />
        </div>
      </div>
    </div>
  )
}

export default App
