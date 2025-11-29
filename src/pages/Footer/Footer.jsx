import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <div className={styles.footerWrapper}>
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {/* Column 1: Brand / About */}
            <div className={styles.column}>
              <div className={styles.logoImage}>
                <img
                  src="/images/logo.webp"
                  alt="Ratnam Denti Care"
                  className={styles.footerLogo}
                />
              </div>
              <p className={styles.brandDescription}>
                At Ratnam Care, we’re dedicated to personalized, gentle dental
                care for kids, teens, and adults—making every visit comfortable
                and focused on your smile.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div className={styles.column}>
              <h3 className={styles.columnHeading}>Quick Links</h3>
              <ul className={styles.linkList}>
                <li className={styles.linkItem}>
                  <a href="/" className={styles.link}>
                    Home
                  </a>
                </li>
                <li className={styles.linkItem}>
                  <a href="/about" className={styles.link}>
                    About Us
                  </a>
                </li>
                <li className={styles.linkItem}>
                  <a href="/treatments" className={styles.link}>
                    Treatments
                  </a>
                </li>
                <li className={styles.linkItem}>
                  <a href="/gallery" className={styles.link}>
                    Gallery
                  </a>
                </li>
                <li className={styles.linkItem}>
                  <a href="/blogs" className={styles.link}>
                    Blogs
                  </a>
                </li>
                <li className={styles.linkItem}>
                  <a href="/contact" className={styles.link}>
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Our Treatments */}
            <div className={styles.column}>
              <h3 className={styles.columnHeading}>Our Treatments</h3>
              <ul className={styles.linkList}>
                <li className={styles.linkItem}>
                  <a href="/treatments" className={styles.link}>
                    Dental Implants
                  </a>
                </li>
                <li className={styles.linkItem}>
                  <a href="/treatments" className={styles.link}>
                    Dental Services
                  </a>
                </li>
                <li className={styles.linkItem}>
                  <a href="/treatments" className={styles.link}>
                    Facial Cosmetic Services
                  </a>
                </li>
                {/* <li className={styles.linkItem}>
                  <a href="/treatments" className={styles.link}>
                    Hair Care Services
                  </a>
                </li> */}
                <li className={styles.linkItem}>
                  <a href="/treatments" className={styles.link}>
                    Facial Boosters
                  </a>
                </li>
                <li className={styles.linkItem}>
                  <a href="/treatments" className={styles.link}>
                    Lip Color Correction
                  </a>
                </li>
                <li className={styles.linkItem}>
                  <a href="/treatments" className={styles.link}>
                    Advanced Hair Transplantation
                  </a>
                </li>
                <li className={styles.linkItem}>
                  <a href="/treatments" className={styles.link}>
                    Advanced Laser therapy for Hair regrowth
                  </a>
                </li>
                {/* <li className={styles.linkItem}>
                  <a href="/treatments" className={styles.link}>
                    Teeth Whitening and filling
                  </a>
                </li> */}
              </ul>
            </div>

            {/* Column 4: Contact Us */}
            <div className={styles.column}>
              <h3 className={styles.columnHeading}>Contact Us</h3>
              <div className={styles.contactList}>
                {/* Email */}
                <div className={styles.contactItem}>
                  <div className={styles.iconWrapper}>
                    <Mail size={20} color="white" />
                  </div>
                  <div className={styles.contactText}>
                    <a
                      href="mailto:ratnamdentalcare@gmail.com"
                      className={styles.contactLink}
                    >
                      ratnamdentalcare@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className={styles.contactItem}>
                  <div className={styles.iconWrapper}>
                    <Phone size={20} color="white" />
                  </div>
                  <div className={styles.contactText}>
                    <a href="tel:+916302256771" className={styles.contactLink}>
                      +91 63022 36774
                    </a>
                    <span>, </span>
                    <a href="tel:+918374062647" className={styles.contactLink}>
                      +91 83740 82674
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className={styles.contactItem}>
                  <div className={styles.iconWrapper}>
                    <MapPin size={20} color="white" />
                  </div>
                  <div className={styles.contactText}>
                    Dr. Rathan’s Dental Implants, Facial Cosmetic and Hair
                    Transplantation Clinic
                    <br />
                    38/121-37/A, 1st Floor,
                    <br />
                    Govindu Residency,Beside Apollo Pharmacy,
                    <br />
                    Rayachoti, Annamayya District.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright Section - Centered */}
          <div className={styles.copyright}>
            Copyright © 2024 Ratnam Denti Care. All rights reserved. Designed &
            Developed By Panacea IT Services – +91 8686818384
          </div>
        </div>
      </footer>
    </div>
  );
}
