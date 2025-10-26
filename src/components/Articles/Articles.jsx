import React from "react";
import "./Articles.css";

const Articles = () => {
  const articles = [
    {
      title: "Psychology Services",
      desc: "We provide evidence-based psychological intervention and assessment for children, adolescents, adults, individuals and couples",
      img: "/psycho.webp",
    },
    {
      title: "Speech and Language Therapy",
      desc: "Our occupational therapists help children and adolescents with additional needs live life to the fullest by enhancing the individual’s physical, productivity, daily living and self-care skills",
      img: "/container2.webp",
    },
    {
      title: "Occupational Therapy",
      desc: "Feeling overwhelmed by your carrer passion? Learn how to manage stress,avoid burnout, and restore balance so your work remains inspiring and fulfilling",
      img: "/ocupation.webp",
    },
     {
      title: "Services for Children with Additional Needs",
      desc: "Our trained Early Intervention Specialists, supported by our Therapists, provide services for families and their young children with developmental delays and disabilities",
      img: "/conatiner4.webp",
    },
  ];

  return (
    <section className="articles">
      <h2>Our Professional Services</h2>
      <div className="articles-container">
        {articles.map((s, index) => (
          <div key={index} className="article-card">
            <img src={s.img} alt={s.title} />
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Articles;
