import React, { useEffect, useState } from 'react';
import Link from '@docusaurus/Link';
import CalendarHighlighter from './CalendarHighlighter';
import type { OfficeHourTime } from '../data/calendar-data';
import { pairingSkills } from '../data/calendar-data';
import {
  ONLINE_OH_CSV_URL,
  formatDualZone,
  mergeRanges,
  parseOnlineOfficeHours,
} from '../data/online-office-hours';
import { SKILL_COLORS } from '../data/skill-colors';
import { getCalendarMonths } from '../utils/calendar';
import { fetchSheetCsv } from '../utils/sheets';

/**
 * Formats hard-coded online office hour times the same way as the sheet's, or undefined if
 * there are none. Used until the sheet loads, since the sheet is more up to date
 */
function formatOfficeHourTimes(times: OfficeHourTime[] | undefined): string | undefined {
  const toMinutes = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  };
  const ranges = (times ?? [])
    .filter(({ type }) => type !== 'in-person')
    .map(({ startTime, endTime }) => ({ start: toMinutes(startTime), end: toMinutes(endTime) }));

  return ranges.length > 0 ? formatDualZone(mergeRanges(ranges)) : undefined;
}

// Shortened from "Discord OH" so the ET/PT time pair fits a day cell; the linked
// syllabus section explains that office hours are held on Discord.
const OH_LABEL = 'OH';

/**
 * Online office hours times, keyed by weekday, read from the scheduling sheet.
 *
 * Which days hold them comes from the calendar data (its office hours rules, which skip
 * no-class holidays and the finals period); only the times come from the sheet. Fetched on
 * mount rather than at build time so a change to the sheet shows up without a
 * redeploy -- so day cells render without their OH line until this resolves.
 */
function useOnlineOfficeHours(): Record<number, string> {
  const [byWeekday, setByWeekday] = useState<Record<number, string>>({});

  useEffect(() => {
    const controller = new AbortController();
    fetchSheetCsv(ONLINE_OH_CSV_URL, controller.signal, (rows) => {
      if (Object.keys(parseOnlineOfficeHours(rows)).length === 0) {
        throw new Error('no office hours found in sheet');
      }
    })
      .then((rows) => setByWeekday(parseOnlineOfficeHours(rows)))
      .catch((err) => {
        if (err.name !== 'AbortError') {
          // Leave the cells without an OH line rather than showing a stale or broken
          // time; the syllabus still documents how office hours work.
          console.error('Could not load online office hours:', err);
        }
      });
    return () => controller.abort();
  }, []);

  return byWeekday;
}

export default function SkillCalendar() {
  const onlineOH = useOnlineOfficeHours();
  const data = getCalendarMonths();
  return (
    <>
      <div
        dangerouslySetInnerHTML={{
          __html: `
<style>
.skill-calendar-wrap {
  width: 100%;
  max-width: 100%;
  overflow-x: hidden;
}
.skill-calendar {
  width: 100%;
  max-width: 100%;
  border-collapse: collapse;
  margin: 20px 0;
  table-layout: fixed;
  color: var(--ifm-font-color-base);
}
.skill-calendar th,
.skill-calendar td {
  min-width: 0;
  overflow: hidden;
  overflow-wrap: anywhere;
  word-break: break-word;
}
.skill-calendar th {
  background-color: var(--ifm-color-emphasis-200);
  color: var(--ifm-font-color-base);
  padding: 6px 2px;
  text-align: center;
  border: 1px solid var(--ifm-color-emphasis-300);
  font-weight: bold;
  font-size: 12px;
}
.skill-calendar td {
  border: 1px solid var(--ifm-color-emphasis-300);
  padding: 0;
  vertical-align: top;
  width: 14.28%;
  min-height: 110px;
  position: relative;
  background-color: var(--ifm-background-color);
}
.calendar-day {
  padding: 3px 3px 5px;
  min-height: 110px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.day-number {
  font-weight: bold;
  margin-bottom: 1px;
}
.day-holiday-name {
  font-size: 10px;
  color: var(--ifm-color-emphasis-600);
  line-height: 1.2;
}
.day-items {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 11px;
  line-height: 1.25;
  min-width: 0;
}
.day-items a {
  text-decoration: none;
}
.day-items a:hover {
  text-decoration: underline;
}
.day-lecture {
  font-weight: 600;
}
.day-lecture a {
  color: inherit;
}
.day-lab {
  font-weight: 600;
}
.day-lab a {
  color: inherit;
}
.day-hw a {
  color: inherit;
  font-weight: 600;
}
.day-note {
  font-size: 10px;
  color: var(--ifm-color-emphasis-600);
  font-weight: normal;
}
.quiz-day {
  background-color: color-mix(in srgb, #444444 12%, var(--ifm-background-color));
  box-shadow: inset 0 0 0 2px #444444;
}
.day-quiz {
  font-size: 11px;
  font-weight: 700;
  text-align: center;
  padding: 1px 4px;
  border-radius: 3px;
  background-color: #444444;
  color: #fff;
  letter-spacing: 0.02em;
}
[data-theme='dark'] .quiz-day {
  background-color: color-mix(in srgb, #b0b0b0 16%, var(--ifm-background-color));
  box-shadow: inset 0 0 0 2px #b0b0b0;
}
.day-oh {
  font-size: 10px;
  line-height: 1.2;
}
.day-oh a {
  color: var(--ifm-color-emphasis-700);
}
.skill-stripes {
  margin-top: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
  padding-top: 4px;
  min-width: 0;
}
.skill-stripe {
  height: 18px;
  flex: 1 1 24px;
  min-width: 24px;
  border-radius: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: bold;
  color: #000;
  text-shadow: 0 0 2px rgba(255, 255, 255, 0.8);

  transition: box-shadow 0.3s ease, transform 0.3s ease;
}
.skill-stripe:hover {
  transform: scale(1.05);
  color: #000;
  box-shadow: 0 0 5px light-dark(rgba(0, 0, 0, 0.5), rgba(255, 255, 255, 0.5));
}
.month-header {
  font-weight: bold;
  font-size: 14px;
  padding: 8px;
  text-align: center;
  border: 1px solid var(--ifm-color-emphasis-300);
}
.month-header th {
  background-color: var(--ifm-color-emphasis-300);
  color: var(--ifm-font-color-base);
}
.week-topic-row td {
  border: 1px solid var(--ifm-color-emphasis-300);
  padding: 0;
  min-height: 0;
  background-color: var(--ifm-color-emphasis-200);
}
.week-topic-bar {
  background: var(--ifm-color-emphasis-200);
  color: var(--ifm-font-color-base);
  border-left: 4px solid var(--ifm-color-primary);
  padding: 5px 10px;
  font-size: 13px;
  line-height: 1.35;
}
.week-topic-bar strong {
  margin-right: 0.35em;
}
.week-topic-bar.has-pairing {
  display: flex;
  align-items: center;
  gap: 8px;
}
.week-topic-text {
  flex: 1;
  min-width: 0;
}
.week-pairing {
  flex: none;
  font-size: 11px;
  font-weight: 600;
  padding: 1px 8px;
  border-radius: 4px;
  border: 1px solid color-mix(in srgb, var(--ifm-color-primary) 45%, transparent);
  background: color-mix(in srgb, var(--ifm-color-primary) 15%, var(--ifm-background-color));
  color: var(--ifm-font-color-base);
  white-space: nowrap;
}
a.week-pairing:hover {
  color: var(--ifm-font-color-base);
  text-decoration: underline;
}
.week-pairing-short {
  display: none;
}
.week-pairing-group {
  flex: none;
  display: flex;
  align-items: center;
  gap: 4px;
}
.week-pairing-covers {
  font-size: 11px;
  color: var(--ifm-color-emphasis-700);
}
.week-pairing-skill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 18px;
  padding: 0 4px;
  border-radius: 3px;
  font-size: 10px;
  font-weight: bold;
  color: #000;
  text-shadow: 0 0 2px rgba(255, 255, 255, 0.8);
}
.week-pairing-skill:hover {
  color: #000;
  text-decoration: none;
  box-shadow: 0 0 5px light-dark(rgba(0, 0, 0, 0.5), rgba(255, 255, 255, 0.5));
}
.holiday {
  background-color: var(--ifm-color-emphasis-100);
  color: var(--ifm-color-emphasis-700);
}
.past-day {
  opacity: 0.45;
}
.current-day {
  background-color: color-mix(in srgb, var(--ifm-color-primary) 18%, var(--ifm-background-color));
  box-shadow: inset 0 0 0 2px var(--ifm-color-primary);
}
${SKILL_COLORS.map((color, skill) => `.skill-${skill} { background-color: ${color}; }`).join('\n')}
@media (max-width: 600px) {
  .skill-calendar th {
    padding: 4px 1px;
    font-size: 10px;
  }
  .calendar-day {
    padding: 2px 2px 4px;
    min-height: 90px;
    gap: 2px;
  }
  .day-items {
    font-size: 10px;
  }
  .day-holiday-name,
  .day-note,
  .day-oh {
    font-size: 9px;
  }
  .skill-stripe {
    height: 16px;
    font-size: 10px;
    flex: 1 1 calc(50% - 2px);
    min-width: calc(50% - 2px);
  }
  .week-topic-bar {
    padding: 4px 6px;
    font-size: 11px;
    border-left-width: 3px;
  }
  .week-pairing {
    font-size: 10px;
    padding: 1px 5px;
  }
  .week-pairing-long,
  .week-pairing-covers {
    display: none;
  }
  .week-pairing-short {
    display: inline;
  }
  .week-pairing-group {
    gap: 3px;
  }
  .week-pairing-skill {
    min-width: 16px;
    height: 16px;
    padding: 0 3px;
    font-size: 9px;
  }
}
</style>
`,
        }}
      />
      <div className="skill-calendar-wrap">
      <table className="skill-calendar">
        <thead>
          <tr>
            <th>Sun</th>
            <th>Mon</th>
            <th>Tue</th>
            <th>Wed</th>
            <th>Thu</th>
            <th>Fri</th>
            <th>Sat</th>
          </tr>
        </thead>
        <tbody>
          {data.map((month, monthIdx) => (
            <React.Fragment key={monthIdx}>
              <tr className="month-header">
                <th colSpan={7}>
                  {month.month} {month.year}
                </th>
              </tr>
              {month.weeks.map((week, weekIdx) => (
                <React.Fragment key={weekIdx}>
                  {(week.label || week.topic) && (
                    <tr className="week-topic-row">
                      <td colSpan={7}>
                        <div className={`week-topic-bar${week.pairing ? ' has-pairing' : ''}`}>
                          <span className="week-topic-text">
                            {week.label && <strong>{week.label}</strong>}
                            {week.topic}
                          </span>
                          {week.pairing && (
                            <span className="week-pairing-group">
                              <Link className="week-pairing" to="/syllabus#pair-programming-sessions">
                                <span className="week-pairing-long">Pairing session {week.pairing}</span>
                                <span className="week-pairing-short">Pairing {week.pairing}</span>
                              </Link>
                              {(pairingSkills[week.pairing] ?? []).length > 0 && (
                                <span className="week-pairing-covers">covers</span>
                              )}
                              {(pairingSkills[week.pairing] ?? []).map((skill) => (
                                <Link
                                  key={skill}
                                  to={`/skills/#${skill}`}
                                  className={`week-pairing-skill skill-${skill}`}
                                  title={`Skill ${skill}`}
                                  aria-label={`Skill ${skill}`}
                                >
                                  {skill}
                                </Link>
                              ))}
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                  <tr>
                    {week.days.map((day, dayIdx) => {
                      const displayDate = new Date(`${day.date}T00:00:00`);
                      const skills = day.skills;
                      const ohTimes =
                        onlineOH[displayDate.getDay()] ?? formatOfficeHourTimes(day.officeHourTimes);
                      return (
                        <td
                          key={dayIdx}
                          className={day.isHoliday ? 'holiday' : day.quiz ? 'quiz-day' : ''}
                          data-date={day.date}
                        >
                          <div className="calendar-day">
                            <span className="day-number">{displayDate.getDate()}</span>
                            {day.isHoliday && (
                              <span className="day-holiday-name">
                                {day.holidayName || 'Holiday'}
                              </span>
                            )}
                            {day.quiz && <div className="day-quiz">{day.quiz}</div>}
                            {day.note && <span className="day-holiday-name">{day.note}</span>}
                            <div className="day-items">
                              {day.homework && (
                                <div className="day-hw">
                                  <Link to={day.homework.href}>{day.homework.label}</Link>
                                </div>
                              )}
                              {day.lectures.map((item) => (
                                <div className="day-lecture" key={item.href}>
                                  <Link to={item.href}>{item.label}</Link>
                                </div>
                              ))}
                              {day.possibleLectures.map((item) => (
                                <div className="day-lecture" key={`possible-${item.href}`}>
                                  <Link to={item.href}>{item.label}</Link>
                                </div>
                              ))}
                              {day.lab && (
                                <div className="day-lab">
                                  {day.lab.href ? <Link to={day.lab.href}>{day.lab.label}</Link> : day.lab.label}
                                  {day.lab.note && (
                                    <div className="day-note">{day.lab.note}</div>
                                  )}
                                </div>
                              )}
                              {day.onlineOH && ohTimes && (
                                <div className="day-oh">
                                  <Link to="/syllabus/#office-hours">
                                    {OH_LABEL}: {ohTimes}
                                  </Link>
                                </div>
                              )}
                            </div>
                            {skills.length > 0 && (
                              <div className="skill-stripes">
                                {skills.map((skill) => (
                                  <Link key={skill} to={`/skills/#${skill}`} className={`skill-stripe skill-${skill}`}>
                                    {skill}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                </React.Fragment>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>
      </div>
      <CalendarHighlighter />
    </>
  );
}
