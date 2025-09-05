import React from 'react'
import nike from '../assets/nike.png'
import savat from '../assets/savat.png'

const Main = ({first_t, second_t, bg_color, btn_color}) => {
  return (
    <div className={`${bg_color} w-[350px] h-[510px] rounded-[20px] pt-[20px] pl-[20px] pr-[20px] shadow-[2px_2px_10px_1px_black]`}>
        <img className='w-[310px]' src={nike} alt="" />
        <h2 className='text-[#000000] font-[600] text-[18px] mt-[20px]'>{first_t}</h2>
        <h3 className='text-[#000000] font-[600] text-[17px] mt-[2px]'>{second_t}</h3>
        <p className='font-[400] text-[14px] mt-[20px]'>I lost left shoe, don’t need this one anymore. Please buy it.</p>
        <div className={`cursor-pointer ${btn_color} mt-[20px] flex w-[310px] h-[55px] border-[1px] border-[black] items-center pl-[20px] gap-[53px] shadow-[3px_3px_8px_4px_#000000] rounded-[20px]`}>
            <img className='w-[45px] h-[35px]' src={savat} alt="" />
            <div>
                <p className='font-[550] text-[#282727]' >Add to cart</p>
            </div>
        </div>
    </div>
  )
}

export default Main
