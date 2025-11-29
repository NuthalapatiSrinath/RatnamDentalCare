import React from "react";
import {
  Smile,
  Activity,
  Hammer,
  Stethoscope,
  Sparkles,
  Scissors,
} from "lucide-react";
// Note: Added 'Sparkles' to imports for Cosmetic/Skin services
import styles from "./ServicesSection.module.css";

const services = [
  {
    id: 1,
    title: "Advanced Dental Solutions",
    description:
      "Experience cutting-edge care with Dental Implants, Dental Lasers, and high-quality Zirconia & Ceramic fixed teeth for durable, natural-looking restoration.",
    icon: <Activity size={48} strokeWidth={1.5} />,
    link: "/services/advanced-dental",
  },
  {
    id: 2,
    title: "General & Orthodontics",
    description:
      "Comprehensive care including Invisible Aligners, Dental Braces, Root Canal Treatments, Teeth Whitening, Scaling, Bleaching, and composite Fillings.",
    icon: <Smile size={48} strokeWidth={1.5} />,
    link: "/services/general-ortho",
  },
  {
    id: 3,
    title: "Maxillofacial Surgery",
    description:
      "Expert surgical treatments for complex conditions including Jaw Fractures, Tumors and Cysts of Jaws, Oral Cancer, and Temporomandibular Joint (TMJ) problems.",
    icon: <Stethoscope size={48} strokeWidth={1.5} />,
    link: "/services/surgery",
  },
  {
    id: 4,
    title: "Facial Contouring & Lifting",
    description:
      "Reshape and define your features with Facial Contouring, Asymmetry Correction, Rhinoplasty (Aesthetic & Functional), and Non-surgical Face Lifting with threads.",
    icon: <Hammer size={48} strokeWidth={1.5} />,
    link: "/services/facial-contouring",
  },
  {
    id: 5,
    title: "Skin Rejuvenation & Aesthetics",
    description:
      "Revitalize your look with Botox Fillers, Hydrafacial, Oxygen & Carbon Facials, Facial Boosters, Permanent Eyebrows, Lip Color Correction, and BB Glow.",
    icon: <Sparkles size={48} strokeWidth={1.5} />,
    link: "/services/skin-aesthetics",
  },
  {
    id: 6,
    title: "Hair Care Services",
    description:
      "Restore confidence with Advanced Hair Transplantation, PRP-PRF & GFC Treatments for regrowth, and Advanced Laser Therapy for hair restoration.",
    icon: <Scissors size={48} strokeWidth={1.5} />,
    link: "/services/hair-care",
  },
];

export default function ServicesSection() {
  const handleMoreClick = () => {
    console.log("Navigate to all treatments page");
    window.location.href = "/treatments";
  };

  return (
    <section className={styles.section} id="services">
      <div className={styles.container}>
        <span className={styles.subHeading}>OUR SERVICES</span>
        <h2 className={styles.mainHeading}>What We Provide</h2>

        <div className={styles.grid}>
          {services.map((service) => (
            <div key={service.id} className={styles.card}>
              <div className={styles.iconWrapper}>{service.icon}</div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDescription}>{service.description}</p>
              {/* <a href={service.link} className={styles.knowMore}>
                Know More &rsaquo;
              </a> */}
            </div>
          ))}
        </div>

        <button onClick={handleMoreClick} className={styles.moreBtn}>
          MORE TREATMENTS
        </button>
      </div>
    </section>
  );
}
