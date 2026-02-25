// // import { Link } from "react-router-dom";

// // function Dashboard() {
// //     return (
// //         <div className="container mt-5">
// //             <div className="card shadow p-4 text-center">
// //                 <h1 className="mb-4 text-primary">
// //                     Welcome to your Dashboard
// //                 </h1>

// //                 <Link to="/reg" className="btn btn-success me-3">
// //                     Register
// //                 </Link>

// //                 <Link to="/log" className="btn btn-primary">
// //                     Login
// //                 </Link>
// //             </div>
// //         </div>
// //     );
// // }

// // export default Dashboard;

// import { Link } from "react-router-dom";

// function Dashboard() {
//   return (
//     <div style={{ marginTop: "50px", textAlign: "center" }}>
//       <h1>Welcome</h1>

//       <Link to="/register">
//         <button>Registers</button>
//       </Link>

//       <Link to="/login">
//         <button style={{ marginLeft: "10px" }}>Login</button>
//       </Link>
//     </div>
//   );
// }

// export default Dashboard;

import { Link } from "react-router-dom";
import "./App.css";

function Dashboard() {
  return (
    <div className="center">
      <h1>Expense Tracker</h1>

      <Link to="/register">
        <button>Register</button>
      </Link>

      <Link to="/login">
        <button style={{ marginLeft: "10px" }}>Login</button>
      </Link>
    </div>
  );
}

export default Dashboard;
