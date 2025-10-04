import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Header.jsx';
import TrustedPartners from './Partner.jsx';
import Experience from './Experience.jsx';
import Detail from './Info.jsx';
function App() {

  return (
    <>
      <div>
        <Header />
      </div>
      <br/>
      <div>
        <TrustedPartners/>
      </div>
      <div>
        <Experience/>
      </div>
      <br/>
      <br/>
      <hr />
      <div>
        <Detail/>
      </div>
    </>
  )
}

export default App
