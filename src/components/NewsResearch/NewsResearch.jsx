import React from "react";
import "./NewsResearch.css";

const Research = () => {
  const Researches = [
    {
      title: "How to Normalize Therapy at Work | Accredited Therapists in Singapore",
      desc: "Discover how companies in Singapore can normalize therapy for staff through leadership role-modelling, accredited employee assistance programs, and workplace wellness initiatives",
      img: "/news1.webp",
    },
    {
      title: "How to Talk to Your Child About Mental Health",
      desc: "Learn how to talk to your child about mental health with simple tips, age-appropriate language, and professional support options in Singapore. Start the conversation today.",
      img: "/news2.webp",
    },
    {
      title: "How Occupational Therapy Improves Focus in Children",
      desc: "Discover how accredited occupational therapy in Singapore helps children improve focus, attention, and learning. Book a session with our expert team today!",
      img: "/news3.webp",
    },
    {
      title:"Is It Just Stress? Or Is It Time for Help?",
      desc:'Is it just stress, or something more? Learn the signs that it may be time to seek professional help. Book a confidential session with accredited psychologists at The Private Practice in Singapore',
      img: "/news4.webp",
    }
  ];

  return (

    <section className="Researches">
  <div className="Researches-inner">
    <h2>Recent News and Research</h2>
    <div className="Researches-container">
      {Researches.map((s, index) => (
        <div key={index} className="Research-card">
          <img src={s.img} alt={s.title} />
          <h3>{s.title}</h3>
          <p>{s.desc}</p>
        </div>
      ))}
    </div>
  </div>
</section>

  
  );
};

export default Research;
