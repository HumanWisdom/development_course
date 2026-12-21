<!DOCTYPE html>
<html lang="en">

  <head>
    <title>Student Wellbeing and Life Skills | HappierMe</title>
    <meta name="title" id="tag1" content="Student Wellbeing and Life Skills | HappierMe">
    <meta name="description" content="Improve student wellbeing and build life skills with HappierMe. Develop emotional intelligence, confidence and stronger relationships.">
    <meta name="keywords" content="student wellbeing, student mental health, social emotional learning, emotional intelligence for students, life skills for students, resilience for students, self-awareness for students, school wellbeing, emotional wellbeing in schools, student resilience">
    
    
    <meta property="og:title" id="tag1" content="Student Wellbeing and Life Skills | HappierMe">
    <meta property="og:description" content="Improve student wellbeing and build life skills with HappierMe. Develop emotional intelligence, confidence and stronger relationships.">
   
    <meta property="og:image" content="https://d1tenzemoxuh75.cloudfront.net/website/imgs/website_share.jpg" />
    <meta property="og:image:alt" content="https://d1tenzemoxuh75.cloudfront.net/website/imgs/website_share.jpg" />
    <meta property="og:image:width" content="414" />   
    <meta property="og:image:height" content="232" />
  
    <meta property="og:site_name" content=HappierMe>
    <meta property="og:url" content=https://happierme.app/>
    <meta property="og:type" content="Website">
    <!-- <meta property="og:image" content=https://d1tenzemoxuh75.cloudfront.net/website/webp/education_app.webp> -->
    <!--Schema tag for Organization :-->
    <script type="application/ld+json">
  [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "name": "HappierMe",
      "description": "Improve student wellbeing and build life skills with HappierMe. Develop emotional intelligence, confidence and stronger relationships.",
      "url": "https://happierme.app/"
    },
    {
      "@context": "https://schema.org",
      "@type": "MentalHealthService",
      "name": "HappierMe",
      "description": "Improve student wellbeing and build life skills with HappierMe. Develop emotional intelligence, confidence and stronger relationships.",
      "url": "https://happierme.app/"
    }
  ]
</script>


    <!-- vendor_header -->
    <?php include('../includes/vendor-header.php'); ?>
    <!-- /vendor_header -->

    <style>
      @media (max-width: 767px) {

        /* Force White Plus/Minus Icons on Mobile Accordion - Override SVG from main.css */
        #accordion_footer .panel-title > a::after,
        #accordion_footer .panel-title > a.accordion-toggle::after,
        .dfooter #accordion_footer .panel-title > a::after,
        .panel-group#accordion_footer .panel-title > a::after {
          content: "+" !important;
          color: #ffffff !important;
          font-family: inherit !important;
          font-size: 24px !important;
          line-height: 24px !important;
          background: none !important;
          background-image: none !important;
          width: 24px !important;
          height: 24px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          float: right !important;
          opacity: 1 !important;
          filter: none !important;
          -webkit-filter: none !important;
          transform: none !important;
        }
        
        #accordion_footer .panel-title > a[aria-expanded="true"]::after,
        #accordion_footer .panel-title > a.accordion-toggle[aria-expanded="true"]::after,
        .dfooter #accordion_footer .panel-title > a[aria-expanded="true"]::after,
        .panel-group#accordion_footer .panel-title > a[aria-expanded="true"]::after {
          content: "-" !important;
          color: #ffffff !important;
          background: none !important;
          background-image: none !important;
        }
        
        /* New override for Bootstrap 5 .accordion-button if present - Exact match from about-us.php */
        .accordion-button::after {
          background-image: none !important;
          content: "+" !important;
          color: #ffffff !important;
          font-size: 16px !important;
          font-weight: 300 !important;
          width: auto !important;
          height: auto !important;
          transform: none !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }
        
        .accordion-button:not(.collapsed)::after {
          background-image: none !important;
          content: "-" !important;
          transform: none !important;
        }
        
        .accordion {
          padding: 10px;
        }

        .owl-carousel .owl-stage {
          width: auto !important;
        }
      }
    </style>
  </head>

  <body class="page-education">
  <?php
      // Simulate fetching country data from a database or external API
      $countries = 
     ["United States", "Canada", "Afghanistan", "Albania", "Algeria", "American Samoa", "Andorra", "Angola", "Anguilla", "Antarctica", "Antigua and/or Barbuda", "Argentina", "Armenia", "Aruba", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bermuda", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Bouvet Island", "Brazil", "British Indian Ocean Territory", "Brunei Darussalam", "Bulgaria", "Burkina Faso", "Burundi", "Cambodia", "Cameroon", "Cape Verde", "Cayman Islands", "Central African Republic", "Chad", "Chile", "China", "Christmas Island", "Cocos (Keeling) Islands", "Colombia", "Comoros", "Congo", "Cook Islands", "Costa Rica", "Croatia (Hrvatska)", "Cuba", "Cyprus", "Czech Republic", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "East Timor", "Ecudaor", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Ethiopia", "Falkland Islands (Malvinas)", "Faroe Islands", "Fiji", "Finland", "France", "France, Metropolitan", "French Guiana", "French Polynesia", "French Southern Territories", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Gibraltar", "Greece", "Greenland", "Grenada", "Guadeloupe", "Guam", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Heard and Mc Donald Islands", "Honduras", "Hong Kong", "Hungary", "Iceland", "India", "Indonesia", "Iran (Islamic Republic of)", "Iraq", "Ireland", "Israel", "Italy", "Ivory Coast", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Korea, Democratic People's Republic of", "Korea, Republic of", "Kosovo", "Kuwait", "Kyrgyzstan", "Lao People's Democratic Republic", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libyan Arab Jamahiriya", "Liechtenstein", "Lithuania", "Luxembourg", "Macau", "Macedonia", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Martinique", "Mauritania", "Mauritius", "Mayotte", "Mexico", "Micronesia, Federated States of", "Moldova, Republic of", "Monaco", "Mongolia", "Montserrat", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "Netherlands Antilles", "New Caledonia", "New Zealand", "Nicaragua", "Niger", "Nigeria", "Niue", "Norfork Island", "Northern Mariana Islands", "Norway", "Oman", "Pakistan", "Palau", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Pitcairn", "Poland", "Portugal", "Puerto Rico", "Qatar", "Reunion", "Romania", "Russian Federation", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Georgia South Sandwich Islands", "South Sudan", "Spain", "Sri Lanka", "St. Helena", "St. Pierre and Miquelon", "Sudan", "Suriname", "Svalbarn and Jan Mayen Islands", "Swaziland", "Sweden", "Switzerland", "Syrian Arab Republic", "Taiwan", "Tajikistan", "Tanzania, United Republic of", "Thailand", "Togo", "Tokelau", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Turks and Caicos Islands", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States minor outlying islands", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City State", "Venezuela", "Vietnam", "Virigan Islands (British)", "Virgin Islands (U.S.)", "Wallis and Futuna Islands", "Western Sahara", "Yemen", "Yugoslavia", "Zaire", "Zambia", "Zimbabwe"]
    ?>
    <!-- header -->
    <?php include('../includes/header.php'); ?>
    <!-- /header -->

    <section class="hpt120px">
      <div class="row" data-aos="fade-up" data-aos-delay="100">
        <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 p0 healthcare-hero-shell">

          <div class="row prelative" data-aos="fade-up" data-aos-delay="100">
            <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 p0 mt3rem">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/webp/education_landing.webp" class="img-responsive w100p display_m_none h-800" alt="Build life skills for wellbeing, relationships and work">

              <img src="https://d1tenzemoxuh75.cloudfront.net/website/webp/education_mobile.webp" class="img-responsive w100p display_d_none" alt="Build life skills for wellbeing, relationships and work">

              <img src="https://d1tenzemoxuh75.cloudfront.net/website/webp/education_widescreen.webp" class="img-responsive w100p display_m_none wide-screen-only" loading="lazy" alt="Build life skills for wellbeing, relationships and work">
            </div>
          </div>

          <div class="row center_flex absolute_desc absolute_desc_m" data-aos="fade-up" data-aos-delay="500">
            <div class="col-lg-4 col-md-4 col-sm-10 col-xs-10 col-10 p0 edu-hero-stack">
              <h1>
                Build life skills for wellbeing, relationships and work.
              </h1>

              <h5>
                Help students develop self-awareness and emotional skills to manage life’s challenges, make better decisions and thrive in education and beyond.
              </h5>

              <div class="edu-hero-ctas">
                <div class="edu-hero-try">
                  <a href="/organisation-choose.php/happierme" class="fs_18px fw_600 lh_140p fc_ffffff btn_tff edu-hero-btn" aria-label="Try free for 10 days">
                    Try free for 10 days
                  </a>
                  <p class="edu-hero-note">No credit card required</p>
                </div>
                <a href="/education/demo" class="fs_18px fw_600 lh_140p btn_tff req_button edu-hero-btn edu-hero-btn--outline" id="requestDemoForEducation" aria-label="Request a demo">
                  <span class="edu-hero-link-label">Request a demo</span>
                  <svg class="edu-hero-link-chevron" viewBox="0 0 9 14.73" width="8" height="13" aria-hidden="true" focusable="false">
                    <path d="M1.15 1.2L7.6 7.365L1.15 13.53" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <section class="edu-trust" aria-label="Trust badges">
      <div class="edu-trust-inner">
        <div class="edu-trust-item">
          <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/orcha_certifie.svg" width="60" height="45" alt="ORCHA Certified">
          <span>ORCHA approved for use in healthcare</span>
        </div>
        <div class="edu-trust-item">
          <img src="https://d1tenzemoxuh75.cloudfront.net/website/working_with_mind.svg" width="104" height="45" alt="Working with Mind">
          <span>Featured in Mind’s app library</span>
        </div>
      </div>
    </section>

    <main id="main">

      <!-- Student challenges -->
      <section class="edu-section edu-challenge-section">
        <div class="edu-section-inner">
          <div class="edu-section-head" data-aos="fade-up" data-aos-delay="100">
            <h2 class="edu-section-title">
              <span class="edu-copy-desktop display_m_none">Multiple student challenges.<br>One proactive solution.</span>
              <span class="edu-copy-mobile display_d_none">Multiple student challenges. One proactive solution.</span>
            </h2>
            <p class="edu-section-sub">HappierMe helps address these challenges by building self-awareness and emotional skills that support wellbeing, relationships, academic success and employability.</p>
          </div>
          <div class="edu-challenge-cards" data-aos="fade-up" data-aos-delay="200">
            <article class="edu-challenge-card edu-challenge-card--1">
              <div class="edu-challenge-stat-group">
                <p class="edu-challenge-stat">40%</p>
                <p class="edu-challenge-text">of students report anxiety and depression. Only 1 in 3 access student support services.</p>
              </div>
              <p class="edu-challenge-cite">(Nurture-U)</p>
            </article>
            <article class="edu-challenge-card edu-challenge-card--2">
              <div class="edu-challenge-stat-group">
                <p class="edu-challenge-stat">50%</p>
                <p class="edu-challenge-text">of students report high levels of loneliness</p>
              </div>
              <p class="edu-challenge-cite">(Nurture-U)</p>
            </article>
            <article class="edu-challenge-card edu-challenge-card--3">
              <div class="edu-challenge-stat-group">
                <p class="edu-challenge-stat">33%</p>
                <p class="edu-challenge-text">of US students considered withdrawing from their programme</p>
              </div>
              <p class="edu-challenge-cite">(Gallup-Lumina)</p>
            </article>
            <article class="edu-challenge-card edu-challenge-card--4">
              <div class="edu-challenge-stat-group">
                <p class="edu-challenge-stat">80%</p>
                <p class="edu-challenge-text">of employers say graduates aren’t fully work ready</p>
              </div>
              <p class="edu-challenge-cite">(Chartered Management Institute)</p>
            </article>
          </div>
        </div>
      </section>
      <!-- /student challenges -->

      <!-- video -->
      <section class="edu-section edu-video-section">
        <div class="section-header-teen">
          <div class="row center_flex" data-aos="fade-up" data-aos-delay="100">
            <div class="edu-section-head">
              <h2 class="edu-section-title">Supporting students to thrive</h2>
            </div>
          </div>
        </div>

        <div class="row center_flex" data-aos="fade-up" data-aos-delay="200">
          <div class="col-lg-12 col-md-12 col-sm-10 col-xs-10 col-10 p0 edu-video-wrap">
            <div class="youtube-player edu-youtube-player">
              <button
                id="eduYoutubeCover"
                type="button"
                aria-label="Play HappierMe for Education video">
                <img
                  src="https://d1tenzemoxuh75.cloudfront.net/website/webp/youtube_edu.webp"
                  alt="Supporting students to thrive with HappierMe" />
                <span
                  aria-hidden="true"
                  style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;justify-content:center;width:68px;height:48px;border-radius:12px;background:rgba(0,0,0,0.25);">
                  <svg width="18.37" height="19.18" viewBox="0 0 18.37 19.18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18.37 9.59L0 0V19.18L18.37 9.59Z" fill="rgba(234,234,234,1)"/>
                  </svg>
                </span>
              </button>
              <iframe
                id="eduYoutube"
                class="yt-embed"
                src="about:blank"
                data-src="https://www.youtube-nocookie.com/embed/wrLXICd6Zuw?autoplay=1&rel=0&modestbranding=1&playsinline=1"
                title="Supporting students to thrive with HappierMe"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                allowfullscreen></iframe>
            </div>
          </div>
        </div>
      </section>
      <!-- /video -->

      <!-- HappierMe helps students thrive -->
      <section class="edu-section edu-perf-section">
        <div class="edu-section-inner">
          <div class="edu-section-head" data-aos="fade-up" data-aos-delay="100">
            <h2 class="edu-section-title">HappierMe helps students thrive</h2>
          </div>
          <div class="edu-pillars" data-aos="fade-up" data-aos-delay="200">
            <article class="edu-pillar">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/mentall.svg" class="edu-pillar-icon" width="79" height="60" alt="">
              <div class="edu-pillar-copy">
                <h3 class="edu-pillar-title">Proactive mental wellbeing</h3>
                <p class="edu-pillar-text">Build self-awareness and emotional skills to help prevent mental health problems and feel happier in themselves.</p>
              </div>
            </article>
            <article class="edu-pillar">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/relationnn.svg" class="edu-pillar-icon" width="75" height="60" alt="">
              <div class="edu-pillar-copy">
                <h3 class="edu-pillar-title">Stronger relationships</h3>
                <p class="edu-pillar-text">Develop empathy and communication skills to build healthy relationships and resolve conflict.</p>
              </div>
            </article>
            <article class="edu-pillar">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/makk.svg" class="edu-pillar-icon" width="66" height="60" alt="">
              <div class="edu-pillar-copy">
                <h3 class="edu-pillar-title">Better decision making</h3>
                <p class="edu-pillar-text">Understand how emotions, values and past experiences and beliefs influence thinking and behaviour to make wiser choices in life.</p>
              </div>
            </article>
            <article class="edu-pillar">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/prodddd.svg" class="edu-pillar-icon" width="75" height="60" alt="">
              <div class="edu-pillar-copy">
                <h3 class="edu-pillar-title">Improved employability</h3>
                <p class="edu-pillar-text">Build the human skills employers value, including emotional intelligence, resilience, team work and critical thinking.</p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <!-- /HappierMe helps students thrive -->

      <!-- How HappierMe is different -->
      <section class="edu-section edu-diff-section">
        <div class="edu-section-inner">
          <div class="edu-section-head" data-aos="fade-up" data-aos-delay="100">
            <h2 class="edu-section-title">How HappierMe is different</h2>
            <p class="edu-section-sub">Most apps help you cope. HappierMe helps you understand yourself and change.</p>
          </div>
          <div class="edu-diff-cards" data-aos="fade-up" data-aos-delay="200">
            <article class="edu-diff-card">
              <div class="edu-diff-card-top edu-diff-card-top--prevention">
                <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/Prevention.svg" alt="" width="66" height="66" class="edu-diff-icon display_m_none">
                <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/preventation_mob.svg" alt="" width="66" height="66" class="edu-diff-icon display_d_none">
              </div>
              <div class="edu-diff-card-body">
                <h3 class="edu-diff-card-title">Prevention-first approach</h3>
                <p class="edu-diff-card-text">Build skills to manage challenges early, before stress and mental health problems escalate.</p>
              </div>
            </article>
            <article class="edu-diff-card">
              <div class="edu-diff-card-top edu-diff-card-top--root">
                <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/root.svg" alt="" width="66" height="66" class="edu-diff-icon display_m_none">
                <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/route_mob.svg" alt="" width="66" height="66" class="edu-diff-icon display_d_none">
              </div>
              <div class="edu-diff-card-body">
                <h3 class="edu-diff-card-title">Address the root causes</h3>
                <p class="edu-diff-card-text">Understand hidden patterns of thinking and behaviour that contribute to stress, conflict and poor decisions, creating the foundation for lasting change.</p>
              </div>
            </article>
            <article class="edu-diff-card">
              <div class="edu-diff-card-top edu-diff-card-top--skills">
                <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/build.svg" alt="" width="66" height="66" class="edu-diff-icon display_m_none">
                <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/skills_mob.svg" alt="" width="66" height="66" class="edu-diff-icon display_d_none">
              </div>
              <div class="edu-diff-card-body">
                <h3 class="edu-diff-card-title">Build skills for life</h3>
                <p class="edu-diff-card-text">Develop self-awareness, emotional intelligence and interpersonal skills to thrive in education and beyond.</p>
              </div>
            </article>
            <article class="edu-diff-card">
              <div class="edu-diff-card-top edu-diff-card-top--challenges">
                <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/life.svg" alt="" width="66" height="66" class="edu-diff-icon display_m_none">
                <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/life_mob.svg" alt="" width="66" height="66" class="edu-diff-icon display_d_none">
              </div>
              <div class="edu-diff-card-body">
                <h3 class="edu-diff-card-title">Navigate life’s challenges</h3>
                <p class="edu-diff-card-text">Help students develop the confidence and emotional skills to deal with setbacks, manage uncertainty and keep growing.</p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <!-- /How HappierMe is different -->

      <!-- testimonials -->
      <section class="edu-testimonials-section">
        <div class="section-header edu-testimonials-header">
          <div class="row center_flex tcenter" data-aos="fade-up" data-aos-delay="100">
            <div class="col-lg-10 col-md-10 col-sm-10 col-xs-10 col-10 p0">
              <h2 class="mtb0px fw_600 fc_000000 edu-testimonials-title">
                The HappierMe impact
              </h2>
            </div>
          </div>
        </div>

        <div class="row center_flex">
          <div class="edu-testimonials-wrap">
            <div class="owl_container owl_testimonials">
              <div class="owl-carousel owl-theme">

                <div class="item">
                  <div class="div_testimonials edu-testimonial-card">
                    <div class="edu-testimonial-header">
                      <img src="https://d1tenzemoxuh75.cloudfront.net/assets/webp/testimonial_adam_beagley.webp" class="edu-testimonial-avatar" alt="Adam Beagley" loading="lazy">
                      <div class="edu-testimonial-meta">
                        <p class="edu-testimonial-name">Adam Beagley</p>
                        <p class="edu-testimonial-role">Student, UK</p>
                      </div>
                    </div>
                    <p class="edu-testimonial-quote">“HappierMe has helped me become emotionally intelligent. I used to be shy, passive and fearful. The app has transformed my way of thinking and relieved me of my anxiety. Whatever you struggle with, there are modules to help.”</p>
                  </div>
                </div>

                <div class="item">
                  <div class="div_testimonials edu-testimonial-card">
                    <div class="edu-testimonial-header">
                      <img src="https://d1tenzemoxuh75.cloudfront.net/assets/webp/testimonial_samaira_giri.webp" class="edu-testimonial-avatar" alt="Samaira" loading="lazy">
                      <div class="edu-testimonial-meta">
                        <p class="edu-testimonial-name">Samaira</p>
                        <p class="edu-testimonial-role">Student, India</p>
                      </div>
                    </div>
                    <p class="edu-testimonial-quote">“HappierMe is more than an app to me. Whenever I need an answer to a question and I'm too shy or impatient to talk to somebody about it, HappierMe is my go to app. It has helped me be emotionally intelligent and given me an understanding of my emotions.”</p>
                  </div>
                </div>

                <div class="item">
                  <div class="div_testimonials edu-testimonial-card">
                    <div class="edu-testimonial-header">
                      <img src="https://d1tenzemoxuh75.cloudfront.net/assets/webp/testimonial_rahul_bagale.webp" class="edu-testimonial-avatar" alt="Dr Rahul Bagale" loading="lazy">
                      <div class="edu-testimonial-meta">
                        <p class="edu-testimonial-name">Dr Rahul Bagale</p>
                        <p class="edu-testimonial-role">Psychiatrist, Symbiosis University, India</p>
                      </div>
                    </div>
                    <p class="edu-testimonial-quote">“The HappierMe app has been introduced to Symbiosis University students. I think it is an absolute necessity to provide this amazing platform to students in universities worldwide, to help them take charge of their own wellbeing and succeed in life.”</p>
                  </div>
                </div>

                <div class="item">
                  <div class="div_testimonials edu-testimonial-card">
                    <div class="edu-testimonial-header">
                      <img src="https://d1tenzemoxuh75.cloudfront.net/assets/webp/testimonial_anthony_seldon.webp" class="edu-testimonial-avatar" alt="Sir Anthony Seldon" loading="lazy">
                      <div class="edu-testimonial-meta">
                        <p class="edu-testimonial-name">Sir Anthony Seldon</p>
                        <p class="edu-testimonial-role">Vice Chancellor, UK</p>
                      </div>
                    </div>
                    <p class="edu-testimonial-quote">“After a lifetime in education, I think there is an urgent need for solutions to help students deal with problems like stress, anxiety, addiction and conflict in their relationships. I believe the HappierMe project is one of those solutions.”</p>
                  </div>
                </div>

                <div class="item">
                  <div class="div_testimonials edu-testimonial-card">
                    <div class="edu-testimonial-header">
                      <img src="https://d1tenzemoxuh75.cloudfront.net/assets/webp/testimonial_roshal_sebastian.webp" class="edu-testimonial-avatar" alt="Roshal Sebastian" loading="lazy">
                      <div class="edu-testimonial-meta">
                        <p class="edu-testimonial-name">Roshal Sebastian</p>
                        <p class="edu-testimonial-role">Texas, USA</p>
                      </div>
                    </div>
                    <p class="edu-testimonial-quote">“HappierMe has helped me build a better relationship with myself and others. This app provided a safe space for me to explore my thoughts and feelings, guided by insightful exercises and resources tailored to my needs.”</p>
                  </div>
                </div>

                <div class="item">
                  <div class="div_testimonials edu-testimonial-card">
                    <div class="edu-testimonial-header">
                      <img src="https://d1tenzemoxuh75.cloudfront.net/assets/webp/testimonial_dominic_curran.webp" class="edu-testimonial-avatar" alt="Dominic Curran" loading="lazy">
                      <div class="edu-testimonial-meta">
                        <p class="edu-testimonial-name">Dominic Curran</p>
                        <p class="edu-testimonial-role">England</p>
                      </div>
                    </div>
                    <p class="edu-testimonial-quote">“The HappierMe App has helped me to look at what I think, how I think, and helped me to question why I think in certain ways. This understanding has transformed my life.”</p>
                  </div>
                </div>

                <div class="item">
                  <div class="div_testimonials edu-testimonial-card">
                    <div class="edu-testimonial-header">
                      <img src="https://d1tenzemoxuh75.cloudfront.net/assets/webp/testimonial_swati_nair.webp" class="edu-testimonial-avatar" alt="Swati" loading="lazy">
                      <div class="edu-testimonial-meta">
                        <p class="edu-testimonial-name">Swati</p>
                        <p class="edu-testimonial-role">Student, UAE</p>
                      </div>
                    </div>
                    <p class="edu-testimonial-quote">“Through its modules, awareness exercises and life stories the HappierMe app has helped me better understand why I think and act the way I do. This gave me a new perspective on how to handle various situations, including stress, peer pressure, and social media.”</p>
                  </div>
                </div>

                <div class="item">
                  <div class="div_testimonials edu-testimonial-card">
                    <div class="edu-testimonial-header">
                      <img src="https://d1tenzemoxuh75.cloudfront.net/assets/webp/testimonial_camille_hoffheinz.webp" class="edu-testimonial-avatar" alt="Camille" loading="lazy">
                      <div class="edu-testimonial-meta">
                        <p class="edu-testimonial-name">Camille</p>
                        <p class="edu-testimonial-role">USA</p>
                      </div>
                    </div>
                    <p class="edu-testimonial-quote">“HappierMe is a unique and inspiring app that has encouraged me to dig deeper within myself. Its various modules and journaling activities have helped me learn more about myself and how to cope with life's challenges.”</p>
                  </div>
                </div>

                <div class="item">
                  <div class="div_testimonials edu-testimonial-card">
                    <div class="edu-testimonial-header">
                      <img src="https://d1tenzemoxuh75.cloudfront.net/assets/webp/testimonial_leah_christensen.webp" class="edu-testimonial-avatar" alt="Leah Christensen" loading="lazy">
                      <div class="edu-testimonial-meta">
                        <p class="edu-testimonial-name">Leah Christensen</p>
                        <p class="edu-testimonial-role">Student, USA</p>
                      </div>
                    </div>
                    <p class="edu-testimonial-quote">“HappierMe is the best app I've found that fosters self connection, awareness, and an overall happier life. As a Psychology graduate I can say the lessons taught on this app are ones that will stick with you for a lifetime.”</p>
                  </div>
                </div>

              </div>

              <div class="edu-testimonials-footer">
                <a class="sap edu-testimonials-more" href="https://happierme.app/adults/testimonials" aria-label="View all success stories">
                  <h4 class="mtb0px fs_18px fw_500 lh_150p fc_cb6171 td_underline">
                    View all success stories
                  </h4>
                  <span class="chevron-pink"><span style="-webkit-text-stroke: 1px;" class="bi bi-chevron-right"></span></span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <!-- /testimonials -->

      <!-- Human skills -->
      <section class="edu-section edu-skills-section">
        <div class="edu-section-inner">
          <div class="edu-section-head" data-aos="fade-up" data-aos-delay="100">
            <h2 class="edu-section-title">
              <span class="edu-copy-desktop display_m_none">Building human skills to thrive<br>in the age of AI</span>
              <span class="edu-copy-mobile display_d_none">Building human skills to thrive in the age of AI</span>
            </h2>
            <p class="edu-section-sub">As AI transforms the workplace, human skills matter more than ever. HappierMe helps students build these skills to thrive in education, work and life.</p>
          </div>
          <div class="edu-skills-grid" data-aos="fade-up" data-aos-delay="200">
            <article class="edu-skill-card">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/inspire_well_being.svg" class="edu-skill-icon" width="46" height="46" alt="">
              <div>
                <h3 class="edu-skill-title">Self-awareness</h3>
                <p class="edu-skill-text">Understand the thoughts, emotions and patterns behind your behaviour to develop greater self-understanding, confidence and clarity.</p>
              </div>
            </article>
            <article class="edu-skill-card">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/inspire_intelligence.svg" class="edu-skill-icon" width="46" height="46" alt="">
              <div>
                <h3 class="edu-skill-title">Emotional intelligence and resilience</h3>
                <p class="edu-skill-text">Understand and manage your emotions, navigate stress and uncertainty, and respond constructively to life's challenges.</p>
              </div>
            </article>
            <article class="edu-skill-card">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/inspire_dealing_criticism.svg" class="edu-skill-icon" width="46" height="46" alt="">
              <div>
                <h3 class="edu-skill-title">Communication &amp; relationships</h3>
                <p class="edu-skill-text">Communicate with clarity and empathy, handle criticism, resolve conflict and build stronger relationships.</p>
              </div>
            </article>
            <article class="edu-skill-card">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/inspire_critical_thinking.svg" class="edu-skill-icon" width="46" height="46" alt="">
              <div>
                <h3 class="edu-skill-title">Critical thinking &amp; decision-making</h3>
                <p class="edu-skill-text">Recognise biases, question assumptions and develop sound judgement to make better decisions.</p>
              </div>
            </article>
            <article class="edu-skill-card">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/inspire_productivity.svg" class="edu-skill-icon" width="46" height="46" alt="">
              <div>
                <h3 class="edu-skill-title">Adaptability &amp; growth</h3>
                <p class="edu-skill-text">Embrace change, overcome the fear of failure and develop the confidence to learn, adapt and grow.</p>
              </div>
            </article>
            <article class="edu-skill-card">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/inspire_leadership.svg" class="edu-skill-icon" width="46" height="46" alt="">
              <div>
                <h3 class="edu-skill-title">Self-compassion and acceptance</h3>
                <p class="edu-skill-text">Develop a kinder relationship with yourself, reduce self-criticism and learn to accept what you cannot change while taking positive steps forward.</p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <!-- /Human skills -->

      <!-- Measure wellbeing: cream banner 400px; image from work page overflows -->
      <section class="edu-measure">
        <div class="edu-measure-band" aria-hidden="true"></div>
        <div class="edu-measure-inner" data-aos="fade-up" data-aos-delay="100">
          <div class="edu-measure-media">
            <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/meawell.svg" class="img-responsive" alt="Organization Dashboard">
          </div>
          <div class="edu-measure-copy">
            <h2 class="edu-section-title">Measure wellbeing.<br class="display_m_none"> Support students to thrive.</h2>
            <p>Give student support teams valuable insights into wellbeing, engagement and progress, helping them identify trends and provide more effective support.<br>All data is anonymised to protect individual privacy.</p>
          </div>
        </div>
      </section>
      <!-- /Measure wellbeing -->

      <!-- bring happierme -->
      <?php
        $hm_demo_title = 'Help students thrive in education and beyond';
        $hm_demo_subtitle = 'Discover how HappierMe can support student wellbeing, relationships and lifelong skills development at your institution.';
        $hm_demo_email_placeholder = 'Email';
        $hm_demo_org_placeholder = 'Institution name';
        $hm_demo_secondary_label = 'Try HappierMe free for 10 days';
        $hm_demo_secondary_href = '../organisation-choose.php/happierme';
      ?>
      <?php include('../includes/happierme-email.php'); ?>
      <!-- /bring happierme -->

      <!-- blog -->
      <section class="edu-blog-section">
        <div class="section-header edu-blog-header">
          <div class="row center_flex" data-aos="fade-up" data-aos-delay="100">
            <div class="col-lg-10 col-md-10 col-sm-10 col-xs-10 col-10 p0">
              <h2 class="mtb0px fw_600 fc_000000 edu-blog-title">
                Explore our blog
              </h2>
            </div>
          </div>
        </div>

        <div class="row center_flex">
          <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 p0 edu-blog-wrap">

            <div class="owl_blog">
              <div class="owl-carousel owl-theme">
                <a class="item" data-aos="fade-up" data-aos-delay="200" href="../blogs/15-ways-self-awareness-can-help-students.php" aria-label="15 ways self-awareness can help students">
                  <div class="div_blog">
                    <div class="row">
                      <div class="col-xs-12 col-12 col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 p0">
                        <img src="https://d1tenzemoxuh75.cloudfront.net/blogs/19.webp" class="img-responsive" alt="15 ways self-awareness can help students">
                      </div>
                    </div>

                    <div class="row">
                      <div class="col-xs-12 col-12 col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12">
                        <h4 class="mtb0px fs_18px fw_500 lh_150p fc_000000">
                          15 ways self-awareness can help students
                        </h4>
                      </div>
                    </div>
                  </div>
                </a>

                <a class="item" data-aos="fade-up" data-aos-delay="300" href="../blogs/the-purpose-of-education.php" aria-lael=" The purpose of education">
                  <div class="div_blog">
                    <div class="row">
                      <div class="col-xs-12 col-12 col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 p0">
                        <img src="https://d1tenzemoxuh75.cloudfront.net/blogs/10.webp" class="img-responsive" alt="The purpose of education">
                      </div>
                    </div>

                    <div class="row">
                      <div class="col-xs-12 col-12 col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12">
                        <h4 class="mtb0px fs_18px fw_500 lh_150p fc_000000">
                          The purpose of education
                        </h4>
                      </div>
                    </div>
                  </div>
                </a>

                <a class="item" data-aos="fade-up" data-aos-delay="400" href="../blogs/responding-to-criticism.php" aria-label="Responding to criticism">
                  <div class="div_blog">
                    <div class="row">
                      <div class="col-xs-12 col-12 col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 p0">
                        <img src="https://d1tenzemoxuh75.cloudfront.net/blogs/3.webp" class="img-responsive" alt="Responding to criticism">
                      </div>
                    </div>

                    <div class="row">
                      <div class="col-xs-12 col-12 col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12">
                        <h4 class="mtb0px fs_18px fw_500 lh_150p fc_000000">
                          Responding to criticism
                        </h4>
                      </div>
                    </div>
                  </div>
                </a>
              </div>

              <div class="edu-blog-footer">
                <a class="sap edu-blog-more" href="https://happierme.app/adults/blogs" aria-label="View all blogs">
                  <h4 class="mtb0px fs_18px fw_500 lh_150p td_underline">
                    <span class="edu-copy-desktop display_m_none">View all blogs</span>
                    <span class="edu-copy-mobile display_d_none">View all blogs</span>
                  </h4>
                  <span class="chevron-pink edu-copy-desktop display_m_none"><span style="margin-left:6px;-webkit-text-stroke: 1px;" class="bi bi-chevron-right"></span></span>
                </a>
                <div class="edu-blog-nav coaches-nav-btns" aria-label="Blog carousel controls">
                  <button type="button" class="coach-arrow coach-arrow-left" id="edu-blog-prev" aria-label="Previous">
                    <i class="bi bi-chevron-left"></i>
                  </button>
                  <button type="button" class="coach-arrow coach-arrow-right" id="edu-blog-next" aria-label="Next">
                    <i class="bi bi-chevron-right"></i>
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      <!-- /blog -->

      <!-- footer -->
      <?php include('../includes/footer.php'); ?>
      <!-- /footer -->

    </main>

    <!-- vendor_footer -->
    <?php include('../includes/vendor-footer.php'); ?>
    <!-- /vendor_footer -->
    <link rel="stylesheet" href="<?= hw_asset_url('../assets/css/education.css'); ?>">
    <!-- Force Figma mobile title sizes (beats deferred index.css overrides) -->
    <style id="edu-mobile-title-figma">
      @media (max-width: 1200px) {
        body.page-education .edu-measure-copy {
          flex: 0 0 auto !important;
          flex-basis: auto !important;
          min-width: 0 !important;
          height: auto !important;
        }
      }
      @media (max-width: 767px) {
        body.page-education .edu-measure,
        body.page-education .edu-measure-inner {
          height: auto !important;
          min-height: 0 !important;
        }
        body.page-education .edu-measure-inner {
          flex-direction: column !important;
          gap: 18px !important;
          padding: 0 !important;
        }
        body.page-education .edu-measure-copy {
          order: -1 !important;
          flex: 0 0 auto !important;
          flex-basis: auto !important;
          min-width: 0 !important;
          width: 100% !important;
          max-width: 335px !important;
          height: auto !important;
          margin: 0 !important;
          padding: 0 !important;
        }
        body.page-education .edu-measure-media {
          flex: 0 0 auto !important;
          margin: 0 !important;
          padding: 0 !important;
        }
        body.page-education main#main h2.edu-testimonials-title,
        body.page-education main#main h2.edu-section-title,
        body.page-education main#main h2.edu-blog-title,
        body.page-education main#main .edu-measure-copy h2.edu-section-title,
        body.page-education #bring_happierme h2.work-demo-title,
        body.page-education section.hpt120px ~ main#main .edu-testimonials-header h2.edu-testimonials-title,
        body.page-education section.hpt120px ~ main#main .section-header h2.edu-testimonials-title,
        body.page-education section.hpt120px ~ main#main .section-header h2.edu-blog-title {
          font-family: Poppins, sans-serif !important;
          font-size: 24px !important;
          font-weight: 600 !important;
          letter-spacing: 0 !important;
          width: 335px !important;
          max-width: 335px !important;
          margin-left: auto !important;
          margin-right: auto !important;
          text-align: center !important;
          white-space: normal !important;
        }
        body.page-education main#main h2.edu-testimonials-title {
          line-height: 1.5 !important;
        }
        body.page-education main#main h2.edu-section-title,
        body.page-education main#main .edu-measure-copy h2 {
          line-height: 1.4 !important;
        }
        body.page-education main#main h2.edu-blog-title,
        body.page-education .edu-blog-header h2.edu-blog-title {
          line-height: 1.2 !important;
          display: block !important;
          width: 100% !important;
          max-width: 335px !important;
          margin-left: auto !important;
          margin-right: auto !important;
          text-align: center !important;
        }
        body.page-education #bring_happierme h2.work-demo-title {
          line-height: 1.5 !important;
          color: #fff !important;
        }
        body.page-education main#main .edu-diff-section h2.edu-section-title {
          line-height: 1.2 !important;
        }
        body.page-education main#main h2 .edu-copy-desktop,
        body.page-education main#main .edu-copy-desktop {
          display: none !important;
        }
        body.page-education main#main h2.edu-section-title .edu-copy-mobile,
        body.page-education main#main h2.edu-testimonials-title .edu-copy-mobile,
        body.page-education main#main h2.edu-blog-title .edu-copy-mobile,
        body.page-education section.hpt120px ~ main#main section h2 .edu-copy-mobile {
          display: inline !important;
          font-family: Poppins, sans-serif !important;
          font-size: 24px !important;
          font-weight: 600 !important;
          letter-spacing: 0 !important;
          color: inherit !important;
        }
      }
    </style>

    <script>
      (function () {
        var eduTestimonialsMode = null;
        var eduBlogMode = null;
        var owlWaitStarted = false;

        function $jq() {
          return window.jQuery || window.$;
        }

        function hasOwl() {
          var $ = $jq();
          return !!($ && $.fn && typeof $.fn.owlCarousel === 'function');
        }

        function flattenCarouselItems($carousel) {
          var $ = $jq();
          if (!$) return $carousel;
          var $items = $carousel.find('.item');
          if (!$items.length) return $();
          $items.detach();
          $carousel.children().remove();
          $carousel.append($items);
          return $items;
        }

        function initEducationTestimonialsCarousel() {
          var $ = $jq();
          if (!$) return false;
          var $tc = $('body.page-education .owl_testimonials .owl-carousel');
          if (!$tc.length) return true;

          var isMobile = window.matchMedia('(max-width: 767px)').matches;
          var nextMode = isMobile ? 'mobile' : 'desktop';

          if (eduTestimonialsMode === nextMode) {
            if (nextMode === 'desktop' && !$tc.hasClass('owl-loaded') && hasOwl()) {
              // Owl loaded after first attempt — continue
            } else if (nextMode === 'mobile' && !$tc.hasClass('edu-testimonials-native')) {
              // fall through
            } else {
              return true;
            }
          }

          if ($tc.hasClass('owl-loaded')) {
            try {
              $tc.trigger('destroy.owl.carousel');
            } catch (e) {}
          }

          flattenCarouselItems($tc);
          $tc.removeClass('edu-testimonials-native owl-loaded owl-drag owl-grab');
          $tc.css({ display: '', flexDirection: '', flexWrap: '', overflowX: '', overflowY: '' });

          if (isMobile) {
            $tc.addClass('edu-testimonials-native');
            eduTestimonialsMode = 'mobile';
            return true;
          }

          if (!hasOwl()) {
            eduTestimonialsMode = null;
            return false;
          }

          $tc.owlCarousel({
            stagePadding: 0,
            loop: false,
            margin: 20,
            nav: false,
            autoWidth: false,
            dots: false,
            startPosition: 0,
            touchDrag: true,
            mouseDrag: true,
            pullDrag: true,
            responsive: {
              0: { items: 1 },
              768: { items: 2 },
              1100: { items: 3 }
            }
          });
          $tc.trigger('to.owl.carousel', [0, 0]);
          eduTestimonialsMode = 'desktop';
          return true;
        }

        /* Native horizontal scroll — match index Explore our blog */
        function eduBlogStep(el) {
          var card = el.querySelector('a.item, .item');
          if (!card) return 510;
          var width = card.getBoundingClientRect().width;
          var styles = window.getComputedStyle(el);
          var gap = parseFloat(styles.columnGap || styles.gap) || 40;
          return Math.round((width || 470) + gap);
        }

        function syncEduBlogArrows(el) {
          var prev = document.getElementById('edu-blog-prev');
          var next = document.getElementById('edu-blog-next');
          if (!el || !prev || !next) return;
          var max = el.scrollWidth - el.clientWidth;
          prev.disabled = el.scrollLeft <= 1;
          next.disabled = max > 1 && el.scrollLeft >= max - 1;
        }

        function eduBlogWheelPassthrough(el) {
          if (!el || el.getAttribute('data-wheel-passthrough') === '1') return;
          el.setAttribute('data-wheel-passthrough', '1');
          el.addEventListener('wheel', function (e) {
            if (e.shiftKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
            if (!e.deltaY) return;
            e.preventDefault();
            var dy = e.deltaY;
            if (e.deltaMode === 1) dy *= 16;
            else if (e.deltaMode === 2) dy *= window.innerHeight || 800;
            var root = document.scrollingElement || document.documentElement;
            var html = document.documentElement;
            html.style.scrollBehavior = 'auto';
            root.scrollTop += dy;
            requestAnimationFrame(function () { html.style.scrollBehavior = ''; });
          }, { passive: false, capture: true });
        }

        function initEducationBlogCarousel() {
          var $ = $jq();
          if (!$) return false;
          var $blog = $('body.page-education .owl_blog .owl-carousel');
          if (!$blog.length) return true;
          var el = $blog[0];

          if ($blog.hasClass('owl-loaded')) {
            try { $blog.trigger('destroy.owl.carousel'); } catch (e) {}
          }

          flattenCarouselItems($blog);
          $blog.removeClass('owl-loaded owl-drag owl-grab');
          $blog.addClass('edu-blog-native');
          $blog.css({ display: '', flexDirection: '', flexWrap: '', overflowX: '', overflowY: '', padding: '', transform: '' });

          eduBlogWheelPassthrough(el);
          syncEduBlogArrows(el);
          if (!el.dataset.hwNavInit) {
            el.dataset.hwNavInit = '1';
            el.addEventListener('scroll', function () { syncEduBlogArrows(el); }, { passive: true });
            window.addEventListener('resize', function () { syncEduBlogArrows(el); });
          }

          $('#edu-blog-prev').off('click.eduBlog').on('click.eduBlog', function () {
            el.scrollBy({ left: -eduBlogStep(el), behavior: 'smooth' });
            setTimeout(function () { syncEduBlogArrows(el); }, 120);
          });
          $('#edu-blog-next').off('click.eduBlog').on('click.eduBlog', function () {
            el.scrollBy({ left: eduBlogStep(el), behavior: 'smooth' });
            setTimeout(function () { syncEduBlogArrows(el); }, 120);
          });
          eduBlogMode = 'native';
          return true;
        }

        function runInits() {
          var testimonialsOk = initEducationTestimonialsCarousel();
          var blogOk = initEducationBlogCarousel();
          return testimonialsOk && blogOk;
        }

        function waitForOwlAndInit() {
          if (runInits()) return;
          if (owlWaitStarted) return;
          owlWaitStarted = true;

          function tryAgain() {
            if (runInits()) {
              document.removeEventListener('hw:owl-ready', tryAgain);
              owlWaitStarted = false;
            }
          }

          document.addEventListener('hw:owl-ready', tryAgain);

          var tries = 0;
          var timer = setInterval(function () {
            tries += 1;
            if (runInits() || tries > 60) {
              clearInterval(timer);
              document.removeEventListener('hw:owl-ready', tryAgain);
              owlWaitStarted = false;
            }
          }, 250);
        }

        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', waitForOwlAndInit);
        } else {
          waitForOwlAndInit();
        }
        window.addEventListener('load', waitForOwlAndInit);
        window.addEventListener('resize', function () {
          eduTestimonialsMode = null;
          eduBlogMode = null;
          if (!runInits()) {
            owlWaitStarted = false;
            waitForOwlAndInit();
          }
        });
      })();
    </script>

    <script>
      document.addEventListener('DOMContentLoaded', function () {
        var eduFrame = document.getElementById('eduYoutube');
        var eduCover = document.getElementById('eduYoutubeCover');
        if (eduFrame && eduCover) {
          eduCover.addEventListener('click', function () {
            if (!eduFrame.src || eduFrame.src === 'about:blank' || eduFrame.src.indexOf('about:blank') !== -1) {
              eduFrame.src = eduFrame.getAttribute('data-src');
            }
            eduCover.style.display = 'none';
          });
        }

        /* Keep hero CTA destinations after render.js rewrites .btn_tff hrefs */
        var tryFreeBtn = document.querySelector('.edu-hero-try a.edu-hero-btn');
        if (tryFreeBtn) {
          tryFreeBtn.setAttribute('href', '/organisation-choose.php/happierme');
        }
        var demoBtnRestore = document.getElementById('requestDemoForEducation');
        if (demoBtnRestore) {
          demoBtnRestore.setAttribute('href', '/education/demo');
        }

        /* Hero “Request a demo” → smooth scroll to #bring_happierme */
        var demoBtn = document.getElementById('requestDemoForEducation');
        var demoSection = document.getElementById('bring_happierme');
        if (demoBtn && demoSection) {
          demoBtn.addEventListener('click', function (e) {
            e.preventDefault();
            var header = document.querySelector('.header_fixed');
            var offset = header ? header.offsetHeight + 16 : 180;
            var top = demoSection.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top: top, behavior: 'smooth' });
            if (history.replaceState) {
              history.replaceState(null, '', '/education/demo');
            } else {
              window.location.hash = 'bring_happierme';
            }
          });
        }
        if (demoSection && window.location.pathname === '/education/demo') {
          var header = document.querySelector('.header_fixed');
          var offset = header ? header.offsetHeight + 16 : 180;
          var top = demoSection.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      });
    </script>

  </body>

</html>
