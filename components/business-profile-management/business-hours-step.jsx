"use client";

const days = [
  { key: "monday", name: "Monday" },
  { key: "tuesday", name: "Tuesday" },
  { key: "wednesday", name: "Wednesday" },
  { key: "thursday", name: "Thursday" },
  { key: "friday", name: "Friday" },
  { key: "saturday", name: "Saturday" },
  { key: "sunday", name: "Sunday" },
];

const timeSlots = [
  "06:00",
  "06:30",
  "07:00",
  "07:30",
  "08:00",
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
];

export default function BusinessHoursStep({
  data,
  updateData,
  onNext,
  onPrev,
}) {
  const handleHoursChange = (day, field, value) => {
    updateData("businessHours", {
      ...data.businessHours,
      [day]: {
        ...data.businessHours[day],
        [field]: value,
      },
    });
  };

  const copyToAllDays = (sourceDay) => {
    const sourceHours = data.businessHours[sourceDay];
    const newHours = { ...data.businessHours };

    days.forEach((day) => {
      if (day.key !== sourceDay) {
        newHours[day.key] = { ...sourceHours };
      }
    });

    updateData("businessHours", newHours);
  };

  return (
    <div>
      <div className="mb-4">
        <h5 className="fw-semibold mb-3">Business Hours</h5>
        <p className="text-muted mb-4">
          Set your operating hours to let customers know when you're available
        </p>
      </div>

      <div className="mb-4">
        {days.map((day) => {
          const dayHours = data.businessHours[day.key];
          return (
            <div key={day.key} className="card mb-3">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center gap-3 flex-grow-1">
                    <div style={{ width: "80px" }}>
                      <label className="form-label fw-medium mb-0">
                        {day.name}
                      </label>
                    </div>

                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={!dayHours.closed}
                        onChange={(e) =>
                          handleHoursChange(
                            day.key,
                            "closed",
                            !e.target.checked
                          )
                        }
                      />
                      <label className="form-check-label small">Open</label>
                    </div>

                    {!dayHours.closed && (
                      <div className="d-flex align-items-center gap-2">
                        <select
                          className="time-select"
                          value={dayHours.open}
                          onChange={(e) =>
                            handleHoursChange(day.key, "open", e.target.value)
                          }
                        >
                          {timeSlots.map((time) => (
                            <option key={time} value={time}>
                              {time}
                            </option>
                          ))}
                        </select>
                        <span className="text-muted">to</span>
                        <select
                          className="time-select"
                          value={dayHours.close}
                          onChange={(e) =>
                            handleHoursChange(day.key, "close", e.target.value)
                          }
                        >
                          {timeSlots.map((time) => (
                            <option key={time} value={time}>
                              {time}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    {dayHours.closed && (
                      <span className="text-muted small">Closed</span>
                    )}
                  </div>

                  {!dayHours.closed && (
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => copyToAllDays(day.key)}
                    >
                      Copy to all
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="alert alert-success">
        <div className="d-flex align-items-start gap-3">
          <div
            className="bg-success rounded-circle p-1"
            style={{ width: "8px", height: "8px", marginTop: "6px" }}
          ></div>
          <div>
            <h6 className="alert-heading">Tip</h6>
            <p className="mb-0 small">
              You can use "Copy to all" to quickly apply the same hours to
              multiple days, then adjust individual days as needed.
            </p>
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-between">
        <button className="btn btn-outline-secondary" onClick={onPrev}>
          Previous
        </button>
        <button className="btn btn-primary" onClick={onNext}>
          Continue
        </button>
      </div>
    </div>
  );
}
