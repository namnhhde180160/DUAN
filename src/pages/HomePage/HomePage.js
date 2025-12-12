import React, { useState } from 'react';
import {
  Briefcase, Search, Users, Layout, Music, Slack, Chrome, Trello, PenTool,
  MapPin, Clock, DollarSign, Bookmark, Layers, Sprout, Factory, ShoppingBag,
  HardHat, Coffee, GraduationCap, Coins, Truck, Star, Quote, ArrowRight
} from 'lucide-react';
import styles from './HomePage.module.scss';
import Header from '../../components/Header/Header';
import LoginPage from '../LoginPage/LoginPage'; // Giả sử bạn đã tạo thư mục LoginPage ngang hàng HomePage

const HomePage = () => {
  const [showLogin, setShowLogin] = useState(false);

  // Dữ liệu mẫu
  const jobs = [
    { id: 1, title: "Forward Security Director", company: "Bauch, Schuppe and Schulist Co", logoColor: "#FF5733", logoLetter: "B", industry: "Hotels & Tourism", type: "Full time", salary: "$40000-$42000", location: "New-York, USA", timePosted: "10 min ago" },
    { id: 2, title: "Regional Creative Facilitator", company: "Wisozk - Becker Co", logoColor: "#33C1FF", logoLetter: "W", industry: "Media", type: "Part time", salary: "$28000-$32000", location: "Los- Angeles, USA", timePosted: "12 min ago" },
    { id: 3, title: "Internal Integration Planner", company: "Mraz, Quigley and Feest Inc.", logoColor: "#8E44AD", logoLetter: "M", industry: "Construction", type: "Full time", salary: "$48000-$50000", location: "Texas, USA", timePosted: "15 min ago" },
    { id: 4, title: "District Intranet Director", company: "VonRueden - Weber Co", logoColor: "#2ECC71", logoLetter: "V", industry: "Commerce", type: "Full time", salary: "$42000-$48000", location: "Florida, USA", timePosted: "24 min ago" },
    { id: 5, title: "Corporate Tactics Facilitator", company: "Cormier, Turner and Flatley Inc", logoColor: "#F1C40F", logoLetter: "C", industry: "Commerce", type: "Full time", salary: "$38000-$40000", location: "Boston, USA", timePosted: "26 min ago" }
  ];

  const categories = [
    { id: 1, name: "Agriculture", icon: <Sprout size={40} strokeWidth={1.5} />, jobs: "1254 jobs" },
    { id: 2, name: "Metal Production", icon: <Factory size={40} strokeWidth={1.5} />, jobs: "816 jobs" },
    { id: 3, name: "Commerce", icon: <ShoppingBag size={40} strokeWidth={1.5} />, jobs: "2082 jobs" },
    { id: 4, name: "Construction", icon: <HardHat size={40} strokeWidth={1.5} />, jobs: "1520 jobs" },
    { id: 5, name: "Hotels & Tourism", icon: <Coffee size={40} strokeWidth={1.5} />, jobs: "1022 jobs" },
    { id: 6, name: "Education", icon: <GraduationCap size={40} strokeWidth={1.5} />, jobs: "1496 jobs" },
    { id: 7, name: "Financial Services", icon: <Coins size={40} strokeWidth={1.5} />, jobs: "1529 jobs" },
    { id: 8, name: "Transport", icon: <Truck size={40} strokeWidth={1.5} />, jobs: "1244 jobs" },
  ];

  const testimonials = [
    { id: 1, name: "Marco Kihn", role: "Happy Client", title: "Amazing services", text: "Metus faucibus sed turpis lectus feugiat tincidunt. Rhoncus sed tristique in dolor. Mus etiam et vestibulum venenatis.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" },
    { id: 2, name: "Kristin Hester", role: "Happy Client", title: "Everything simple", text: "Mus etiam et vestibulum venenatis viverra ut. Elit morbi bibendum ullamcorper augue faucibus. Nulla et tempor montes.", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" },
    { id: 3, name: "Zion Cisneros", role: "Happy Client", title: "Awesome, thank you!", text: "Rhoncus sed tristique in dolor. Mus etiam et vestibulum venenatis viverra ut. Elit morbi bibendum ullamcorper augue faucibus.", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" }
  ];

  const newsData = [
    { id: 1, tag: "News", date: "30 March 2024", title: "Revitalizing Workplace Morale: Innovative Tactics For Boosting Employee Engagement In 2024", image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    { id: 2, tag: "Blog", date: "30 March 2024", title: "How To Avoid The Top Six Most Common Job Interview Mistakes", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" }
  ];

  return (
    <div className={styles.wrapper}>
      <Header />
      {showLogin && <LoginPage onClose={() => setShowLogin(false)} />}

      <div className={styles.heroSection}>

        <main className={styles.mainContent}>
          <h1 className={styles.title}>Find Your Dream Job Today!</h1>
          <p className={styles.subtitle}>
            Connecting Talent with Opportunity: Your Gateway to Career Success
          </p>
          <div className={styles.searchBox}>
            <div className={styles.inputGroup}>
              <input type="text" placeholder="Job Title or Company" />
            </div>
            <div className={styles.divider}></div>
            <div className={styles.inputGroup}>
              <select defaultValue="">
                <option value="" disabled>Select Location</option>
                <option value="hanoi">Ha Noi</option>
                <option value="hcm">Ho Chi Minh</option>
              </select>
            </div>
            <div className={styles.divider}></div>
            <div className={styles.inputGroup}>
              <select defaultValue="">
                <option value="" disabled>Select Category</option>
                <option value="it">Information Tech</option>
                <option value="marketing">Marketing</option>
              </select>
            </div>
            <button className={styles.searchBtn}>
              <Search size={20} /> Search Job
            </button>
          </div>

          <div className={styles.statsContainer}>
            <div className={styles.statItem}>
              <div className={styles.statIcon}><Briefcase size={24} /></div>
              <div className={styles.statInfo}><strong>25,850</strong><span>Jobs</span></div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statIcon}><Users size={24} /></div>
              <div className={styles.statInfo}><strong>10,250</strong><span>Candidates</span></div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statIcon}><Layout size={24} /></div>
              <div className={styles.statInfo}><strong>18,400</strong><span>Companies</span></div>
            </div>
          </div>
        </main>

        <footer className={styles.partners}>
          <div className={styles.partnerLogo}><Music size={24} /> <span>Spotify</span></div>
          <div className={styles.partnerLogo}><Slack size={24} /> <span>Slack</span></div>
          <div className={styles.partnerLogo}><PenTool size={24} /> <span>Adobe</span></div>
          <div className={styles.partnerLogo}><Trello size={24} /> <span>Asana</span></div>
          <div className={styles.partnerLogo}><Chrome size={24} /> <span>Google</span></div>
        </footer>
      </div>

      <section className={styles.recentJobsSection}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionTitleGroup}>
            <h2>Recent Jobs Available</h2>
            <p>At eu lobortis pretium tincidunt amet lacus ut aenean aliquet...</p>
          </div>
          <a href="#" className={styles.viewAllLink}>View all</a>
        </div>

        <div className={styles.jobList}>
          {jobs.map(job => (
            <div className={styles.jobCard} key={job.id}>
              <div className={styles.timeBadge}>{job.timePosted}</div>
              <div className={styles.jobContentWrapper}>
                <div
                  className={styles.companyLogoWrapper}
                  style={{ backgroundColor: job.logoColor }}
                >
                  {job.logoLetter}
                </div>
                <div className={styles.jobInfo}>
                  <h3>{job.title}</h3>
                  <span className={styles.companyName}>{job.company}</span>
                  <div className={styles.jobTags}>
                    <div className={styles.jobTag}><Layers /> {job.industry}</div>
                    <div className={styles.jobTag}><Clock /> {job.type}</div>
                    <div className={styles.jobTag}><DollarSign /> {job.salary}</div>
                    <div className={styles.jobTag}><MapPin /> {job.location}</div>
                  </div>
                </div>
              </div>
              <div className={styles.jobActions}>
                <button className={styles.btnBookmark}><Bookmark size={22} /></button>
                <button className={styles.btnDetails}>Job Details</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.categorySection}>
        <div className={styles.sectionCenteredHeader}>
          <h2>Browse by Category</h2>
          <p>At eu lobortis pretium tincidunt amet lacus ut aenean aliquet. Blandit a massa elementum id scel...</p>
        </div>
        <div className={styles.categoryGrid}>
          {categories.map(cat => (
            <div className={styles.categoryCard} key={cat.id}>
              <div className={styles.categoryIcon}>{cat.icon}</div>
              <h3 className={styles.categoryTitle}>{cat.name}</h3>
              <span className={styles.categoryBadge}>{cat.jobs}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.featureSection}>
        <div className={styles.featureContainer}>
          <div className={styles.featureImage}></div>
          <div className={styles.featureContent}>
            <h2>Good Life Begins With A Good Company</h2>
            <p>Ultricies purus dolor viverra mi laoreet at cursus justo. Ultrices purus diam egestas amet faucibus tempor blandit. Elit velit mauris aliquam est diam. Leo sagittis consectetur diam morbi erat aenean.</p>
            <div className={styles.featureActions}>
              <button className={styles.btnFeature}>Search Job</button>
              <span className={styles.linkLearnMore}>Learn more</span>
            </div>
          </div>
        </div>

        <div className={styles.featureStats}>
          <div className={styles.fStatItem}>
            <h3>12k+</h3>
            <h4>Clients worldwide</h4>
            <p>At eu lobortis pretium tincidunt amet lacus ut aenean aliquet. Blandit a massa elementum...</p>
          </div>
          <div className={styles.fStatItem}>
            <h3>20k+</h3>
            <h4>Active resume</h4>
            <p>At eu lobortis pretium tincidunt amet lacus ut aenean aliquet. Blandit a massa elementum...</p>
          </div>
          <div className={styles.fStatItem}>
            <h3>18k+</h3>
            <h4>Companies</h4>
            <p>At eu lobortis pretium tincidunt amet lacus ut aenean aliquet. Blandit a massa elementum...</p>
          </div>
        </div>
      </section>

      <div className={styles.ctaBanner}>
        <div className={styles.ctaContent}>
          <h2>Create A Better Future For Yourself</h2>
          <p>At eu lobortis pretium tincidunt amet lacus ut aenean aliquet. Blandit a massa elementum id scelerisque rhoncus...</p>
          <button className={styles.btnFeature}>Search Job</button>
        </div>
        <div className={styles.ctaImageSide}></div>
      </div>

      <section className={styles.testimonialsSection}>
        <div className={styles.sectionCenteredHeader}>
          <h2>Testimonials from Our Customers</h2>
          <p>At eu lobortis pretium tincidunt amet lacus ut aenean aliquet. Blandit a massa elementum id...</p>
        </div>

        <div className={styles.testimonialsGrid}>
          {testimonials.map(item => (
            <div className={styles.testimonialCard} key={item.id}>
              <div className={styles.stars}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="#FFD700" strokeWidth={0} />
                ))}
              </div>
              <h3 className={styles.testimonialTitle}>{item.title}</h3>
              <p className={styles.testimonialText}>{item.text}</p>
              <div className={styles.userProfile}>
                <div
                  className={styles.userAvatar}
                  style={{ backgroundImage: `url(${item.avatar})` }}
                ></div>
                <div className={styles.userInfo}>
                  <h4>{item.name}</h4>
                  <span>{item.role}</span>
                </div>
              </div>
              <div className={styles.quoteIcon}>
                <Quote size={40} fill="var(--primary-color)" strokeWidth={0} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.newsSection}>
        <div className={styles.sectionHeader} style={{ maxWidth: '1200px', margin: '0 auto 40px auto' }}>
          <div className={styles.sectionTitleGroup}>
            <h2>News and Blog</h2>
            <p>Metus faucibus sed turpis lectus feugiat tincidunt. Rhoncus sed tristique in dolor</p>
          </div>
          <a href="#" className={styles.viewAllLink}>View all</a>
        </div>

        <div className={styles.newsGrid}>
          {newsData.map(item => (
            <div className={styles.newsCard} key={item.id}>
              <div className={styles.newsImageWrapper}>
                <div
                  className={styles.newsImage}
                  style={{ backgroundImage: `url(${item.image})` }}
                ></div>
                <span className={styles.newsBadge}>{item.tag}</span>
              </div>
              <div className={styles.newsContent}>
                <p className={styles.newsDate}>{item.date}</p>
                <h3 className={styles.newsTitle}>{item.title}</h3>
                <a href="#" className={styles.newsReadMore}>
                  Read more <ArrowRight size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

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

export default HomePage;