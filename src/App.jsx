import React, { useMemo, useCallback, useState } from "react";
import "./App.css";

const CalendarDay = React.memo(function CalendarDay({ day, onSelect }) {
  console.log("Rendering day:", day);

  return (
    <button className="day" onClick={() => onSelect(day)}>
      {day}
    </button>
  );
});

function App() {
  const [selectedDay, setSelectedDay] = useState(null);
  const [count, setCount] = useState(0);

  const days = useMemo(() => {
    console.log("Calculating calendar days...");
    return Array.from({ length: 30 }, (_, index) => index + 1);
  }, []);

  const handleSelect = useCallback((day) => {
    setSelectedDay(day);
  }, []);

  return (
    <div className="container">
      <h1>Optimized Calendar</h1>

      <p>
        Selected Day:{" "}
        <strong>{selectedDay ? selectedDay : "None"}</strong>
      </p>

     

      <div className="calendar">
        {days.map((day) => (
          <CalendarDay
            key={day}
            day={day}
            onSelect={handleSelect}
          />
        ))}
      </div>
    </div>
  );
}

export default App;