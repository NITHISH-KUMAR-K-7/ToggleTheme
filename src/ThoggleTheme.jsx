import React, { useState, useEffect } from 'react'
import {Moon,Sun} from 'lucide-react'

function ThoggleTheme() {

     const [theme, setTheme] = useState(() => {
       return localStorage.getItem("theme") || "light";
     });

      useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
        localStorage.setItem("theme", theme);
      }, [theme]);
      
     const thoggletheme = () => {
       setTheme((prev) => (prev === "light" ? "dark" : "light"));
     };

  return (
    <>
      <div className="min-h-screen flex items-center  justify-center  flex-col gap-4 bg-white dark:bg-gray-700 transition-colors duration-300">
        <button
          className="rounded-full p-2 shadow-md shadow-purple-400 text-gray-600 hover:text-purple-400 transition-all ease-in-out cursor-pointer
         dark:bg-white dark:shadow-amber-400 dark:hover:text-amber-400"
          onClick={thoggletheme}
        >
          {theme === "dark" ? <Moon /> : <Sun />}
        </button>

        <div className="dark:text-white">
          {theme === "light" ? "☀ Bright Mode" : "🌙 Dark Mode"}
        </div>
        <h1 className='dark:text-white'>Nithish kumar K</h1>
      </div>
    </>
  );
}


export default ThoggleTheme







