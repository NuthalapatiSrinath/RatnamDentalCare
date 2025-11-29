import React from "react";
import styles from "./TreatmentItem.module.css";
import TreatmentItem from "../../components/TreatmentItem/TreatmentItem.jsx";

/**
 * TreatmentsPage — example page that uses TreatmentItem (dynamic)
 * Updated with specific .webp images from the treatments folder.
 */

const treatmentsData = [
  {
    id: 1,
    title: "General Dentistry",
    content: `
      Welcome to our comprehensive care center. We provide a wide range of 
      <strong>Dental Services</strong> to ensure your oral health is in top condition.
      
      Our primary services include:
      <br />• <strong>Teeth Filling</strong> for restoration.
      <br />• <strong>Teeth Whitening, Scaling and Staining of Teeth</strong> treatment for a brighter smile.
      
      We are dedicated to providing high-quality care using modern techniques for all your general dental needs.
    `,
    imageSrc: "/images/treatments/General Dentistry_11zon.webp",
    imageAlt: "General dentistry patient",
    imagePosition: "right",
  },
  {
    id: 2,
    title: "Pediatric Dentistry",
    content: `
      We treat young smiles with gentle care. Our focus is on prevention and early treatment to ensure lifelong oral health.
      
      Our services cover:
      <br />• <strong>Teeth Filling</strong> to treat early decay.
      <br />• <strong>Scaling and Cleaning</strong> to maintain healthy gums.
      
      We ensure a comfortable environment for children, helping them build confidence in their dental care journey.
    `,
    imageSrc: "/images/treatments/Pediatric Dentistry.webp",
    imageAlt: "Child dental check",
    imagePosition: "left",
  },
  {
    id: 3,
    title: "Teeth Whitening",
    content: `
      Achieve a radiant smile with our specialized aesthetic treatments.
      
      We offer:
      <br />• <strong>Teeth Whitening, Scaling and Staining of Teeth</strong> treatments.
      
      Our safe and effective procedures remove stains and discoloration, giving you the bright, confident smile you deserve.
    `,
    imageSrc: "/images/treatments/Teeth Whitening.webp",
    imageAlt: "Teeth whitening treatment",
    imagePosition: "right",
  },
  {
    id: 4,
    title: "Fillings",
    content: `
      Restore damaged teeth effectively with our restorative solutions.
      
      <br />• <strong>Teeth Filling</strong>: We use high-quality materials to repair cavities and restore tooth function.
      <br />• <strong>Zirconia and Ceramic Fixed Teeth</strong>: For more extensive restoration needs.
      
      Our fillings are durable and designed to blend naturally with your smile.
    `,
    imageSrc: "/images/treatments/Fillings_11zon.webp",
    imageAlt: "Dental tooth fillings",
    imagePosition: "left",
  },
  {
    id: 5,
    title: "Root Canal Treatments",
    content: `
      Save your natural tooth with our expert care.
      
      <br />• <strong>Root Canal Treatments</strong>: We treat infected pulp to relieve pain and save the tooth from extraction.
      
      This procedure is essential for deep decay or injury, ensuring you retain your natural teeth for years to come.
    `,
    imageSrc: "/images/treatments/Root Canal Treatment.webp",
    imageAlt: "Root canal treatment",
    imagePosition: "right",
  },
  {
    id: 6,
    title: "Wisdom Tooth Extraction",
    content: `
      Expert surgical solutions for complex dental issues.
      
      We specialize in:
      <br />• <strong>Treatment of Jaw Fractures</strong>.
      <br />• <strong>Treatment of Tumours and Cysts of Jaws</strong>.
      
      Our team ensures safe removal and treatment of impacted teeth and jaw-related conditions with minimal discomfort.
    `,
    imageSrc: "/images/treatments/wisdom tooth extraction.webp",
    imageAlt: "Wisdom tooth extraction",
    imagePosition: "left",
  },
  {
    id: 7,
    title: "Dental Crowns and Bridges",
    content: `
      Durable and aesthetic solutions for missing or damaged teeth.
      
      We provide:
      <br />• <strong>Zirconia and Ceramic Fixed Teeth</strong>.
      
      These high-quality restorations offer superior strength and a natural look, perfectly matching your existing teeth.
    `,
    imageSrc: "/images/treatments/Dental Crowns and Bridges_11zon.webp",
    imageAlt: "Dental crowns and bridges",
    imagePosition: "right",
  },
  {
    id: 8,
    title: "Complete Dentures",
    content: `
      Regain full function and aesthetics. While we offer traditional solutions, we specialize in modern fixed options:
      
      <br />• <strong>Zirconia and Ceramic Fixed Teeth</strong>.
      <br />• <strong>Dental Implants</strong>.
      
      We help you choose the best solution to restore your smile and chewing ability effectively.
    `,
    imageSrc: "/images/treatments/Complete Dentures.webp",
    imageAlt: "Complete dentures",
    imagePosition: "left",
  },
  {
    id: 9,
    title: "Clips and Braces",
    content: `
      Straighten your teeth and correct your bite with our orthodontic services.
      
      <br />• <strong>Invisible Aligners and Dental Braces</strong>.
      
      Whether you prefer clear aligners for a discreet look or traditional braces for complex corrections, we have the right solution for you.
    `,
    imageSrc: "/images/treatments/Clips and Braces.webp",
    imageAlt: "Clips and braces",
    imagePosition: "right",
  },
  {
    id: 10,
    title: "Gum Diseases",
    content: `
      Comprehensive care for soft tissue and serious oral conditions.
      
      Our services include:
      <br />• <strong>Scaling and Staining of Teeth</strong> treatment for gum health.
      <br />• <strong>Treatment of Oral Cancer</strong>.
      <br />• <strong>Treatment of Temporomandibular Joint Problems</strong>.
      
      Early detection and treatment are key to maintaining healthy gums and overall oral hygiene.
    `,
    imageSrc: "/images/treatments/Gum Diseases.webp",
    imageAlt: "Gum disease treatment",
    imagePosition: "left",
  },
  {
    id: 11,
    title: "Laser Treatments",
    content: `
      Advanced laser technology for precise treatments across dental and hair care.
      
      <br />• <strong>Dental Lasers</strong>: For precise, painless dental procedures.
      <br />• <strong>Advanced LLLT Therapy for Hair Regrowth</strong>: Promoting hair growth effectively.
      
      Experience the benefits of modern laser technology with reduced healing times and better results.
    `,
    imageSrc: "/images/treatments/Laser Treatments.webp",
    imageAlt: "Laser dental treatment",
    imagePosition: "right",
  },
  {
    id: 12,
    title: "Dental Implants",
    content: `
      The gold standard for tooth replacement.
      
      <br />• <strong>Dental Implants</strong>: A permanent solution for missing teeth.
      
      Implants provide a strong foundation for fixed replacement teeth, looking, feeling, and functioning just like natural teeth.
    `,
    imageSrc: "/images/treatments/Dental Implants_11zon.webp",
    imageAlt: "Dental implants",
    imagePosition: "left",
  },
  {
    id: 13,
    title: "Facial Cosmetic Services",
    content: `
      Transform your appearance with our comprehensive aesthetic treatments.
      
      <br />• <strong>Facial Cosmetic Surgery and Facial Asymmetry Correction</strong>.
      <br />• <strong>Rhinoplasty – Aesthetic and Functional</strong>.
      <br />• <strong>Botox, Fillers, Facial Lasers, & Facial Boosters</strong>.
      <br />• <strong>Non-surgical Face Lifting / Threads</strong>.
      <br />• <strong>Chemical Peels & Microdermal Abrasion, Facial Rejuvenation</strong>.
      <br />• <strong>Hydrafacial, Oxygen Facial, Photofacial and Carbon Facial</strong>.
      <br />• <strong>Permanent Eyebrows, Lip Color Correction, Semi-permanent BB Glow</strong>.
    `,
    imageSrc: "/images/treatments/Smile Designing.webp",
    imageAlt: "Smile designing",
    imagePosition: "right",
  },
  {
    id: 14,
    title: "Oral & Maxillo-Facial Surgery",
    content: `
      Expert surgical care for Face and Hair.
      
      <strong>Hair Care Services</strong>:
      <br />• <strong>Advanced Hair Transplantation – Painless and Scarless</strong>.
      <br />• <strong>PRP – PRF and GFC Treatment for Hair Regrowth</strong>.
      
      <strong>Surgical Services:</strong>
      <br />• <strong>Treatment of Jaw Fractures</strong>.
      <br />• <strong>Treatment of Tumours and Cysts of Jaws</strong>.
      
      Advanced, painless, and techniques for optimal results.
    `,
    imageSrc: "/images/treatments/Oral & Maxillo-Facial Surgery.webp",
    imageAlt: "Oral and maxillofacial surgery",
    imagePosition: "left",
  },
];

export default function TreatmentsPage() {
  return (
    <div className={styles.page}>
      {/* Hero (left title + breadcrumbs) */}
      <header className={styles.hero}>
        <img
          className={styles.heroImg}
          src="/images/Blogbgmain.webp"
          alt="Hero"
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Treatments</h1>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <a href="/" className={styles.breadcrumbLink}>
              Home
            </a>
            <span className={styles.breadcrumbSep} />
            <span className={styles.breadcrumbCurrent}>Treatments</span>
          </nav>
        </div>
      </header>

      {/* Centered page heading */}
      <div className={styles.pageTitleWrap}>
        <h2 className={styles.pageTitle}>Treatments</h2>
      </div>

      {/* Treatments list */}
      <main className={styles.main}>
        <div className={styles.treatmentsWrap}>
          {treatmentsData.map((t) => (
            <TreatmentItem
              key={t.id}
              title={t.title}
              content={t.content}
              imageSrc={t.imageSrc}
              imageAlt={t.imageAlt}
              imagePosition={t.imagePosition}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
