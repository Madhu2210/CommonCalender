import logo from './logo.svg';
import './App.css';
import Calendar from "./CalendarComp/Calendar";

function App() {
  return (
    <div style={{ padding: "40px" }}>
      <Calendar date={new Date("2022-10-23")} />
    </div>
  );
}

export default App;
