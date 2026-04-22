import { useState } from "react";

function ResetPassword() {
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleReset = async () => {
    const res = await fetch("http://localhost:5000/api/auth/reset-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ token, newPassword })
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <div className="container">
      <h2>Reset Password</h2>
      <input onChange={(e) => setToken(e.target.value)} placeholder="Token" />
      <input onChange={(e) => setNewPassword(e.target.value)} placeholder="New Password" />
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default ResetPassword;