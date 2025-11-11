import React from 'react'

export const Navbar = () => {
  return (
      <div className='w-full h-[3vw] px-10 py-8  uppercase font-semibold bg-black text-white flex text-2xl items-center justify-between'>
        <div >logo</div>
          <div className="md:block flex lg:flex lg:gap-5 gap-5  ">
            <a href="home">Home</a>
            <a href="about">About</a>
            <a href="contact">Contact</a>
          </div>
      </div>
  )
}
