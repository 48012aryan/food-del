import React from "react";
import "./AboutUs.css";
import { FaInstagram, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

// ✅ Directly import your images
import about1 from "../../assets/about1.jpg";
import about2 from "../../assets/about2.jpg";
import about3 from "../../assets/about3.jpg";
import about4 from "../../assets/about4.jpg";

const AboutUs = () => {
  const team = [
    {
      name: "Aryan Hirapara",
      image: about1,
      year: "TYBCA-113",
      instagram: "https://www.instagram.com/_aryan_hirpara?igsh=eWJvMTg0a2c4bTBy",
      email: "aryanhirapara204@gmail.com",
      phone: "tel:+918128148012",
      role: "Leader",
    },
    {
      name: "Savan Miyani",
      image: about2,
      year: "TYBCA-226",
      instagram: "https://www.instagram.com/_savan_miyani?igsh=a3hlNXQ1eG95YmU4",
      email: "maiyanisavan@gmail.com",
      phone: "tel:+917405137961",
      role: "Member",
    },
    {
      name: "Khushi Mepani",
      image: about3,
      year: "TYBCA-221",
      instagram: "https://www.instagram.com/_khushi_mepani?igsh=NGh6Y25saGVlZmc2",
      email: "Khushimepani50@gmail.com",
      phone: "tel:+919033818506",
      role: "Member",
    },
    {
      name: "Tisha Narola",
      image: about4,  // ✅ fixed
      year: "TYBCA-239",
      instagram: "https://www.instagram.com/tishanarolaa?igsh=cTNpMnN2bGdyZGYx",
      email: "tishanarola@gmail.com",
      phone: "tel:+919825109282",
      role: "Member",
    },
  ];

  return (
    <div className="aboutus" id="about">
      <h2>Meet Our Team</h2>
      <p>
        We are passionate TYBCA students working together to brew a unique
        experience with <strong>The Espresso Cafe</strong>.
      </p>
      <div className="team-container">
        {team.map((member, index) => (
          <div key={index} className="team-card">
            <img src={member.image} alt={member.name} />
            <h3>
              {member.name} {member.role === "Leader" && "(Leader)"}
            </h3>
            <p className="year">{member.year}</p>
            <div className="contact-icons">
              <a href={member.instagram} target="_blank" rel="noopener noreferrer">
                <FaInstagram />
              </a>
              <a href={`mailto:${member.email}`}>
                <FaEnvelope />
              </a>
              <a href={member.phone}>
                <FaPhoneAlt />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutUs;
