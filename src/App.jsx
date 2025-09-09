import "./App.css";
import ChainBackground from "./components/ChainBackground";
import LoginCard from "./components/LoginCard";

export default function App() {
  return (
    <div style={{ position: "relative", minHeight: "100dvh" }}>
      <ChainBackground />
      {/* Foreground content */}
      <div style={{ position:"absolute", inset:0, display:"grid", placeItems:"center", padding:"20px" }}>
        <LoginCard />
      </div>
    </div>
  );
}