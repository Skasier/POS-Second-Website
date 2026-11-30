import "./App.css";
import SupportHeader from "./Components/TabBar/SupportHeader.jsx";
import SupportRequestForm from "./Components/SupportRequestForm/SupportRequestForm.jsx";

function App() {
  return (
    <main className="support-page">
      <SupportHeader />
      <SupportRequestForm />
    </main>
  );
}

export default App;
