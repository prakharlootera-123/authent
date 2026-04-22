import { useEffect } from "react";

function Profile() {
  useEffect(() => {
    const fetchProfile = async () => {
      const res = await fetch("http://localhost:5000/api/auth/profile", {
        method: "GET",
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token")
        }
      });

      const data = await res.json();
      console.log(data);
    };

    fetchProfile();
  }, []);

  return (
  <div className="profile"><h2>Profile Page (Protected)</h2>;
  </div>
  );
}

export default Profile;