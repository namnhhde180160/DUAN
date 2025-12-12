import React from 'react';
import styles from './Detail.module.scss';
import Header from '../../components/Header/Header';
import { 
  Briefcase, Clock, DollarSign, MapPin, Bookmark, Check, 
  Facebook, Twitter, Linkedin, User, Mail, Phone, MessageSquare 
} from 'lucide-react';

const Detail = () => {
  return (
    <div className={styles.detailPage}>
      {/* Header Banner */}
      <div className={styles.aboutHeroSection}>
        <Header />
      </div>
      <div className={styles.header}>
        <h1>Job Details</h1>
      </div>

      <div className={styles.container}>
        
        {/* --- LEFT COLUMN: Main Content --- */}
        <div className={styles.mainContent}>
          
          {/* Job Header */}
          <div className={styles.jobHeader}>
            <div className={styles.metaTop}>
              <span className={styles.postedTime}>10 min ago</span>
              <Bookmark className={styles.bookmarkIcon} />
            </div>
            
            <div className={styles.titleSection}>
              <img 
                src="https://cdn-icons-png.flaticon.com/512/732/732200.png" 
                alt="Company Logo" 
                className={styles.companyLogo} 
              />
              <div className={styles.titleText}>
                <h2>Corporate Solutions Executive</h2>
                <p>Leffler and Sons</p>
              </div>
            </div>

            <div className={styles.jobMetaIcons}>
              <div className={styles.metaItem}>
                <Briefcase />
                <span>Commerce</span>
              </div>
              <div className={styles.metaItem}>
                <Clock />
                <span>Full Time</span>
              </div>
              <div className={styles.metaItem}>
                <DollarSign />
                <span>$40000-$42000</span>
              </div>
              <div className={styles.metaItem}>
                <MapPin />
                <span>New-York, USA</span>
              </div>
            </div>
          </div>

          {/* Job Description */}
          <div className={styles.contentSection}>
            <h3>Job Description</h3>
            <p>
              Nunc sed a mi purus. Nibh dis faucibus proin lacus tristique. Sit congue non vitae odio sit erat in. 
              Felis eu ultrices a sed massa. Commodo fringilla sed tempor risus laoreet ultricies ipsum. 
              Malesuada morbi faucibus in fabula lectus. Nisl enim feugiat enim volutpat. 
              Sem quis viverra viverra odio mauris nunc.
            </p>
            <p>
               Et nunc at tempus duis nisl sed massa. Ornare varius faucibus nisi vitae vitae cras ornare. 
               Cras facilisis dignissim augue lorem amet adipiscing cursus fames mauris. 
               Tortor amet porta proin in. Orci imperdiet nisi dignissim pellentesque morbi vitae. 
               Quisque tincidunt metus lectus porta eget blandit euismod sem nunc.
            </p>
          </div>

          {/* Key Responsibilities */}
          <div className={styles.contentSection}>
            <h3>Key Responsibilities</h3>
            <ul className={styles.checkList}>
              <li><Check /> Et nunc at tempus duis nisl sed massa. Ornare varius faucibus nisi vitae vitae cras ornare.</li>
              <li><Check /> Cras facilisis dignissim augue lorem amet adipiscing cursus fames mauris.</li>
              <li><Check /> Ornare varius faucibus nisi vitae vitae cras ornare. Cras facilisis dignissim augue lorem amet adipiscing.</li>
              <li><Check /> Tortor amet porta proin in. Orci imperdiet nisi dignissim pellentesque morbi vitae.</li>
              <li><Check /> Quisque tincidunt metus lectus porta eget blandit euismod sem nunc.</li>
            </ul>
          </div>

          {/* Professional Skills */}
          <div className={styles.contentSection}>
            <h3>Professional Skills</h3>
            <ul className={styles.checkList}>
              <li><Check /> Et nunc at tempus duis nisl sed massa. Ornare varius faucibus nisi vitae vitae.</li>
              <li><Check /> Ornare varius faucibus nisi vitae vitae cras ornare.</li>
              <li><Check /> Tortor amet porta proin in. Orci imperdiet nisi dignissim pellentesque.</li>
              <li><Check /> Tortor amet porta proin in. Orci imperdiet nisi dignissim pellentesque morbi vitae.</li>
            </ul>
          </div>

          {/* Tags & Share */}
          <div className={styles.footerMeta}>
            <div className={styles.tags}>
              <span className={styles.label}>Tags:</span>
              <span className={styles.tag}>Full time</span>
              <span className={styles.tag}>Commerce</span>
              <span className={styles.tag}>New - York</span>
              <span className={styles.tag}>Corporate</span>
            </div>
            <div className={styles.share}>
              <span>Share Job:</span>
              <div className={styles.socialIcon}><Facebook /></div>
              <div className={styles.socialIcon}><Twitter /></div>
              <div className={styles.socialIcon}><Linkedin /></div>
            </div>
          </div>

          {/* Related Jobs */}
          <div className={styles.relatedJobs}>
            <h3>Related Jobs</h3>
            <p>At eu lobortis pretium tincidunt amet lacus ut aenean sagist</p>
            
            <div className={styles.jobList}>
              {/* Job Card 1 */}
              <div className={styles.jobCard}>
                <div className={styles.cardTop}>
                    <span className={styles.timeTag}>24 min ago</span>
                    <Bookmark className={styles.bookmark} size={20}/>
                </div>
                <div className={styles.cardHeader}>
                    <img src="https://cdn-icons-png.flaticon.com/512/3011/3011270.png" alt="Logo" />
                    <div>
                        <h4>Internal Creative Coordinator</h4>
                        <p>Cases Group</p>
                    </div>
                </div>
                <div className={styles.cardFooter}>
                    <div className={styles.metaInfo}>
                        <span><Briefcase /> Commerce</span>
                        <span><Clock /> Full Time</span>
                        <span><DollarSign /> $4000-$4600</span>
                        <span><MapPin /> New-York, USA</span>
                    </div>
                    <button className={styles.detailBtn}>Job Details</button>
                </div>
              </div>

               {/* Job Card 2 */}
               <div className={styles.jobCard}>
                <div className={styles.cardTop}>
                    <span className={styles.timeTag}>24 min ago</span>
                    <Bookmark className={styles.bookmark} size={20}/>
                </div>
                <div className={styles.cardHeader}>
                    <img src="https://cdn-icons-png.flaticon.com/512/2702/2702602.png" alt="Logo" />
                    <div>
                        <h4>District Intranet Director</h4>
                        <p>VonRueden - Weber Co</p>
                    </div>
                </div>
                <div className={styles.cardFooter}>
                    <div className={styles.metaInfo}>
                        <span><Briefcase /> Commerce</span>
                        <span><Clock /> Full Time</span>
                        <span><DollarSign /> $42000-$48000</span>
                        <span><MapPin /> New-York, USA</span>
                    </div>
                    <button className={styles.detailBtn}>Job Details</button>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* --- RIGHT COLUMN: Sidebar --- */}
        <div className={styles.sidebar}>
          
          <button className={styles.applyBtn}>Apply Job</button>

          {/* Job Overview Widget */}
          <div className={styles.sidebarWidget}>
            <h4>Job Overview</h4>
            <div className={styles.overviewList}>
              <div className={styles.overviewItem}>
                <div className={styles.iconBox}><User /></div>
                <div className={styles.itemText}>
                  <span className={styles.label}>Job Title</span>
                  <span className={styles.value}>Corporate Solutions Executive</span>
                </div>
              </div>
              <div className={styles.overviewItem}>
                <div className={styles.iconBox}><Clock /></div>
                <div className={styles.itemText}>
                  <span className={styles.label}>Job Type</span>
                  <span className={styles.value}>Full Time</span>
                </div>
              </div>
              <div className={styles.overviewItem}>
                <div className={styles.iconBox}><Briefcase /></div>
                <div className={styles.itemText}>
                  <span className={styles.label}>Category</span>
                  <span className={styles.value}>Commerce</span>
                </div>
              </div>
              <div className={styles.overviewItem}>
                <div className={styles.iconBox}><Check /></div>
                <div className={styles.itemText}>
                  <span className={styles.label}>Experience</span>
                  <span className={styles.value}>5 Years</span>
                </div>
              </div>
               <div className={styles.overviewItem}>
                <div className={styles.iconBox}><DollarSign /></div>
                <div className={styles.itemText}>
                  <span className={styles.label}>Offered Salary</span>
                  <span className={styles.value}>$40000-$42000</span>
                </div>
              </div>
              <div className={styles.overviewItem}>
                <div className={styles.iconBox}><MapPin /></div>
                <div className={styles.itemText}>
                  <span className={styles.label}>Location</span>
                  <span className={styles.value}>New-York, USA</span>
                </div>
              </div>
            </div>
            
            <div className={styles.miniMap}>
                {/* Placeholder for Map */}
                <img src="https://media.wired.com/photos/59269cd37034dc5f91bec35e/master/pass/GoogleMapTA.jpg" alt="Map" />
            </div>
          </div>

          {/* Send Us Message Widget */}
          <div className={styles.sidebarWidget}>
             <h4>Send Us Message</h4>
             <form className={styles.sidebarForm}>
                <div className={styles.inputGroup}>
                    <input type="text" placeholder="Full name" />
                </div>
                <div className={styles.inputGroup}>
                    <input type="email" placeholder="Email Address" />
                </div>
                <div className={styles.inputGroup}>
                    <input type="tel" placeholder="Phone Number" />
                </div>
                <div className={styles.inputGroup}>
                    <textarea placeholder="Your Message"></textarea>
                </div>
                <button type="submit" className={styles.sendBtn}>Send Message</button>
             </form>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Detail;