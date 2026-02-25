// // import { useState } from "react";
// // import axios from "axios";
// // import { useNavigate } from "react-router-dom";

// // function Logins() {
// //   const nav = useNavigate();

// //   const [data, setdata] = useState({
// //     username: "",
// //     password: ""
// //   });

// //   const change = (e) => {
// //     setdata({ ...data, [e.target.name]: e.target.value });
// //   };

// //   const submit = async () => {
// //     const res = await axios.post(
// //       "http://localhost:8080/login",
// //       data
// //     );
    

// //     alert(res.data);
// //     localStorage.setItem("uname",data.username)

// //     if (res.data === "Login Successful") {
// //       nav("/h");
// //     } else {
// //       nav("/log");
// //     }
// //   };

// //   return (
// //     <>
// //       <h2>Login</h2>

// //       <input
// //         name="username"
// //         placeholder="Username"
// //         onChange={change}
// //       /><br/>

// //       <input
// //         name="password"
// //         type="password"
// //         placeholder="Password"
// //         onChange={change}
// //       /><br/>

// //       <button onClick={submit}>Login</button>
// //     </>
// //   );
// // }

// // export default Logins;

// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// function Logins() {
//   const nav = useNavigate();

//   const [data, setData] = useState({
//     username: "",
//     password: ""
//   });

//   const change = (e) => {
//     setData({ ...data, [e.target.name]: e.target.value });
//   };

//   const submit = () => {
//     axios.post("http://localhost:8080/login", data)
//       .then(res => {
//         alert(res.data);

//         if (res.data === "Login Successful") {
//           nav("/admin");   // ✅ GO TO ADMIN PAGE
//         }
//       })
//       .catch(() => alert("Server error"));
//   };

//   return (
//     <>
//       <h2>Login</h2>

//       <input
//         name="username"
//         placeholder="Username"
//         onChange={change}
//       /><br/>

//       <input
//         name="password"
//         type="password"
//         placeholder="Password"
//         onChange={change}
//       /><br/>

//       <button onClick={submit}>Login</button>
//     </>
//   );
// }

// export default Logins;


import React, { useState } from 'react';
import axios from 'axios';

function Logins({ setToken, setUserId, setUser, setCurrentView }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await axios.post('http://localhost:8080/api/auth/login', form);
      localStorage.setItem('token', res.data.token);
      setToken(res.data.token);
      
      const payload = JSON.parse(atob(res.data.token.split('.')[1]));
      setUserId(payload.sub || payload.userId);
      setUser({ username: form.username });
      setCurrentView('admin'); // GO TO ADMIN
    } catch (err) {
      setError(err.response?.data || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4">
          <div className="card shadow-lg">
            <div className="card-body p-5 text-center">
              <h2 className="mb-4">Login</h2>
              
              {error && (
                <div className="alert alert-danger">{error}</div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <input 
                    className="form-control form-control-lg" 
                    placeholder="Username"
                    value={form.username} 
                    onChange={e => setForm({...form, username: e.target.value})}
                    required 
                  />
                </div>
                <div className="mb-4">
                  <input 
                    type="password" 
                    className="form-control form-control-lg" 
                    placeholder="Password"
                    value={form.password} 
                    onChange={e => setForm({...form, password: e.target.value})}
                    required 
                  />
                </div>
                <button 
                  type="submit" 
                  className="btn btn-primary btn-lg w-100 mb-3"
                  disabled={loading}
                >
                  {loading ? 'Signing In...' : 'Login'}
                </button>
              </form>

              <p className="text-muted mb-2">Don't have account?</p>
              <button 
                className="btn btn-link text-primary fw-bold"
                onClick={() => setCurrentView('register')}
              >
                Register Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Logins;
