import "./App.css";
import { CalendarCustomDays } from "./components/Calendar";

function App() {
  return (
    <>
      <section id="center">
        <CalendarCustomDays />
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
