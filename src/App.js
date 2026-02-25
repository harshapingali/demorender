// import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
// import Registers from "./Registers";
// import Logins from "./Logins";
// import Home from "./Home";
// import Dashboard from "./Dashboard";

// function App() {
//   return (
//     <BrowserRouter>

//       <Link to="/reg">Register</Link><br/>
//       <Link to="/log">Login</Link><br/>

//       <Routes>
//         <Route path="/reg" element={<Registers />} />
//         <Route path="/log" element={<Logins />} />
//         <Route path="/h" element={<Home />} />
//         <Route path="/" element={<Dashboard />} />
//       </Routes>

//     </BrowserRouter>
//   );
// }

// export default App;

// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Logins from "./Logins";
// import Registers from "./Registers";
// import Admin from "./Admin";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Logins />} />
//         <Route path="/reg" element={<Registers />} />
//         <Route path="/admin" element={<Admin />} />  {/* ✅ */}
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;
function App()
{
  return(
    <>
    <h1>
      I am App
      </h1>

      


        
        <BrowserRouter>
            <Routes>
                <Route path="/reg" element={<Reg/>}/>
                <Route path="/h" element={<Home/>}/>
               
            </Routes>
        </BrowserRouter>
        
        
    

      </>
  )

}

export default App
