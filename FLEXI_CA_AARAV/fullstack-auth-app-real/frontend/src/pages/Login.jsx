import api from "../services/api";

export default function Login() {
  async function handleLogin() {
    const res = await api.post("/login", { email: "test@gmail.com", password: "1234" });
    alert("Token: " + res.data.token);
  }
  return <button onClick={handleLogin}>Login</button>;
}
