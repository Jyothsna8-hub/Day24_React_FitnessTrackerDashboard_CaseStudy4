import React, { useState } from "react";
import "./FitnessApp.css";

// Child: Steps Tracker
const StepsTracker = ({ steps, updateSteps, user }) => (
  <div className="card">
    <h3>👣 Steps</h3>
    <p>{user.name} walked:</p>
    <h4>{steps} steps</h4>
    <button onClick={() => updateSteps(steps + 500)}>+500 Steps</button>
    <button onClick={() => updateSteps(steps + 1000)}>+1000 Steps</button>
  </div>
);

// Child: Calories Tracker
const CaloriesTracker = ({ calories, updateCalories, user }) => (
  <div className="card">
    <h3>🔥 Calories</h3>
    <p>{user.name} burned:</p>
    <h4>{calories} cal</h4>
    <button onClick={() => updateCalories(calories + 50)}>+50 Cal</button>
    <button onClick={() => updateCalories(calories + 100)}>+100 Cal</button>
  </div>
);

// Child: Water Tracker
const WaterTracker = ({ water, updateWater, user }) => (
  <div className="card">
    <h3>💧 Water</h3>
    <p>{user.name} drank:</p>
    <h4>{water} glasses</h4>
    <button onClick={() => updateWater(water + 1)}>+1 Glass</button>
    <button onClick={() => updateWater(water + 2)}>+2 Glasses</button>
  </div>
);

// Parent: Dashboard
const FitnessApp = () => {
  const user = { name: "John", age: 25, weight: 70 };

  const [steps, setSteps] = useState(0);
  const [calories, setCalories] = useState(0);
  const [water, setWater] = useState(0);

  return (
    <div className="section">
      <h2>💪 Fitness Dashboard</h2>
      <p>
        <b>User:</b> {user.name} | <b>Age:</b> {user.age} | <b>Weight:</b>{" "}
        {user.weight}kg
      </p>

      <div className="card-list">
        <StepsTracker steps={steps} updateSteps={setSteps} user={user} />
        <CaloriesTracker calories={calories} updateCalories={setCalories} user={user} />
        <WaterTracker water={water} updateWater={setWater} user={user} />
      </div>

      <div className="summary">
        <h3>📊 Summary</h3>
        <p>Total Steps: {steps}</p>
        <p>Total Calories Burned: {calories}</p>
        <p>Total Water Intake: {water} glasses</p>
      </div>
    </div>
  );
};

export default FitnessApp;
