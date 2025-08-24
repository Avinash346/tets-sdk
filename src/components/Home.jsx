import React from 'react'
import Top from "./Top";
import Main from "./Main";

const Home = () => {
  return (
    <div>
      <div className=" flex flex-col  bg-gray-300 md:h-screen flex-grow  ">
              <Top />
              <Main />
            </div>
    </div>
  )
}

export default Home
