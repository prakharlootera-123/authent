import { useState } from "react";

function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleForgot = async () => {
    const res = await fetch("http://localhost:5000/api/auth/forgot-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email })
    });

    const data = await res.json();
    alert("Token: " + data.token); // for testing
  };

  return (
    <div className="container">
      <h2>Forgot Password</h2>
      <input onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
      <button onClick={handleForgot}>Send Token</button>
    </div>
  );
}

export default ForgotPassword;