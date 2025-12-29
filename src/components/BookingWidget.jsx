import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useBooking } from "../context/BookingProvider.jsx";
import "./BookingWidget.css";

export default function BookingWidget() {
  const { bookSlot, isSlotAvailable } = useBooking();
  const [selectedDate, setSelectedDate] = useState(null);

  const filterTime = (time) => {
    if (!selectedDate) return true;

    const now = new Date();
    const selectedDay = selectedDate.toDateString();
    const today = now.toDateString();

    const hour = time.getHours();
    const dateStr = selectedDate.toISOString().split("T")[0];
    const timeStr = `${hour}:00`;

    if (selectedDay === today && time < now) return false;
    if (!isSlotAvailable(dateStr, timeStr)) return false;

    return true;
  };

  const handleBooking = () => {
    if (!selectedDate) return;

    const dateStr = selectedDate.toISOString().split("T")[0];
    const timeStr = `${selectedDate.getHours()}:00`;

    if (!isSlotAvailable(dateStr, timeStr)) {
      alert("Этот час уже полностью забронирован");
      return;
    }

    bookSlot(dateStr, timeStr);
    alert(`Столик забронирован на ${dateStr} в ${timeStr}`);
    setSelectedDate(null);
  };

  return (
    <div className="booking-widget">
      <h3>Бронирование столика</h3>

      <DatePicker
        selected={selectedDate}
        onChange={setSelectedDate}
        showTimeSelect
        filterTime={filterTime}
        minDate={new Date()}
        timeIntervals={60}
        dateFormat="dd/MM/yyyy HH:mm"
        placeholderText="Выберите дату и время"
      />

      <button onClick={handleBooking} disabled={!selectedDate}>
        Забронировать
      </button>
    </div>
  );

}