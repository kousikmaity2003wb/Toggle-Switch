
import { useState } from "react"

const ToggleSwitch = () => {
    const[isOn,setIson]=useState(false)

    const handleToggleSwitch=()=>{
        setIson(!isOn)
    }

  return (
    <div 
      onClick={handleToggleSwitch}
      className={`w-32 h-16 flex items-center rounded-full p-2 cursor-pointer transition-all duration-300 ${
        isOn ? "bg-green-500" : "bg-gray-400"
      }`}
    >
        <div
          className={`w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md transition-all duration-300 ${
            isOn ? "translate-x-16" : "translate-x-0"
          }`}
        >
            <span className="text-sm font-bold uppercase text-gray-800">
            {isOn?"on":"off"}
            </span>
        </div>

    </div>
  )
}

export default ToggleSwitch
