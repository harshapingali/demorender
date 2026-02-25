// // // import axios from "axios"
// // // import {useState} from "react"

// // // function Home(){

// // //     const name = localStorage.getItem("uname")
// // //     const [details, setDetails] = useState({})

// // //     const vDetails = async () => {
// // //         console.log("hi")
// // //         const res = await axios.get(`http://localhost:8080/vdetails?data=${name}`)
// // //         console.log(res)
// // //         setDetails(res.data)
// // //     }

// // //     return(
// // //         <>
// // //           <h1>you are at home</h1>
// // //           <button onClick={vDetails}>view details</button>
// // //           <p>{details.username}</p>
// // //           <p>{details.email}</p>
// // //           <p>{details.password}</p>
// // //         </>
// // //     )
// // // }

// // // export default Home;
// // // import axios from "axios"
// // // import {useState} from "react"

// // // function Home(){

// // //     const name = localStorage.getItem("uname")
// // //     const [details, setDetails] = useState({})

// // //     // const vDetails = async () => {
// // //     //     console.log("hi")
// // //     //     const res = await axios.get(`http://localhost:8080/vdetails?data=${name}`)
// // //     //     console.log(res)
// // //     //     setDetails(res.data)
// // //     // }
// // //     const vDetails = async () => {
// // //   try {
// // //     const name = localStorage.getItem("uname");

// // //     const res = await axios.get(
// // //       `http://localhost:8080/vdetails/${name}`
// // //     );

// // //     setDetails(res.data);
// // //   } catch (err) {
// // //     console.error(err);
// // //     alert("Error fetching details");
// // //   }
// // // };


// // //     return(
// // //         <>
// // //           <h1>you are at home</h1>
// // //           <button onClick={vDetails}>view details</button>
// // //           <p>{details.username}</p>
// // //           <p>{details.email}</p>
// // //           <p>{details.password}</p>
// // //         </>
// // //     )
// // // }

// // // export default Home;
// // import { useState } from "react";
// // import axios from "axios";

// // function Home() {
// //   const name = localStorage.getItem("uname");   // ✔ correct
// //   const [details, setDetails] = useState(null);
// //   const [loading, setLoading] = useState(false);

// //   const vDetails = async () => {
// //     try {
// //       setLoading(true);
// //       console.log("Fetching details for:", name);

// //       const res = await axios.get(
// //         `http://localhost:8080/vdetails/${name}`
// //       );

// //       console.log("Response:", res.data);
// //       setDetails(res.data);
// //     } catch (err) {
// //       console.error(err);
// //       alert("Failed to fetch details");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div>
// //       <h1>you are at home</h1>

// //       {/* IMPORTANT */}
// //       <button onClick={vDetails}>View details</button>

// //       {loading && <p>Loading...</p>}

// //       {details && (
// //         <div>
// //           <p><b>Username:</b> {details.username}</p>
// //           <p><b>Email:</b> {details.email}</p>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// // export default Home;



// import { useEffect, useState } from "react";
// import axios from "axios";
// import "./cart.css";

// function Home() {
//   const [fruits, setFruits] = useState([]);

//   useEffect(() => {
//     axios.get("http://localhost:8080/fruits")
//       .then(res => setFruits(res.data));
//   }, []);

//   return (
//     <div className="page">
//       <h2>Fruit Store</h2>

//       <div className="cart">
//         {fruits.map(f => (
//           <div className="card" key={f.id}>
//             <h3>{f.name}</h3>
//             <p>₹ {f.price}</p>
//             <small>{f.benefits}</small>
//             <button onClick={() => alert("Bought " + f.name)}>
//               Buy
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Home;

import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function Home() {
  const [expenses, setExpenses] = useState([]);
  const [data, setData] = useState({
    title: "",
    amount: "",
    category: ""
  });

  const change = e =>
    setData({ ...data, [e.target.name]: e.target.value });

  const load = () => {
    axios.get("http://localhost:8080/api/expenses")
      .then(res => setExpenses(res.data));
  };

  const submit = () => {
    axios.post("http://localhost:8080/api/expenses", data)
      .then(() => {
        alert("Expense Added");
        setData({ title: "", amount: "", category: "" });
        load();
      });
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <div className="card">
        <input name="title" placeholder="Title" onChange={change} />
        <input name="amount" placeholder="Amount" onChange={change} />
        <input name="category" placeholder="Category" onChange={change} />
        <button onClick={submit}>Add Expense</button>
      </div>

      {expenses.map(e => (
        <div className="expense" key={e.id}>
          <b>{e.title}</b>
          <span>₹{e.amount}</span>
          <small>{e.category}</small>
        </div>
      ))}
    </div>
  );
}

export default Home;


