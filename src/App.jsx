import React from 'react'

const App = () => {
  return (
    <div className='flex justify-center'>
      <div className='bg-gray-300 h-[100vh] w-[800px]'>
        <div className='flex justify-center pt-[140px]'>
          <div className='w-[456px] h-[287px] bg-white shadow-[1px_1px_10px_1px_gray] rounded-[20px]'>
            <div className='ml-[40px] mt-[30px]'>
              <h2 className='text-[15px] mt-[12px] text-black font-sans'>Hello my name is: <span className='text-yellow-300'>name</span> </h2>
              <h2 className='text-[15px] mt-[12px] text-black font-sans'>This is the day: <span className='text-yellow-300'>12.12.2024</span></h2>
              <h2 className='text-[15px] mt-[12px] text-black font-sans'>A random number from 0 to 100: </h2>
              <div className='flex justify-center'>
                <h1 className='text-[100px] text-black mt-[0px] font-serif font-[600]'>77</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='bg-black h-[100vh] w-[800px]'>
        <div className='flex justify-center pt-[140px]'>
          <div className='w-[456px] h-[287px] bg-gray-600 rounded-[20px]'>
            <div className='ml-[40px] mt-[30px]'>
              <h2 className='text-[15px] mt-[12px] text-white font-sans'>Hello my name is: <span className='text-yellow-300'>name</span> </h2>
              <h2 className='text-[15px] mt-[12px] text-white font-sans'>This is the day: <span className='text-yellow-300'>12.12.2024</span></h2>
              <h2 className='text-[15px] mt-[12px] text-white font-sans'>A random number from 0 to 100: </h2>
              <div className='flex justify-center'>
                <h1 className='text-[100px] text-white mt-[0px] font-serif'>77</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
