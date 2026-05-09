import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";

const colors = {
  orange: "#f97316",
  yellow: "#facc15",
  dark: "#111827",
  grayText: "#4b5563",
  light: "#f5f5f5",
};

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);


const handleLogin = async (e) => {
  e.preventDefault();

  if (!email.trim() || !password.trim()) {
    alert("Please enter both email and password");
    return;
  }

  setIsLoading(true);

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    alert(`Welcome back, ${user.email}!`);
   navigate("/");// ✅ redirect after login
  } catch (error) {
    alert(error.message);
  } finally {
    setIsLoading(false);
  }
};

  const handleSocialLogin = (provider) => {
    alert(`Login with ${provider} coming soon!`);
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        minHeight: "100vh",
        backgroundColor: colors.dark,
        background: `linear-gradient(135deg, ${colors.dark} 0%, rgba(30,41,59,0.95) 50%, rgba(15,23,42,0.95) 100%)`,
        margin: 0,
        padding: 0,
      }}
    >
      {/* Left Side - Gradient Design */}
      <div
        style={{
          flex: 1,
          background: `linear-gradient(135deg, ${colors.orange} 0%, rgba(249,115,22,0.7) 40%, rgba(17,24,39,0.9) 100%)`,
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minWidth: "300px",
        }}
      >
        {/* Geometric Diagonal Pattern */}
        <div
          style={{
            position: "absolute",
            width: "200%",
            height: "200%",
            background: "repeating-linear-gradient(45deg, transparent, transparent 100px, rgba(255,255,255,0.1) 100px, rgba(255,255,255,0.1) 200px)",
            transform: "rotate(-45deg)",
            top: "-50%",
            left: "-50%",
          }}
        />

        {/* Diagonal Shape */}
        <div
          style={{
            position: "absolute",
            width: "150%",
            height: "100%",
            background: "rgba(255,255,255,0.08)",
            transform: "skew(-20deg)",
            left: "-30%",
          }}
        />

        {/* Left Side Content */}
        <div style={{ position: "relative", zIndex: 5, textAlign: "center", color: "white" }}>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700, letterSpacing: 2 }}>LOGIN</h2>
          <p style={{ margin: "8px 0 0 0", fontSize: 13, fontWeight: 600, opacity: 0.9 }}>SIGN IN</p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px",
          minWidth: "300px",
          background: "rgba(255,255,255,0.02)",
        }}
      >
        {/* Heading */}
        <h1
          style={{
            margin: 0,
            fontSize: 28,
            fontWeight: 700,
            color: colors.orange,
            marginBottom: 32,
            letterSpacing: 1,
          }}
        >
          LOGIN
        </h1>

        {/* Form */}
        <form onSubmit={handleLogin} style={{ width: "100%", maxWidth: 320, display: "grid", gap: 20 }}>
          {/* Email Field */}
          <div style={{ position: "relative" }}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "100%",
                padding: "14px 16px",
                borderRadius: 4,
                border: "none",
                borderBottom: `2px solid rgba(249,115,22,0.3)`,
                background: "rgba(255,255,255,0.05)",
                color: "#fef3c7",
                fontSize: 13,
                boxSizing: "border-box",
                transition: "border-color 0.3s",
                fontFamily: "inherit",
              }}
              onFocus={(e) => {
                e.target.style.borderBottomColor = colors.orange;
              }}
              onBlur={(e) => {
                e.target.style.borderBottomColor = "rgba(249,115,22,0.3)";
              }}
            />
          </div>

          {/* Password Field */}
          <div style={{ position: "relative" }}>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "14px 16px",
                borderRadius: 4,
                border: "none",
                borderBottom: `2px solid rgba(249,115,22,0.3)`,
                background: "rgba(255,255,255,0.05)",
                color: "#fef3c7",
                fontSize: 13,
                boxSizing: "border-box",
                transition: "border-color 0.3s",
                fontFamily: "inherit",
              }}
              onFocus={(e) => {
                e.target.style.borderBottomColor = colors.orange;
              }}
              onBlur={(e) => {
                e.target.style.borderBottomColor = "rgba(249,115,22,0.3)";
              }}
            />
          </div>

          {/* Forgot Password */}
          <div style={{ textAlign: "right" }}>
            <button
              type="button"
              onClick={() => alert("Forgot password feature coming soon!")}
              style={{
                background: "none",
                border: "none",
                color: colors.orange,
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.target.style.color = colors.yellow)}
              onMouseLeave={(e) => (e.target.style.color = colors.orange)}
            >
              Forgot Password?
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={isLoading}
            style={{
              padding: "12px 28px",
              borderRadius: 20,
              border: "none",
              background: isLoading ? "rgba(249,115,22,0.6)" : colors.orange,
              color: "white",
              fontSize: 13,
              fontWeight: 700,
              cursor: isLoading ? "not-allowed" : "pointer",
              transition: "all 0.3s",
              boxShadow: `0 4px 15px rgba(249,115,22,0.3)`,
              letterSpacing: 1,
              alignSelf: "flex-end",
            }}
            onMouseEnter={(e) => {
              if (!isLoading) {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 6px 20px rgba(249,115,22,0.4)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isLoading) {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 4px 15px rgba(249,115,22,0.3)";
              }
            }}
          >
            {isLoading ? "SIGNING IN..." : "LOGIN"}
          </button>
        </form>

        {/* Divider */}
        <div
          style={{
            width: "100%",
            maxWidth: 320,
            display: "flex",
            alignItems: "center",
            gap: 12,
            margin: "24px 0",
            color: "#9ca3af",
            fontSize: 12,
          }}
        >
          <div style={{ flex: 1, height: 1, background: "rgba(249,115,22,0.2)" }} />
          <span>Or Login with</span>
          <div style={{ flex: 1, height: 1, background: "rgba(249,115,22,0.2)" }} />
        </div>

        {/* Social Login Buttons */}
        <div
          style={{
            width: "100%",
            maxWidth: 320,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
          }}
        >
          <button
            type="button"
            onClick={() => handleSocialLogin("Google")}
            style={{
              padding: "10px 16px",
              borderRadius: 4,
              border: `1px solid rgba(249,115,22,0.3)`,
              background: "rgba(255,255,255,0.05)",
              color: "#fef3c7",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.3s",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = colors.orange;
              e.target.style.background = "rgba(249,115,22,0.1)";
              e.target.style.color = colors.orange;
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = "rgba(249,115,22,0.3)";
              e.target.style.background = "rgba(255,255,255,0.05)";
              e.target.style.color = "#fef3c7";
            }}
          >
            <span style={{ fontSize: 14 }}>G</span> Google
          </button>

          <button
            type="button"
            onClick={() => handleSocialLogin("Facebook")}
            style={{
              padding: "10px 16px",
              borderRadius: 4,
              border: `1px solid rgba(249,115,22,0.3)`,
              background: "rgba(255,255,255,0.05)",
              color: "#fef3c7",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.3s",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = colors.orange;
              e.target.style.background = "rgba(249,115,22,0.1)";
              e.target.style.color = colors.orange;
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = "rgba(249,115,22,0.3)";
              e.target.style.background = "rgba(255,255,255,0.05)";
              e.target.style.color = "#fef3c7";
            }}
          >
            <span style={{ fontSize: 14 }}>f</span> Facebook
          </button>
        </div>

        {/* Sign Up Link */}
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <p style={{ margin: 0, fontSize: 12, color: colors.grayText }}>
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/signup")}
              style={{
                background: "none",
                border: "none",
                color: colors.orange,
                fontSize: 12,
                fontWeight: 700,
                cursor: "pointer",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.target.style.color = colors.yellow)}
              onMouseLeave={(e) => (e.target.style.color = colors.orange)}
            >
              Sign up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
