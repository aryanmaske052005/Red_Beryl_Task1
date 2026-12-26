import  R, { useState } from "react";
import './App.css';
import { useReducer } from "react";
import { useEffect } from "react";  
export default App;
function App() {
  const initialenrolls = [
    { id: 1,course: "Learn HTML", targetId: 60, maxAllowed: 90 },
    { id: 2, course: "Learn CSS", targetId: 61, maxAllowed: 90 },
    { id: 3, course: "Learn JavaScript", targetId: 62, maxAllowed: 90 },
    { id: 4, course: "Learn React", targetId: 63, maxAllowed: 90 },
  ];



  const [enrolls, setenrolls] = useState(initialenrolls);
  const [showOpenOnly, setShowOpenOnly] = useState(false);

  // Derived counts
  const totalCount = enrolls.length;
const uniqueString = new Set(enrolls.map(enroll => `${enroll.course}-${enroll.targetId}`)).size;


    useState(enrolls.length);
    {setEnrollCount(enrolls.length)};

useState({currentCourse: "", targetId: "", maxAllowed: ""});
function checkenrollcourse(id) {

  
  if (enroll) {
    if (enroll.targetId < enroll.maxAllowed) {
      alert("Enrolled in course");
    } else {
      alert("Max enrollment reached");
    }
  }

  const duplicates = enroll.reduce((acc, enroll) => {
    const key = `${enroll.course}-${enroll.targetId}`;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(enroll);
    return acc;

  }, {});
  

useReducer(enrolls, (state, action) => {
  switch (action.type) {
    case "ENROLL":
      return [...state, action.payload];
    case "REMOVE":
      return state.filter((enroll) => enroll.id !== action.payload);
  }
}, initialenrolls);

const duplicateCount = Object.values(duplicates).reduce(
    (count, group) => (group.length > 1 ? count + group.length : count),
    0
  );

  const enrollCount = enrolls.filter((enroll) => enroll.status === "ENROLLED").length;
  const openCount = enrolls.filter(
    (enroll) => enroll.status === "OPEN"
  ).length;

  const doneCount = enrolls.filter(
    (enroll) => enroll.status === "DONE"
  ).length;



const [targetId, setTargetId] = useState("");
const [maxAllowed, setMaxAllowed] = useState("");

const [string, setString] = useState("");
const enroll = enrollCount;

const max = maxAllowed;
const enrollCOunt=(id)=>{
enrollCount(id)
}
  
  function  checkenrollcourse(id) {
    if (enrollCount < maxAllowed) {
      enrollCount++;
      alert("Enrolled in course");
    } else {
      alert("Max enrollment reached");
    }checkenrollcourse(id)
                  }
function target(){
  if (enrolls.targetId > enrolls.maxAllowed) {
    alert("Target ID exceeds Max Allowed");
  }
  if(target==0){
    string="Unknown"
  }
  else if(enroll=true){
    string="Enrolled"
  }
  else if(enroll=maxAllowed){
    string="Maxed Out" 
}
  // Filter enrolls
  const visibleenrolls = showOpenOnly
    ? enrolls.filter((enroll) => enroll.status === "OPEN")
    : enrolls;
}

  return (
<>
<div>
  <input type="text" placeholder="target ID" onChange={(e) => setTargetId(e.target.value)} />

<button onClick={target}>Check Target</button>
<section className="enroll-list">
  <h2>Enroll List</h2>
  <ul>
    {visibleenrolls.map((enroll) => (
      <li key={enroll.id}>
        {enroll.course} - Target ID: {enroll.targetId} - Max Allowed: {enroll.maxAllowed}
      </li>
    ))}
  </ul>
</section>
 <button onClick={target}>Check Target</button> 
  <button onClick={() => setShowOpenOnly(!showOpenOnly)}>
    Toggle Show Open Only
  </button>
  <input type="text" placeholder="max allowed" onChange={(e) => setMaxAllowed(e.target.value)} />
<input type="text" placeholder="enroll count" onChange={(e) => setEnrollCount(e.target.value)} />

<div className="enroll-display">

  </div>
<div className="branch-display">
  display different branches
</div>

<div className="enroll-counts">
  <p>Total enrolls: {totalCount}</p>
  <p>Duplicate enrolls: {duplicateCount}</p>
<input type="text" placeholder="unique string" onChange={(e) => setUniqueString(e.target.value)} />

    </div>
    

</div>
   </>
  )
}

}
