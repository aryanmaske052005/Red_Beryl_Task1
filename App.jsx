
import React, { useState } from "react";
import "./App.css";

function App() {
  const initialEnrolls = [
    { id: 1, course: "Learn HTML", targetId: 60, maxAllowed: 90, status: "OPEN" },
    { id: 2, course: "Learn CSS", targetId: 61, maxAllowed: 90, status: "OPEN" },
    { id: 3, course: "Learn JavaScript", targetId: 62, maxAllowed: 90, status: "OPEN" },
    { id: 4, course: "Learn React", targetId: 63, maxAllowed: 90, status: "OPEN" },
  ];

  const [enrolls, setEnrolls] = useState(initialEnrolls);
  const [showOpenOnly, setShowOpenOnly] = useState(false);
  const [targetId, setTargetId] = useState("");
  const [maxAllowed, setMaxAllowed] = useState("");
  const [enrollCount, setEnrollCount] = useState("");
  const [message, setMessage] = useState("");

  // Total enrollments
  const totalCount = enrolls.length;

  // Unique courses
  const uniqueCount = new Set(
    enrolls.map(e => `${e.course}-${e.targetId}`)
  ).size;

  // Duplicate enrollments
  const duplicateCount = totalCount - uniqueCount;

  // Enrollment status counts
  const openCount = enrolls.filter(e => e.status === "OPEN").length;
  const doneCount = enrolls.filter(e => e.status === "DONE").length;
  const enrolledCount = enrolls.filter(e => e.status === "ENROLLED").length;

  // Check target
  function checkTarget() {
    const course = enrolls.find(
      e => e.targetId === Number(targetId)
    );

    if (!targetId || !course) {
      setMessage("Unknown Target ID");
    } else if (Number(enrollCount) >= Number(maxAllowed || course.maxAllowed)) {
      setMessage("Maxed Out");
    } else {
      setMessage("Target Found - Enrollment Available");
    }
  }

  // Enroll in course
  function checkEnrollCourse(id) {
    const selected = enrolls.find(e => e.id === id);

    if (!selected) return;

    const currentCount = Number(enrollCount) || 0;
    const maximum = Number(maxAllowed) || selected.maxAllowed;

    if (currentCount >= maximum) {
      alert("Max enrollment reached");
      return;
    }

    setEnrolls(prev =>
      prev.map(e =>
        e.id === id ? { ...e, status: "ENROLLED" } : e
      )
    );

    setEnrollCount(currentCount + 1);
    alert("Enrolled in course");
  }

  // Filter enrollments
  const visibleEnrolls = showOpenOnly
    ? enrolls.filter(e => e.status === "OPEN")
    : enrolls;

  return (
    <div className="App">
      <h1>Course Enrollment System</h1>

      <input
        type="number"
        placeholder="Target ID"
        value={targetId}
        onChange={e => setTargetId(e.target.value)}
      />

      <input
        type="number"
        placeholder="Max Allowed"
        value={maxAllowed}
        onChange={e => setMaxAllowed(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enroll Count"
        value={enrollCount}
        onChange={e => setEnrollCount(e.target.value)}
      />

      <button onClick={checkTarget}>Check Target</button>

      <p>{message}</p>

      <button onClick={() => setShowOpenOnly(!showOpenOnly)}>
        {showOpenOnly ? "Show All" : "Show Open Only"}
      </button>

      <h2>Enroll List</h2>

      <ul>
        {visibleEnrolls.map(enroll => (
          <li key={enroll.id}>
            {enroll.course} -
            Target ID: {enroll.targetId} -
            Max Allowed: {enroll.maxAllowed} -
            Status: {enroll.status}

            {enroll.status === "OPEN" && (
              <button onClick={() => checkEnrollCourse(enroll.id)}>
                Enroll
              </button>
            )}
          </li>
        ))}
      </ul>

      <h2>Enrollment Counts</h2>

      <p>Total Enrolls: {totalCount}</p>
      <p>Unique Enrolls: {uniqueCount}</p>
      <p>Duplicate Enrolls: {duplicateCount}</p>
      <p>Open Enrolls: {openCount}</p>
      <p>Enrolled: {enrolledCount}</p>
      <p>Completed: {doneCount}</p>
    </div>
  );
}

export default App;
