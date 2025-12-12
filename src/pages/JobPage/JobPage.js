import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Layers, Clock, DollarSign, MapPin, Bookmark, Instagram, Zap, Utensils, Smartphone } from 'lucide-react';
import Header from '../../components/Header/Header';
import styles from './JobPage.module.scss';

const JobPage = () => {
  const navigate = useNavigate();
  const jobs = [
    { id: 1, title: "Forward Security Director", company: "Bauch, Schuppe and Schulist Co", logoColor: "#FF5733", logoLetter: "B", industry: "Hotels & Tourism", type: "Full time", salary: "$40000-$42000", location: "New-York, USA", timePosted: "10 min ago" },
    { id: 2, title: "Regional Creative Facilitator", company: "Wisozk - Becker Co", logoColor: "#33C1FF", logoLetter: "W", industry: "Media", type: "Part time", salary: "$28000-$32000", location: "Los- Angeles, USA", timePosted: "12 min ago" },
    { id: 3, title: "Internal Integration Planner", company: "Mraz, Quigley and Feest Inc.", logoColor: "#8E44AD", logoLetter: "M", industry: "Construction", type: "Full time", salary: "$48000-$50000", location: "Texas, USA", timePosted: "15 min ago" },
    { id: 4, title: "District Intranet Director", company: "VonRueden - Weber Co", logoColor: "#2ECC71", logoLetter: "V", industry: "Commerce", type: "Full time", salary: "$42000-$48000", location: "Florida, USA", timePosted: "24 min ago" },
    { id: 5, title: "Corporate Tactics Facilitator", company: "Cormier, Turner and Flatley Inc", logoColor: "#F1C40F", logoLetter: "C", industry: "Commerce", type: "Full time", salary: "$38000-$40000", location: "Boston, USA", timePosted: "26 min ago" },
    { id: 6, title: "Senior UX Designer", company: "Adobe Inc.", logoColor: "#FF0000", logoLetter: "A", industry: "Design", type: "Remote", salary: "$60000-$80000", location: "San Francisco, USA", timePosted: "1 hour ago" },
  ];

  const topCompanies = [
    { id: 1, name: "Instagram", icon: <Instagram size={40} />, jobs: "8 open jobs", desc: "Elit velit mauris aliquam est diam. Leo sagittis consectetur diam morbi erat" },
    { id: 2, name: "Tesla", icon: <Zap size={40} />, jobs: "18 open jobs", desc: "At pellentesque amet odio cras imperdiet nisl. Ac magna aliquet massa leo" },
    { id: 3, name: "McDonald's", icon: <Utensils size={40} />, jobs: "12 open jobs", desc: "Odio aliquet tellus tellus maecenas. Faucibus in viverra venenatis phasellus" },
    { id: 4, name: "Apple", icon: <Smartphone size={40} />, jobs: "9 open jobs", desc: "Et odio sem tellus ultrices posuere consequat. Tristique nascetur sapien" },
  ];

  return (
    <div className={styles.wrapper}>
      <div className={styles.jobHeroSection}>
        <Header />
        <div className={styles.pageHeaderContainer}><h1 className={styles.pageTitle}>Jobs</h1></div>
      </div>
      <div className={styles.mainContainer}>
        <aside className={styles.sidebar}>
          <div className={styles.filterGroup}><h3>Search by Job Title</h3><input type="text" placeholder="Job title or company" className={styles.searchInput} /></div>
          <div className={styles.filterGroup}><h3>Location</h3><select className={styles.selectInput} defaultValue=""><option value="" disabled>Choose city</option><option value="hanoi">Ha Noi</option><option value="hcm">Ho Chi Minh</option></select></div>
          <div className={styles.filterGroup}><h3>Category</h3><div className={styles.checkboxList}><label className={styles.checkboxItem}><input type="checkbox" /><span>Commerce</span><span className={styles.count}>10</span></label><label className={styles.checkboxItem}><input type="checkbox" /><span>Telecommunications</span><span className={styles.count}>10</span></label><label className={styles.checkboxItem}><input type="checkbox" /><span>Hotels & Tourism</span><span className={styles.count}>10</span></label><label className={styles.checkboxItem}><input type="checkbox" /><span>Education</span><span className={styles.count}>10</span></label><label className={styles.checkboxItem}><input type="checkbox" /><span>Financial Services</span><span className={styles.count}>10</span></label></div><button className={styles.btnShowMore}>Show More</button></div>
          <div className={styles.filterGroup}><h3>Job Type</h3><div className={styles.checkboxList}><label className={styles.checkboxItem}><input type="checkbox" /><span>Full Time</span><span className={styles.count}>10</span></label><label className={styles.checkboxItem}><input type="checkbox" /><span>Part Time</span><span className={styles.count}>10</span></label><label className={styles.checkboxItem}><input type="checkbox" /><span>Freelance</span><span className={styles.count}>10</span></label></div></div>
          <div className={styles.filterGroup}><h3>Experience Level</h3><div className={styles.checkboxList}><label className={styles.checkboxItem}><input type="checkbox" /><span>No-experience</span><span className={styles.count}>10</span></label><label className={styles.checkboxItem}><input type="checkbox" /><span>Fresher</span><span className={styles.count}>10</span></label><label className={styles.checkboxItem}><input type="checkbox" /><span>Intermediate</span><span className={styles.count}>10</span></label><label className={styles.checkboxItem}><input type="checkbox" /><span>Expert</span><span className={styles.count}>10</span></label></div></div>
          <div className={styles.filterGroup}><h3>Salary</h3><input type="range" className={styles.salarySlider} /><div style={{display:'flex', justifyContent:'space-between', fontSize:'0.85rem', marginTop:'5px'}}><span>Salary: $0 - $9999</span><span style={{color:'#2FA896', cursor:'pointer', fontWeight:'600'}}>Apply</span></div></div>
          <div className={styles.filterGroup}><h3>Tags</h3><div className={styles.tagList}><span className={styles.tag}>engineering</span><span className={styles.tag}>design</span><span className={styles.tag}>ui/ux</span><span className={styles.tag}>marketing</span><span className={styles.tag}>management</span><span className={styles.tag}>soft</span></div></div>
        </aside>
        <div className={styles.jobContent}>
          <div className={styles.contentHeader}><p>Showing 6-6 of 10 results</p><select><option>Sort by latest</option><option>Sort by oldest</option></select></div>
          <div className={styles.jobList}>
            {jobs.map(job => (
              <div className={styles.jobCard} key={job.id}>
                <div className={styles.timeBadge}>{job.timePosted}</div>
                <div className={styles.jobContentWrapper}>
                  <div className={styles.companyLogoWrapper} style={{ backgroundColor: job.logoColor }}>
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
                  <button className={styles.btnBookmark}>
                    <Bookmark size={22} />
                  </button>
                  <button 
                    className={styles.btnDetails} 
                    onClick={() => navigate('/Detail')}
                  >
                    Job Details
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pagination}><button className={styles.active}>1</button><button>2</button><button className={styles.nextBtn}>Next &gt;</button></div>
        </div>
      </div>
      <section className={styles.topCompanySection}>
        <div className={styles.sectionCenteredHeader}><h2>Top Company</h2><p>At eu lobortis pretium tincidunt amet lacus ut aenean aliquet. Blandit a massa elementum</p></div>
        <div className={styles.companyGrid}>{topCompanies.map(company => (<div className={styles.companyCard} key={company.id}><div className={styles.companyIcon}>{company.icon}</div><h3 className={styles.companyTitle}>{company.name}</h3><p className={styles.companyDesc}>{company.desc}</p><span className={styles.companyOpenJobs}>{company.jobs}</span></div>))}</div>
      </section>
      <footer className={styles.footer}><div className={styles.footerContent}><div className={styles.footerCol}><div className={styles.footerLogo}><Briefcase size={28} color="white" /><span>Job</span></div><p className={styles.footerDesc}>Quis enim pellentesque viverra tellus eget malesuada facilisis. Congue nibh vivamus aliquet nunc mauris d...</p></div><div className={styles.footerCol}><h3>Company</h3><ul className={styles.footerLinks}><li><a href="#">About Us</a></li><li><a href="#">Our Team</a></li><li><a href="#">Partners</a></li><li><a href="#">For Candidates</a></li><li><a href="#">For Employers</a></li></ul></div><div className={styles.footerCol}><h3>Job Categories</h3><ul className={styles.footerLinks}><li><a href="#">Telecommunications</a></li><li><a href="#">Hotels & Tourism</a></li><li><a href="#">Construction</a></li><li><a href="#">Education</a></li><li><a href="#">Financial Services</a></li></ul></div><div className={styles.footerCol}><h3>Newsletter</h3><p className="newsletterText">Eu nunc pretium vitae platea. Non netus elementum vulputate</p><div className="newsletterForm"><input type="email" placeholder="Email Address" /><button className="btnSubscribe">Subscribe now</button></div></div></div><div className="footerBottom"><span>© Copyright Job Portal 2024. Designed by Figma.guru</span><div className="footerBottomLinks"><a href="#">Privacy Policy</a><a href="#">Terms & Conditions</a></div></div></footer>
    </div>
  );
};

export default JobPage;