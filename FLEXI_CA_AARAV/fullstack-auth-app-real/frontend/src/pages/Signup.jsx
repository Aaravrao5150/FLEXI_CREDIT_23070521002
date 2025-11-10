import api from "../services/api";

export default function Signup() {
  async function handleSignup() {
    await api.post("/signup", { name: "User", email: "test@gmail.com", password: "1234" });
    alert("User signed up!");
  }
  return <button onClick={handleSignup}>Signup</button>;
}
