import { useState, useContext } from "react";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const [isSignup, setIsSignup] = useState(false);

  const [name, setName] = useState(""); // needed for signup
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // 🔐 LOGIN
  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", { email, password });
      
      
      login(res.data.token);
      navigate("/home");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Login failed");
    }
  };

  // 🆕 SIGNUP (then login manually)
  const handleSignup = async () => {
    try {
      // Step 1: Register user
      const rest1=await API.post("/auth/register", { name, email, password });
    
      
      // Step 2: Auto-login after signup
      const res = await API.post("/auth/login", { email, password });

      login(res.data.token);
      navigate("/home");
    } catch (err) {
        console.error("FULL ERROR:", err);

        if (err.response) {
          console.log("Backend error:", err.response.data);
          alert(err.response.data.message || "Signup failed");
        } else if (err.request) {
          alert("No response from server");
        } else {
          alert(err.message);
        }
      }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-saffron to-yellow-200">
      
      <div className="bg-white p-8 rounded-2xl shadow-xl w-[320px] text-center">
        
        <h1 className="text-2xl font-bold text-saffron mb-4">🕉 Bhakti</h1>

        {/* Toggle */}
        <div className="flex mb-4">
          <button
            onClick={() => setIsSignup(false)}
            className={`w-1/2 py-2 rounded-l ${
              !isSignup ? "bg-saffron text-white" : "bg-gray-200"
            }`}
          >
            Login
          </button>

          <button
            onClick={() => setIsSignup(true)}
            className={`w-1/2 py-2 rounded-r ${
              isSignup ? "bg-saffron text-white" : "bg-gray-200"
            }`}
          >
            Signup
          </button>
        </div>

      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isSignup
            ? "max-h-20 opacity-100 translate-y-0 mb-3"
            : "max-h-0 opacity-0 -translate-y-2"
        }`}
      >
        <input
          className="border p-2 w-full rounded"
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />
      </div>

        {/* Email */}
        <input
          className="border p-2 w-full mb-3 rounded"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password */}
        <input
          className="border p-2 w-full mb-4 rounded"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Button */}
        <button
          onClick={isSignup ? handleSignup : handleLogin}
          className="bg-saffron text-white w-full py-2 rounded hover:bg-orange-600 transition"
        >
          {isSignup ? "Create Account" : "Enter Divine Space"}
        </button>
      </div>
    </div>
  );
}