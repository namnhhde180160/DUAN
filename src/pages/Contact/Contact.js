import React from 'react';
import styles from './Contact.module.scss';
import Header from '../../components/Header/Header';
import { Phone, Mail, Clock, MapPin, Briefcase } from 'lucide-react'; // Sử dụng icon từ thư viện phổ biến hoặc thay thế bằng img/svg

const Contact = () => {
  return (
    <div className={styles.contactPage}>
      {/* Header Banner */}
      <div className={styles.aboutHeroSection}>
        <Header />
      </div>
      <div className={styles.header}>
        <h1>Contact Us</h1>
      </div>

      <div className={styles.container}>
        <div className={styles.contentWrapper}>
          {/* Left Column: Information */}
          <div className={styles.infoSection}>
            <h2>You Will Grow, You Will Succeed. We Promise That</h2>
            <p className={styles.description}>
              Pellentesque arcu facilisis nunc mi proin. Dignissim mattis in lectus
              tincidunt tincidunt ultrices. Diam convallis morbi pellentesque adipiscing.
            </p>

            <div className={styles.detailsGrid}>
              {/* Phone */}
              <div className={styles.detailItem}>
                <div className={styles.icon}>
                  <Phone />
                </div>
                <h4>Call for inquiry</h4>
                <p>+257 388-6895</p>
              </div>

              {/* Email */}
              <div className={styles.detailItem}>
                <div className={styles.icon}>
                  <Mail />
                </div>
                <h4>Send us email</h4>
                <p>kramulous@sbcglobal.net</p>
              </div>

              {/* Opening Hours */}
              <div className={styles.detailItem}>
                <div className={styles.icon}>
                  <Clock />
                </div>
                <h4>Opening hours</h4>
                <p>Mon - Fri: 10AM - 10PM</p>
              </div>

              {/* Office */}
              <div className={styles.detailItem}>
                <div className={styles.icon}>
                  <MapPin />
                </div>
                <h4>Office</h4>
                <p>19 North Road Piscataway, NY 08854</p>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className={styles.formSection}>
            <div className={styles.formHeader}>
              <h3>Contact Info</h3>
              <p>Nibh dis faucibus proin lacus tristique</p>
            </div>

            <form>
              <div className={styles.row}>
                <div className={styles.formGroup}>
                  <label>First Name</label>
                  <input type="text" placeholder="Your name" />
                </div>
                <div className={styles.formGroup}>
                  <label>Last Name</label>
                  <input type="text" placeholder="Your last name" />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label>Email Address</label>
                <input type="email" placeholder="Your E-mail address" />
              </div>

              <div className={styles.formGroup}>
                <label>Message</label>
                <textarea placeholder="Your message..."></textarea>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Map Image Section */}
        <div className={styles.mapSection}>
          {/* Using a placeholder map image or iframe */}
          <img 
            src="https://media.wired.com/photos/59269cd37034dc5f91bec35e/master/pass/GoogleMapTA.jpg" 
            alt="Map Location" 
          />
        </div>

        {/* Partners Logos (Mockup) */}
        <div className={styles.partnersSection}>
            <div className={styles.partnerLogo}>zoom</div>
            <div className={styles.partnerLogo}>tinder</div>
            <div className={styles.partnerLogo}>dribbble</div>
            <div className={styles.partnerLogo}>asana</div>
        </div>
      </div>
    </div>
  );
};

export default Contact;