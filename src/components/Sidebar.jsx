import React, { useState } from 'react';
import { BarChart4, User, Settings} from 'lucide-react';

import { Link } from 'react-router';

const Sidebar = () => {
  const [activeItem, setActiveItem] = useState('Overview');

  const menuItems = [
    { name: 'Overview', icon: <BarChart4 size={20} /> },
    { name: 'Profile', icon: <User size={20} /> },
    { name: 'Settings', icon: <Settings size={20} /> },
  ];

  return (
    <aside className="w-60 bg-[#1e2a78] text-white h-screen p-4 pr-0 relative">
      
      
      <Link to='/'>
      <h1 className="text-3xl md:text-4xl font-bold text-white cursor-pointer mb-6">Qips</h1>
     </Link> 
      <ul className="space-y-4">
        {menuItems.map((item) => (
          <li
            key={item.name}
            onClick={() => setActiveItem(item.name)}
            className={`flex items-center gap-3 pl-4 py-2 pr-0 rounded-lg cursor-pointer transition relative z-10
              rounded-l-full
              ${activeItem === item.name ? 'text-black font-bold' : 'hover:bg-slate-700'}
            `}
          >
            {activeItem === item.name && (
              <>
                {/* Main pill background */}
                <span className="absolute inset-0  w-full h-full bg-[#f3f4f6] z-[-1] rounded-l-full transition-all duration-300"></span>

                {/* Top liquid bump */}
                <span className="absolute top-[-20px] right-0 w-7 h-5 bg-transparent rounded-br-[20px] shadow-[5px_5px_0_5px_#f3f4f6] z-[-1]"></span>

                {/* Bottom liquid bump */}
                <span className="absolute bottom-[-20px] right-0 w-7 h-5 bg-transparent rounded-tr-[20px] shadow-[5px_-5px_0_5px_#f3f4f6] z-[-1]"></span>
              </>
            )}

            {item.icon}
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;








// import React, { useState } from 'react';
// import { BarChart4, User, Settings } from 'lucide-react';

// const Sidebar = () => {
//   const [activeItem, setActiveItem] = useState('Overview');

//   const menuItems = [
//     { name: 'Overview', icon: <BarChart4 size={20} /> },
//     { name: 'Profile', icon: <User size={20} /> },
//     { name: 'Settings', icon: <Settings size={20} /> },
//   ];

//   return (
//     <aside className="w-60 bg-[#1e2a78] text-white h-screen p-4 relative">
//       <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">Qips</h1>
//       <ul className="space-y-4">
//         {menuItems.map((item) => (
//           <li
//             key={item.name}
//             onClick={() => setActiveItem(item.name)}
//             className={`flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition relative z-10
//               ${activeItem === item.name ? 'text-black font-bold' : 'hover:bg-slate-700'}
//             `}
//           >
//             {/* Curved Liquid Background */}
//             {activeItem === item.name && (
//               <span className="absolute inset-0 -left-2 w-full h-full bg-cyan-300 z-[-1] rounded-l-full
//                 before:content-[''] before:absolute before:top-1/2 before:right-[-20px] before:-translate-y-1/2
//                 before:w-8 before:h-8 before:bg-cyan-300 before:rounded-full before:blur-[8px] before:opacity-80">
//               </span>
//             )}

//             {item.icon}
//             <span>{item.name}</span>
//           </li>
//         ))}
//       </ul>
//     </aside>
//   );
// };

// export default Sidebar;





//GROK BELOW // // src/Sidebar.jsx
// import React, { useState } from 'react';
// import { BarChart4, User, Settings } from 'lucide-react';

// const Sidebar = () => {
//   const [activeItem, setActiveItem] = useState('Overview'); // Keeps track of the clicked item

//   const menuItems = [
//     { name: 'Overview', icon: <BarChart4 size={20} /> },
//     { name: 'Profile', icon: <User size={20} /> },
//     { name: 'Settings', icon: <Settings size={20} /> },
//   ];

//   return (
//     <aside className="w-60 bg-navy text-white h-screen p-4">
//       <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">Qips</h1>
//       <ul className="space-y-4">
//         {menuItems.map((item) => (
//           <li
//             key={item.name}
//             onClick={() => setActiveItem(item.name)}
//             className={`flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition relative ${
//               activeItem === item.name
//                 ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md selected-nav'
//                 : 'hover:bg-slate-700'
//             }`}
//           >
//             {item.icon}
//             <span>{item.name}</span>
//           </li>
//         ))}
//       </ul>
//     </aside>
//   );
// };

// export default Sidebar;








// import React, { useState } from 'react'
// import { BarChart4, User, Settings } from 'lucide-react'

// const Sidebar = () => {
//   const [activeItem, setActiveItem] = useState('Overview') // Keeps track of the clicked item

//   const menuItems = [
//     { name: 'Overview', icon: <BarChart4 size={20} /> },
//     { name: 'Profile', icon: <User size={20} /> },
//     { name: 'Settings', icon: <Settings size={20} /> }
//   ]

//   return (
//     <aside className="w-60 bg-navy text-white h-screen p-4">
//       <h1 className='text-3xl md:text-4xl font-bold text-white mb-6'>Qips</h1>
//       <ul className="space-y-4">
//         {menuItems.map(item => (
//           <li
//             key={item.name}
//             onClick={() => setActiveItem(item.name)} // When clicked, set this as active
//             className={`flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition 
//               ${
//                 activeItem === item.name
//                   ? 'bg-linear-to-r from-blue-500 to-white text-white shadow-md' // If active, show blue bg
//                   : 'hover:bg-slate-700' // If not active, just hover effect
//               }`}
//           >
//             {item.icon}
//             <span>{item.name}</span>
//           </li>
//         ))}
//       </ul>
//     </aside>
//   )
// }

// export default Sidebar




// import React from 'react'

// import {
//   LayoutDashboard,
//   User,
//   Settings
// } from 'lucide-react';

// const Sidebar = () => {
//   return (
//     <aside className="md:w-64  bg-white shadow-md p-4 flex  flex-col align-center pl-5">
//         <h2 className='text-3xl md:text-4xl font-bold text-blue-600 mb-4'>Qips</h2>
//         <ul className="space-y-2 pl-6 flex flex-col gap-6 mt-2">
//           <li className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 cursor-pointer"><LayoutDashboard className="w-5 h-5" />
//           <span>Overview</span></li>

//           <li className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 cursor-pointer"><User className="w-5 h-5" />
//           <span>Profile</span></li>

//           <li className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 cursor-pointer"><Settings className="w-5 h-5" />
//           <span>Settings</span></li>
//         </ul>
//       </aside>
//   )
// }

// export default Sidebar