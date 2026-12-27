import "./App.css";
import { CalendarCard } from "./features/calendar/components/CalendarCard";

function App() {
  return (
    <>
      <section id="center">
        <CalendarCard />
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
