import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SearchBar from './components/SearchBar'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      {/* <PropertiesList />
      <PropertyForm /> */}
      <div className="flex items-center justify-center bg-gray-100 py-6 shadow-md rounded-2xl">
      <h1 className="text-2xl font-bold text-gray-800">
    Mini Property Listing Dashboard
      </h1>
    </div>
      <SearchBar />

    </div>
    </>
  )
}

export default App
