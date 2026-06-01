// src/pages/CalendarView.jsx
import { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import api from '../services/api';
import { format } from 'date-fns';

const CalendarView = () => {
  const [leaveDays, setLeaveDays] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/leave-requests?status=APPROVED&size=500')
      .then(res => {
        const days = [];
        (res.data.content || res.data).forEach(req => {
          let current = new Date(req.startDate);
          const end = new Date(req.endDate);
          while (current <= end) {
            days.push(format(current, 'yyyy-MM-dd'));
            current.setDate(current.getDate() + 1);
          }
        });
        setLeaveDays(days);
      })
      .finally(() => setLoading(false));
  }, []);

  const tileClassName = ({ date, view }) => {
    if (view === 'month' && leaveDays.includes(format(date, 'yyyy-MM-dd'))) {
      return 'vacation-day';
    }
    return null;
  };

  if (loading) return <div>Carregando calendário...</div>;

  return (
    <div>
      <h1>Calendário de Férias Aprovadas</h1>
      <Calendar tileClassName={tileClassName} />
      <style>{`
        .vacation-day {
          background-color: #ffcccc;
          border-radius: 50%;
        }
      `}</style>
    </div>
  );
};

export default CalendarView;