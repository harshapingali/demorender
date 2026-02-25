// // import { useState } from "react";
// // import axios from "axios";
// // import { useNavigate } from "react-router-dom";

// // function Registers() {
// //   const nav = useNavigate();

// //   const [data, setData] = useState({
// //     username: "",
// //     email: "",
// //     password: ""
// //   });

// //   const change = (e) => {
// //     setData({ ...data, [e.target.name]: e.target.value });
// //   };

// //   const submit = async (e) => {
// //     e.preventDefault();

// //     const res = await axios.post(
// //       "http://localhost:8080/reg",
// //       data
// //     );

// //     alert(res.data);
// //     nav("/log");
// //   };

// //   return (
// //     <>
// //       <h2>Register</h2>

// //       <input name="username" placeholder="Username" onChange={change} /><br/>
// //       <input name="email" placeholder="Email" onChange={change} /><br/>
// //       <input name="password" type="password" placeholder="Password" onChange={change} /><br/>

// //       <button onClick={submit}>Register</button>
// //     </>
// //   );
// // }

// // export default Registers;

// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// function Registers() {
//   const nav = useNavigate();
//   const [data, setData] = useState({ username: "", email: "", password: "" });

//   const change = e => setData({ ...data, [e.target.name]: e.target.value });

//   const submit = () => {
//     axios.post("http://localhost:8080/reg", data)
//       .then(res => {
//         alert(res.data);
//         nav("/");
//       });
//   };

//   return (
//     <>
//       <h2>Register</h2>
//       <input name="username" placeholder="Username" onChange={change} />
//       <input name="email" placeholder="Email" onChange={change} />
//       <input name="password" type="password" placeholder="Password" onChange={change} />
//       <button onClick={submit}>Register</button>
//     </>
//   );
// }

// export default Registers;

import React, { useState } from 'react';
import axios from 'axios';

function Registers({ setToken, setUserId, setUser, setCurrentView }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await axios.post('http://localhost:8080/api/auth/register', form);
      alert('Registration successful! Logging you in...');
      setCurrentView('login'); // Go back to login after register
    } catch (err) {
      setError(err.response?.data || 'Registration failed');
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
              <h2 className="mb-4">Register</h2>
              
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
                  className="btn btn-success btn-lg w-100 mb-3"
                  disabled={loading}
                >
                  {loading ? 'Registering...' : 'Register'}
                </button>
              </form>

              <p className="text-muted mb-2">Already have account?</p>
              <button 
                className="btn btn-link text-primary fw-bold"
                onClick={() => setCurrentView('login')}
              >
                Login Instead
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Registers;
