// import React, { useState } from "react";

// function DarkModeTest() {
//   const [isDark, setIsDark] = useState(false);

//   const toggleTheme = () => {
//     setIsDark(!isDark);
//     document.documentElement.classList.toggle("dark");
//   };

//   return (
//     <div
//       className="min-h-screen flex flex-col items-center justify-center
//                     bg-red-500 dark:bg-green-500 transition-colors duration-300"
//     >
//       <h1 className="text-3xl font-bold text-white mb-4">
//         Tailwind Dark Mode Test
//       </h1>

//       <button
//         onClick={toggleTheme}
//         className="px-6 py-2 rounded bg-black text-white dark:bg-white dark:text-black"
//       >
//         Toggle Theme
//       </button>
//     </div>
//   );
// }

// export default DarkModeTest;




import React, { useState } from "react";

function DarkModeTest() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div
      className="min-h-screen bg-red-500 dark:bg-green-500
                    flex items-center justify-center transition-colors duration-300"
    >
      <button
        onClick={toggleTheme}
        className="px-6 py-2 bg-black text-white dark:bg-white dark:text-black"
      >
        Toggle Theme
      </button>
    </div>
  );
}

export default DarkModeTest;
