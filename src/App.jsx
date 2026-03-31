import React from "react";
import "./App.css";

function App() {
  // Task 2: Dynamic JSX variables
  const name1 = "Gull khan";
  const profession1 = "Frontend Developer";
  const experience1 = 2;
  const skills1 = ["HTML", "CSS", "JavaScript", "React"];

  const name2 = "Ali Khan";
  const profession2 = "Backend Developer";
  const experience2 = 3;
  const skills2 = ["Node.js", "Express", "MongoDB"];

  const name3 = "Sara Bibi";
  const profession3 = "Fullstack Developer";
  const experience3 = 4;
  const skills3 = ["HTML", "CSS", "JavaScript", "React", "Node.js"];

  // Task 7: Multiple profile cards using array
  const developers = [
    {
      name: name1,
      profession: profession1,
      experience: experience1,
      skills: skills1,
      image: "https://via.placeholder.com/150",
    },
    {
      name: name2,
      profession: profession2,
      experience: experience2,
      skills: skills2,
      image: "https://via.placeholder.com/150",
    },
    {
      name: name3,
      profession: profession3,
      experience: experience3,
      skills: skills3,
      image: "https://via.placeholder.com/150",
    },
  ];

  return (
    <>
      <h1 style={{ textAlign: "center", color: "darkblue" }}>Developer Profiles</h1>
      <div className="profiles-container">
        {developers.map((dev, index) => (
          <div className="profile-card" key={index} style={{ padding: "20px" }}>
            <img src={dev.image} alt={dev.name} className="profile-image" />
            <h2 className="profile-name">{dev.name}</h2>
            <p>
              Profession: {dev.profession} <br />
              Experience: {dev.experience} years
            </p>
            <div>
              <h3>Skills:</h3>
              <ul className="skills-list">
                {dev.skills.map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>
            </div>
            <button className="contact-button">Contact</button>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;