import React from 'react';
import { content, clockTime, crossesMidnight, weekdayName } from '../../content';
import './Schedule.scss';

const Schedule: React.FC = () => (
  <section className="Schedule" id="schedule" aria-labelledby="schedule-title">
    <div className="SectionSplit container">
      <div className="Schedule-head">
        <h2 id="schedule-title">When the room is open</h2>
      </div>

      <dl className="Rows">
        {content.schedule.map((day) => (
          <div key={day.date} className="Rows-item Rows-item--facts Schedule-day">
            <dt>
              {/* Two <time> elements, not one range: <time> has no range syntax,
                  so a value like "start/end" would simply be ignored. */}
              <time dateTime={day.date}>{day.label}</time>
            </dt>
            <dd>
              <span className="Schedule-hours">
                <time dateTime={day.open}>{clockTime(day.open)}</time> to{' '}
                {/* Close time and its day are one unit: split across lines the day
                    reads as a qualifier on the whole row ("open Saturday morning
                    too?") instead of on the close. Only this text carries the day
                    - no screen reader announces dateTime. */}
                <span className="Schedule-close">
                  <time dateTime={day.close}>{clockTime(day.close)}</time>
                  {crossesMidnight(day) && (
                    <span className="Schedule-crossover">&nbsp;{weekdayName(day.close)}</span>
                  )}
                </span>
              </span>
              {day.registration && (
                <p className="Schedule-detail">
                  Registration opens at{' '}
                  <time dateTime={day.registration}>{clockTime(day.registration)}</time>
                </p>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Schedule;
