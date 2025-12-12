import React from 'react';
import { Briefcase, UserPlus, FileText, Search, CheckCircle } from 'lucide-react';
import Header from '../../components/Header/Header';
import styles from './AboutUs.module.scss';

const AboutUs = () => {
  const steps = [
    {
      id: 1,
      icon: <UserPlus size={40} />,
      title: "Create Account",
      desc: "Nunc sed a nisl purus. Nibh dis faucibus proin lacus"
    },
    {
      id: 2,
      icon: <FileText size={40} />,
      title: "Upload Resume",
      desc: "Felis eu ultrices a sed massa. Commodo fringilla sed tempor"
    },
    {
      id: 3,
      icon: <Briefcase size={40} />,
      title: "Find Jobs",
      desc: "Commodo fringilla sed tempor risus laoreet ultricies ipsum"
    },
    {
      id: 4,
      icon: <CheckCircle size={40} />,
      title: "Apply Job",
      desc: "Nisi enim feugiat enim volutpat. Sem quis viverra"
    }
  ];

  return (
    <div className={styles.wrapper}>
      {/* --- Hero Section --- */}
      <div className={styles.aboutHeroSection}>
        <Header />
        <div className={styles.pageHeaderContainer}>
          <h1 className={styles.pageTitle}>About Us</h1>
        </div>
      </div>

      {/* --- Intro Section --- */}
      <section className={styles.introSection}>
        <div className={styles.introContent}>
          <h2 className={styles.introTitle}>
            Et nunc ut tempus duis nisl sed massa
          </h2>
          <p className={styles.introText}>
            Nunc sed a nisl purus. Nibh dis faucibus proin lacus tristique. Sit congue non vitae odio sit erat in. Felis eu ultrices a sed massa. Commodo fringilla sed tempor risus laoreet ultricies ipsum. Habitasse morbi faucibus in iaculis lectus. Nisi enim feugiat enim volutpat. Sem quis viverra viverra odio mauris nunc.
          </p>
        </div>
        <div className={styles.introImage}></div>
      </section>

      {/* --- How it works Section --- */}
      <section className={styles.howItWorksSection}>
        <div className={styles.sectionCenteredHeader}>
          <h2>How it works</h2>
          <p>At eu lobortis pretium tincidunt amet lacus ut aenean aliquet. Blandit a massa elementum id scelerisque rhoncus...</p>
        </div>

        <div className={styles.stepsGrid}>
          {steps.map(step => (
            <div className={styles.stepCard} key={step.id}>
              <div className={styles.stepIcon}>{step.icon}</div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerCol}>
            <div className={styles.footerLogo}>
              <Briefcase size={28} color="white" />
              <span>Job</span>
            </div>
            <p className={styles.footerDesc}>
              Quis enim pellentesque viverra tellus eget malesuada facilisis. Congue nibh vivamus aliquet nunc mauris d...
            </p>
          </div>
          <div className={styles.footerCol}>
            <h3>Company</h3>
            <ul className={styles.footerLinks}>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Our Team</a></li>
              <li><a href="#">Partners</a></li>
              <li><a href="#">For Candidates</a></li>
              <li><a href="#">For Employers</a></li>
            </ul>
          </div>
          <div className={styles.footerCol}>
            <h3>Job Categories</h3>
            <ul className={styles.footerLinks}>
              <li><a href="#">Telecommunications</a></li>
              <li><a href="#">Hotels & Tourism</a></li>
              <li><a href="#">Construction</a></li>
              <li><a href="#">Education</a></li>
              <li><a href="#">Financial Services</a></li>
            </ul>
          </div>
          <div className={styles.footerCol}>
            <h3>Newsletter</h3>
            <p className={styles.newsletterText}>
              Eu nunc pretium vitae platea. Non netus elementum vulputate
            </p>
            <div className={styles.newsletterForm}>
              <input type="email" placeholder="Email Address" />
              <button className={styles.btnSubscribe}>Subscribe now</button>
            </div>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <span>© Copyright Job Portal 2024. Designed by Figma.guru</span>
          <div className={styles.footerBottomLinks}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AboutUs;