'use client';

import { useState } from 'react';
import { SolarIcon } from '@/components/ui/Icon';
import { useLanguage } from '@/contexts/LanguageContext';

interface ModernCalendarProps {
  onSelectDate: (date: Date) => void;
  selectedDate: Date | null;
}

export function ModernCalendar({ onSelectDate, selectedDate }: ModernCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { t, language } = useLanguage();

  const getMonthNames = () => {
    switch (language) {
      case 'en':
        return ["January", "February", "March", "April", "May", "June",
                "July", "August", "September", "October", "November", "December"];
      case 'es':
        return ["enero", "febrero", "marzo", "abril", "mayo", "junio",
                "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
      default:
        return ["janeiro", "fevereiro", "março", "abril", "maio", "junho",
                "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
    }
  };

  const getWeekDayHeaders = () => {
    switch (language) {
      case 'en':
        return ["MON", "TUE", "WED", "THU", "FRI"];
      case 'es':
        return ["LUN", "MAR", "MIÉ", "JUE", "VIE"];
      default:
        return ["SEG", "TER", "QUA", "QUI", "SEX"];
    }
  };

  const months = getMonthNames();
  const weekDayHeaders = getWeekDayHeaders();

  const formatDate = (date: Date) => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  };

  const isWeekend = (date: Date) => {
    const day = date.getDay();
    return day === 0 || day === 6; // 0 = Domingo, 6 = Sábado
  };

  const isPast = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const isWithinOneMonth = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const oneMonthLater = new Date(today);
    oneMonthLater.setMonth(oneMonthLater.getMonth() + 1);
    
    return date >= today && date <= oneMonthLater;
  };

  const previousMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() - 1);
    setCurrentDate(newDate);
  };

  const nextMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + 1);
    setCurrentDate(newDate);
  };

  const renderCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDayOfMonth = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const calendarRows = [];
    let dayOfMonth = 1;

    for (let i = 0; i < 6; i++) {
      const weekCells = [];
      for (let j = 0; j < 5; j++) {
        const actualDayOfWeekColumn = j + 1;

        if (dayOfMonth > daysInMonth) {
          weekCells.push(<td key={`empty-end-${i}-${j}`} className="p-1.5 sm:p-2 text-center"></td>);
          continue;
        }

        let dateToRender = new Date(year, month, dayOfMonth);

        while (isWeekend(dateToRender) && dayOfMonth <= daysInMonth) {
          dayOfMonth++;
          if (dayOfMonth > daysInMonth) break;
          dateToRender = new Date(year, month, dayOfMonth);
        }

        if (dayOfMonth > daysInMonth) {
          weekCells.push(<td key={`empty-skip-end-${i}-${j}`} className="p-1.5 sm:p-2 text-center"></td>);
          continue;
        }

        if (dateToRender.getDay() === actualDayOfWeekColumn) {
          const dateStr = formatDate(dateToRender);
          const isSelected = selectedDate && formatDate(selectedDate) === dateStr;
          const isDisabled = isPast(dateToRender) || !isWithinOneMonth(dateToRender);

          weekCells.push(
            <td
              key={dayOfMonth}
              className={`p-1.5 sm:p-2 text-sm sm:text-base text-center cursor-pointer select-none transition-all duration-200 relative group
                ${isSelected
                  ? "bg-ajax-purple text-white shadow-lg rounded-full font-semibold"
                  : isDisabled
                    ? "text-ajax-black/50 dark:text-ajax-white/50 cursor-not-allowed opacity-50"
                    : "hover:bg-ajax-purple/10 dark:hover:bg-ajax-purple/20 rounded-full text-ajax-black dark:text-ajax-white"
                }
                focus-within:outline-none focus-within:ring-2 focus-within:ring-ajax-purple focus-within:ring-offset-1 dark:focus-within:ring-offset-ajax-black rounded-full
              `}
              onClick={() => !isDisabled && onSelectDate(dateToRender)}
              aria-disabled={isDisabled}
              aria-selected={isSelected}
              role="gridcell"
              tabIndex={isDisabled ? -1 : 0}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && !isDisabled) {
                  e.preventDefault();
                  onSelectDate(dateToRender);
                }
              }}
              title={!isDisabled ? t('calendar.selectDate', 'Clique para selecionar') : t('calendar.unavailable', 'Data não disponível')}
            >
              {dayOfMonth}
            </td>
          );
          dayOfMonth++;
        } else {
          weekCells.push(<td key={`empty-start-${i}-${j}`} className="p-1.5 sm:p-2 text-center"></td>);
        }
      }
      calendarRows.push(<tr key={`week-${i}`}>{weekCells}</tr>);
      if (dayOfMonth > daysInMonth && calendarRows[calendarRows.length - 1].props.children.every(cell => cell.props.children === undefined)) {
      }
      if (dayOfMonth > daysInMonth && weekCells.every(cell => cell.key && cell.key.startsWith('empty-end'))) {
          break;
      }
    }
    return calendarRows;
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 sm:p-6 bg-ajax-white dark:bg-ajax-black rounded-2xl shadow-xl">
      <div className="flex justify-between items-center mb-4 sm:mb-6">
        <button
          onClick={previousMonth}
          className="p-1.5 sm:p-2 rounded-full hover:bg-ajax-purple/10 dark:hover:bg-ajax-purple/20 transition-colors focus:outline-none focus:ring-2 focus:ring-ajax-purple focus:ring-offset-1 dark:focus:ring-offset-ajax-black"
          aria-label={t('calendar.previousMonth', 'Mês anterior')}
        >
          <SolarIcon name="chevron-left" className="h-5 w-5 sm:h-6 sm:w-6 text-ajax-purple" />
        </button>
        <div className="text-md sm:text-lg font-semibold text-ajax-black dark:text-ajax-white select-none">
          {months[currentDate.getMonth()]} {currentDate.getFullYear()}
        </div>
        <button
          onClick={nextMonth}
          className="p-1.5 sm:p-2 rounded-full hover:bg-ajax-purple/10 dark:hover:bg-ajax-purple/20 transition-colors focus:outline-none focus:ring-2 focus:ring-ajax-purple focus:ring-offset-1 dark:focus:ring-offset-ajax-black"
          aria-label={t('calendar.nextMonth', 'Próximo mês')}
        >
          <SolarIcon name="chevron-right" className="h-5 w-5 sm:h-6 sm:w-6 text-ajax-purple" />
        </button>
      </div>

      <table className="w-full border-collapse" role="grid" aria-label={t('calendar.ariaLabel', 'Calendário de agendamento')}>
        <thead>
          <tr>
            {weekDayHeaders.map((day) => (
              <th
                key={day}
                className="p-1.5 text-xs sm:text-sm font-medium text-ajax-purple select-none"
                scope="col"
              >
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{renderCalendar()}</tbody>
      </table>
    </div>
  );
}
