// components/Team.js
import React from 'react';
import shalini from '../../../assets/images/ava-2.jpg';
import Anshika from '../../../assets/images/ava-1.jpg';
import Aishvi from '../../../assets/images/ava-3.jpg';

import './team.css';

const Team = () => {
  return (
    <section className="team-section">
      <h2>Meet Our Team</h2>
      <p>The thought pioneers that inspire & shape us</p>
      <br />
      <div className="team-members">
        <div className="team-member">
          <img src={shalini} alt="Team Member" />
          <h3>Shalini Mishra</h3>
          <p>CEO & Founder</p>
        </div>
        <div className="team-member">
          <img src={Anshika} alt="Team Member" />
          <h3>Anshika Tripathi</h3>
          <p>Chief Operations Officer</p>
        </div>
         <div className="team-member">
          <img src={Aishvi} alt="Team Member" />
          <h3>Aishvi Asthana</h3>
          <p>Chief Marketing Officer</p>
        </div>
      </div>
      <div className='team-content'>
          <p>Established in <strong>2024</strong> as a <i>start-up</i> by <u><em>Shalini Mishra</em>, <em>Anshika Tripathi</em> and <em>Aishvi Asthana</em> </u>.
           <br />
          The experience of booking your flight tickets, hotel stay, and holiday package through our desktop site or mobile app 
            can be done with complete ease and no hassles at all. We also deliver amazing offers, such as Instant Discounts,
             Fare Calendar, MyRewardsProgram, MyWallet,
             and many more while updating them from time to time to better suit our customers’ evolving needs and demands.</p>
        </div>
    </section>
  );
};

export default Team;
