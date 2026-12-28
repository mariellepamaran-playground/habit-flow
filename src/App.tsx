import "./App.css";
import { MainLayout } from "./components/layout/MainLayout";
import { CalendarCard } from "./features/calendar/components/CalendarCard";
import { CheckInCard } from "./features/check-in/components/CheckInCard";
import { RecentLogsCard } from "./features/daily-logs/components/RecentLogsCard";

function App() {
  return (
    <>
      <MainLayout>
        <section className="min-w-0">
          <CheckInCard />
        </section>
        <aside className="grid w-fit content-start gap-6">
          <CalendarCard />
          <RecentLogsCard />
        </aside>
      </MainLayout>
    </>
  );
}

export default App;
