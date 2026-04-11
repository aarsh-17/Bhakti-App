import { useState, useContext, useEffect } from "react";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const [step, setStep] = useState(1);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");

  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(0);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // ⏳ RESEND TIMER
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  // 📩 SEND OTP
  const handleSendOTP = async () => {
    if (!email.includes("@")) return alert("Enter valid email");

    setLoading(true);

    try {
      await API.post("/auth/send-otp", { email });
      setStep(2);
      setTimer(30);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to send OTP");
    }

    setLoading(false);
  };

  // 🔐 VERIFY OTP
  const handleVerifyOTP = async () => {
    if (otp.length !== 6) return alert("Enter valid OTP");

    setLoading(true);

    try {
      const res = await API.post("/auth/verify-otp", { email, otp });

      login(res.data.token);
      console.log("TOKEN:", res.data.token);
      console.log("LOCAL:", localStorage.getItem("token"));

      if (res.data.isNewUser) {
        setStep(3);
      } else {
        navigate("/home");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Invalid OTP");
    }

    setLoading(false);
  };

  // 👤 COMPLETE PROFILE
  const handleCompleteProfile = async () => {
    if (!name || !age || !gender) return alert("Fill all fields");
    console.log(localStorage.getItem("token"));
    
    setLoading(true);

    try {
      await API.post(
        "/auth/complete-profile",
        { name, age, gender },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      navigate("/home");
    } catch (err) {
      console.log(err.message);
      
      alert("Failed to save profile");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-200 to-yellow-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-[340px] text-center">

        <h1 className="text-2xl font-bold text-orange-500 mb-5">🕉 Bhakti</h1>

        {/* STEP 1 */}
        {step === 1 && (
          <>
            <input
              className="border p-2 w-full mb-4 rounded"
              placeholder="Enter Email"
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              onClick={handleSendOTP}
              disabled={loading}
              className="bg-orange-500 text-white w-full py-2 rounded hover:bg-orange-600"
            >
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <p className="text-sm text-gray-500 mb-2">
              OTP sent to {email}
            </p>

            <input
              className="border p-2 w-full mb-3 rounded text-center tracking-widest text-lg"
              placeholder="Enter 6-digit OTP"
              onChange={(e) => setOtp(e.target.value)}
            />

            <button
              onClick={handleVerifyOTP}
              disabled={loading}
              className="bg-orange-500 text-white w-full py-2 rounded hover:bg-orange-600"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            <button
              onClick={handleSendOTP}
              disabled={timer > 0}
              className="text-sm text-orange-500 mt-3"
            >
              {timer > 0 ? `Resend in ${timer}s` : "Resend OTP"}
            </button>
          </>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <>
            <input
              className="border p-2 w-full mb-3 rounded"
              placeholder="Name"
              onChange={(e) => setName(e.target.value)}
            />

            <input
              className="border p-2 w-full mb-3 rounded"
              placeholder="Age"
              type="number"
              onChange={(e) => setAge(e.target.value)}
            />

            <select
              className="border p-2 w-full mb-4 rounded"
              onChange={(e) => setGender(e.target.value)}
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>

            <button
              onClick={handleCompleteProfile}
              disabled={loading}
              className="bg-orange-500 text-white w-full py-2 rounded hover:bg-orange-600"
            >
              {loading ? "Saving..." : "Continue"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}