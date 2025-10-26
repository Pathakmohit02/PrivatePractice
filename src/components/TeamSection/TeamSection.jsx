import React from 'react';
import './TeamSection.css';

const TeamSection = () => {
  const teamMembers = [
    {
      name: "Ng Jia Yue",
      role: "MSc Speech and Language Pathology (NUS)",
      img: "/public/team1.webp",
    },
    {
      name: "Hilda Ching",
      role: "MSocSci Professional Counselling (Aust)",
      img: "/public/team2.webp",
    },
    {
      name: "Theresa Chan",
      role: "MSocSci Counselling (Aust)",
      img: "/public/team3.webp",
    },
    {
      name: "Priscilla Huang",
      role: "BSc. Occupational Therapy (Aust)",
      img: "/public/team4.webp",
    },
    {
      name: "Tristin Tan",
      role: "BSocSci Psychology & Communication Management (SMU)",
      img: "/public/team5.webp",
    },
    {
      name: "Tan Jie Ting",
      role: "BS Psychology & Business (NUS)",
      img: "/public/team6.webp",
    },
  ];

  return (
    <section className="team-section">
      <h2>Meet Our Team</h2>
      <div className="team-container">
        {teamMembers.map((member, index) => (
          <div key={index} className="team-card">
            <img src={member.img} alt={member.name} className="team-member-img" />
            <h3>{member.name}</h3>
            <p>{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
