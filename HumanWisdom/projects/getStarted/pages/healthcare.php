<!DOCTYPE html>
<html lang="en">

  <head>
    <title>Healthcare Staff and Patient Wellbeing | HappierMe</title>
    <meta name="title" content="Healthcare Staff and Patient Wellbeing | HappierMe">
    <meta name="description" content="Support healthier staff and patients with HappierMe. ORCHA approved, our prevention-first approach builds self-awareness, stronger relationships and resilience.">
    <meta name="keywords" content="Healthcare wellbeing, healthcare staff wellbeing, patient self-management, burnout prevention, population health, healthcare mental health, clinician wellbeing, emotional intelligence in healthcare, preventive healthcare, workforce wellbeing, digital mental health">

    <meta property="og:title" id="tag1" content="Healthcare Staff and Patient Wellbeing | HappierMe">
    <meta property="og:type" content="website" />
    <meta property="og:description" content="Support healthier staff and patients with HappierMe. ORCHA approved, our prevention-first approach builds self-awareness, stronger relationships and resilience.">

    <meta property="og:image" content="https://d1tenzemoxuh75.cloudfront.net/website/imgs/website_share.jpg" />
    <meta property="og:image:alt" content="https://d1tenzemoxuh75.cloudfront.net/website/imgs/website_share.jpg" />
    <meta property="og:image:width" content="414" />
    <meta property="og:image:height" content="232" />

    <meta property="og:site_name" content="HappierMe">
    <meta property="og:url" content="https://happierme.app/">

    <!--Schema tag for Organization :-->
    <script type="application/ld+json">
  [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "name": "HappierMe",
      "description": "Support healthier staff and patients with HappierMe. ORCHA approved, our prevention-first approach builds self-awareness, stronger relationships and resilience.",
      "url": "https://happierme.app/"
    },
    {
      "@context": "https://schema.org",
      "@type": "MentalHealthService",
      "name": "HappierMe",
      "description": "Support healthier staff and patients with HappierMe. ORCHA approved, our prevention-first approach builds self-awareness, stronger relationships and resilience.",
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
      }
    </style>
  </head>

  <body class="page-healthcare">
  <?php
      $countries = ["United States", "Canada", "Afghanistan", "Albania", "Algeria", "American Samoa", "Andorra", "Angola", "Anguilla", "Antarctica", "Antigua and/or Barbuda", "Argentina", "Armenia", "Aruba", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bermuda", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Bouvet Island", "Brazil", "British Indian Ocean Territory", "Brunei Darussalam", "Bulgaria", "Burkina Faso", "Burundi", "Cambodia", "Cameroon", "Cape Verde", "Cayman Islands", "Central African Republic", "Chad", "Chile", "China", "Christmas Island", "Cocos (Keeling) Islands", "Colombia", "Comoros", "Congo", "Cook Islands", "Costa Rica", "Croatia (Hrvatska)", "Cuba", "Cyprus", "Czech Republic", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "East Timor", "Ecudaor", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Ethiopia", "Falkland Islands (Malvinas)", "Faroe Islands", "Fiji", "Finland", "France", "France, Metropolitan", "French Guiana", "French Polynesia", "French Southern Territories", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Gibraltar", "Greece", "Greenland", "Grenada", "Guadeloupe", "Guam", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Heard and Mc Donald Islands", "Honduras", "Hong Kong", "Hungary", "Iceland", "India", "Indonesia", "Iran (Islamic Republic of)", "Iraq", "Ireland", "Israel", "Italy", "Ivory Coast", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Korea, Democratic People's Republic of", "Korea, Republic of", "Kosovo", "Kuwait", "Kyrgyzstan", "Lao People's Democratic Republic", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libyan Arab Jamahiriya", "Liechtenstein", "Lithuania", "Luxembourg", "Macau", "Macedonia", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Martinique", "Mauritania", "Mauritius", "Mayotte", "Mexico", "Micronesia, Federated States of", "Moldova, Republic of", "Monaco", "Mongolia", "Montserrat", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "Netherlands Antilles", "New Caledonia", "New Zealand", "Nicaragua", "Niger", "Nigeria", "Niue", "Norfork Island", "Northern Mariana Islands", "Norway", "Oman", "Pakistan", "Palau", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Pitcairn", "Poland", "Portugal", "Puerto Rico", "Qatar", "Reunion", "Romania", "Russian Federation", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Georgia South Sandwich Islands", "South Sudan", "Spain", "Sri Lanka", "St. Helena", "St. Pierre and Miquelon", "Sudan", "Suriname", "Svalbarn and Jan Mayen Islands", "Swaziland", "Sweden", "Switzerland", "Syrian Arab Republic", "Taiwan", "Tajikistan", "Tanzania, United Republic of", "Thailand", "Togo", "Tokelau", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Turks and Caicos Islands", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States minor outlying islands", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City State", "Venezuela", "Vietnam", "Virigan Islands (British)", "Virgin Islands (U.S.)", "Wallis and Futuna Islands", "Western Sahara", "Yemen", "Yugoslavia", "Zaire", "Zambia", "Zimbabwe"];
    ?>

    <!-- header -->
    <?php include('../includes/header.php'); ?>
    <!-- /header -->

    <section class="hpt120px">
      <div class="row" data-aos="fade-up" data-aos-delay="100">
        <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 p0 healthcare-hero-shell">

          <div class="row prelative" data-aos="fade-up" data-aos-delay="100">
            <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 p0 mt3rem">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/webp/healthcare_landing.webp" class="img-responsive w100p display_m_none h-800" alt="Help staff and patients to be happier and healthier.">

              <img src="https://d1tenzemoxuh75.cloudfront.net/website/webp/healthcare_mobile.webp" class="img-responsive w100p display_d_none" alt="Help staff and patients to be happier and healthier.">

              <img src="https://d1tenzemoxuh75.cloudfront.net/website/webp/health_widescreen.webp" class="img-responsive w100p display_m_none wide-screen-only" loading="lazy" alt="Help staff and patients to be happier and healthier.">
            </div>
          </div>

          <div class="row center_flex absolute_desc absolute_desc_m" data-aos="fade-up" data-aos-delay="500">
            <div class="hc-hero-stack">
              <h1>Help staff and patients to be happier and healthier.</h1>
              <h5>Build self-awareness and emotional skills to manage stress, improve resilience, develop healthier habits and strengthen relationships.</h5>
              <div class="hc-hero-ctas">
                <div class="hc-hero-try">
                  <a href="/organisation-choose.php/happierme" class="fs_18px fw_600 lh_140p fc_ffffff btn_tff hc-hero-btn" aria-label="Try free for 10 days">
                    Try free for 10 days
                  </a>
                  <p class="hc-hero-note">No credit card required</p>
                </div>
                <a href="/healthcare/demo" id="requestDemoForHealthcare" class="fs_18px fw_600 lh_140p btn_tff req_button hc-hero-btn hc-hero-btn--outline" aria-label="Request a demo">
                  <span class="hc-hero-link-label">Request a demo</span>
                  <span class="hc-hero-link-chevron" aria-hidden="true"><svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.25 1.25L6.75 7L1.25 12.75" stroke="#000000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <main id="main">

      <!-- Trust bar: ORCHA + Macmillan + Mind -->
      <section class="hc-trust" aria-label="Trust badges">
        <div class="hc-trust-inner">
          <div class="hc-trust-item">
            <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/orcha_certifie.svg" alt="ORCHA Certified" width="60" height="45">
            <span>ORCHA approved for<br class="display_m_none"> use in healthcare</span>
          </div>
          <div class="hc-trust-item hc-trust-item--macmillan">
            <img src="https://d1tenzemoxuh75.cloudfront.net/website/macmillansupport.svg" alt="Macmillan Cancer Support" width="120" height="28">
            <span>Featured in Macmillan’s<br class="display_m_none"> cancer support app library</span>
          </div>
          <div class="hc-trust-item">
            <img src="https://d1tenzemoxuh75.cloudfront.net/website/working_with_mind.svg" alt="Working with Mind" width="104" height="45">
            <span>Featured in Mind’s<br class="display_m_none"> app library</span>
          </div>
        </div>
      </section>
      <!-- /Trust bar -->

      <!-- Multiple healthcare challenges. One proactive solution. -->
      <section class="hc-section hc-challenge-section">
        <div class="hc-section-inner">
          <div class="hc-section-head" data-aos="fade-up" data-aos-delay="100">
            <h2 class="hc-section-title">
              <span class="hc-copy-desktop display_m_none">Multiple healthcare challenges.<br>One proactive solution.</span>
              <span class="hc-copy-mobile display_d_none">Multiple healthcare challenges. One proactive solution.</span>
            </h2>
            <p class="hc-section-sub">HappierMe helps address these challenges by building self-awareness and emotional skills that support wellbeing, relationships, healthier habits and better decision making.</p>
          </div>
          <div class="hc-challenge-cards" data-aos="fade-up" data-aos-delay="200">
            <div class="hc-challenge-card hc-challenge-card--1">
              <div class="hc-challenge-stat-block">
                <p class="hc-challenge-stat">46%</p>
                <p class="hc-challenge-text">of healthcare staff report burnout</p>
              </div>
              <p class="hc-challenge-cite">(CDC)</p>
            </div>
            <div class="hc-challenge-card hc-challenge-card--2">
              <div class="hc-challenge-stat-block">
                <p class="hc-challenge-stat">20%</p>
                <p class="hc-challenge-text">of people have a mental health condition</p>
              </div>
              <p class="hc-challenge-cite">(NHS England)</p>
            </div>
            <div class="hc-challenge-card hc-challenge-card--3">
              <div class="hc-challenge-stat-block">
                <p class="hc-challenge-stat">15%</p>
                <p class="hc-challenge-text">of people experience a substance abuse disorder each year</p>
              </div>
              <p class="hc-challenge-cite">(SAMHSA)</p>
            </div>
            <div class="hc-challenge-card hc-challenge-card--4">
              <div class="hc-challenge-stat-block">
                <p class="hc-challenge-stat">30%</p>
                <p class="hc-challenge-text">of adults experience loneliness</p>
              </div>
              <p class="hc-challenge-cite">(SAMHSA)</p>
            </div>
          </div>
        </div>
      </section>
      <!-- /Multiple healthcare challenges -->

      <!-- Video: Tackling burnout in healthcare -->
      <section class="hc-section hc-video-section">
        <div class="hc-section-inner">
          <div class="hc-section-head" data-aos="fade-up" data-aos-delay="100">
            <h2 class="hc-section-title">Tackling burnout in healthcare</h2>
          </div>
        </div>
        <div class="row center_flex">
          <div class="col-lg-12 col-md-12 col-sm-10 col-xs-10 col-10 p0 hc-video-wrap" data-aos="fade-up" data-aos-delay="200">
            <div class="youtube-player hc-youtube-player">
              <button
                type="button"
                id="hcYoutubeCover"
                class="yt-cover"
                aria-label="Play Tackling burnout in healthcare video"
                style="position:absolute;inset:0;width:100%;height:100%;padding:0;border:0;background:transparent;cursor:pointer;z-index:2;display:block;">
                <img
                  src="https://i.ytimg.com/vi/IHN_l8_YHTo/maxresdefault.jpg"
                  class="img-responsive"
                  style="width:100%;height:100%;object-fit:cover;display:block;"
                  alt="Healthcare Burnout Is at Crisis Point — What Actually Helps" />
                <span
                  aria-hidden="true"
                  style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;justify-content:center;width:68px;height:48px;border-radius:12px;background:rgba(0,0,0,0.25);">
                  <svg width="18.37" height="19.18" viewBox="0 0 18.37 19.18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18.37 9.59L0 0V19.18L18.37 9.59Z" fill="rgba(234,234,234,1)"/>
                  </svg>
                </span>
              </button>
              <iframe
                id="hcYoutube"
                class="yt-embed"
                src="about:blank"
                data-src="https://www.youtube-nocookie.com/embed/IHN_l8_YHTo?autoplay=1&rel=0&modestbranding=1&playsinline=1"
                title="Healthcare Burnout Is at Crisis Point — What Actually Helps"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                allowfullscreen></iframe>
            </div>
          </div>
        </div>
      </section>
      <!-- /Video -->

      <!-- HappierMe supports both patients and staff -->
      <section class="hc-section hc-perf-section">
        <div class="hc-section-inner">
          <div class="hc-section-head" data-aos="fade-up" data-aos-delay="100">
            <h2 class="hc-section-title">HappierMe supports both patients and staff</h2>
          </div>
          <div class="hc-pillars" data-aos="fade-up" data-aos-delay="200">
            <article class="hc-pillar">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/mentall.svg" class="hc-pillar-icon" width="79" height="60" alt="">
              <div class="hc-pillar-copy">
                <h3 class="hc-pillar-title">Proactive mental wellbeing</h3>
                <p class="hc-pillar-text">Build self-awareness and emotional skills to manage stress, prevent burnout, strengthen resilience and help prevent mental health problems.</p>
              </div>
            </article>
            <article class="hc-pillar">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/relationnn.svg" class="hc-pillar-icon" width="75" height="60" alt="">
              <div class="hc-pillar-copy">
                <h3 class="hc-pillar-title">Stronger relationships</h3>
                <p class="hc-pillar-text">Develop empathy and communication skills to build healthier relationships, resolve conflict and reduce loneliness.</p>
              </div>
            </article>
            <article class="hc-pillar">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/makk.svg" class="hc-pillar-icon" width="66" height="60" alt="">
              <div class="hc-pillar-copy">
                <h3 class="hc-pillar-title">Healthier habits</h3>
                <p class="hc-pillar-text">Understand the underlying emotional drivers of unhealthy habits and addictive behaviours to make lasting positive changes.</p>
              </div>
            </article>
            <article class="hc-pillar">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/prodddd.svg" class="hc-pillar-icon" width="75" height="60" alt="">
              <div class="hc-pillar-copy">
                <h3 class="hc-pillar-title">Navigating life's challenges</h3>
                <p class="hc-pillar-text">Develop the confidence and emotional skills to cope with setbacks, manage uncertainty and make better decisions under pressure.</p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <!-- /HappierMe supports both patients and staff -->

      <!-- How HappierMe is different -->
      <section class="hc-section hc-diff-section">
        <div class="hc-section-inner">
          <div class="hc-section-head" data-aos="fade-up" data-aos-delay="100">
            <h2 class="hc-section-title">How HappierMe is different</h2>
            <p class="hc-section-sub">Most apps help you cope. HappierMe helps you understand yourself and change.</p>
          </div>
          <div class="hc-diff-cards" data-aos="fade-up" data-aos-delay="200">
            <article class="hc-diff-card">
              <div class="hc-diff-card-top hc-diff-card-top--prevention">
                <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/Prevention.svg" alt="" width="66" height="66" class="hc-diff-icon display_m_none">
                <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/preventation_mob.svg" alt="" width="66" height="66" class="hc-diff-icon display_d_none">
              </div>
              <div class="hc-diff-card-body">
                <h3 class="hc-diff-card-title">Prevention-first approach</h3>
                <p class="hc-diff-card-text">Build skills to manage challenges early, before stress and mental health problems escalate.</p>
              </div>
            </article>
            <article class="hc-diff-card">
              <div class="hc-diff-card-top hc-diff-card-top--root">
                <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/root.svg" alt="" width="66" height="66" class="hc-diff-icon display_m_none">
                <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/route_mob.svg" alt="" width="66" height="66" class="hc-diff-icon display_d_none">
              </div>
              <div class="hc-diff-card-body">
                <h3 class="hc-diff-card-title">Address the root causes</h3>
                <p class="hc-diff-card-text">Understand hidden patterns of thinking and behaviour that contribute to stress, conflict and poor decisions, creating the foundation for lasting change.</p>
              </div>
            </article>
            <article class="hc-diff-card">
              <div class="hc-diff-card-top hc-diff-card-top--skills">
                <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/build.svg" alt="" width="66" height="66" class="hc-diff-icon display_m_none">
                <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/skills_mob.svg" alt="" width="66" height="66" class="hc-diff-icon display_d_none">
              </div>
              <div class="hc-diff-card-body">
                <h3 class="hc-diff-card-title">Build skills for life</h3>
                <p class="hc-diff-card-text">Develop self-awareness, emotional intelligence and interpersonal skills to thrive at work and at home.</p>
              </div>
            </article>
            <article class="hc-diff-card">
              <div class="hc-diff-card-top hc-diff-card-top--challenges">
                <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/life.svg" alt="" width="66" height="66" class="hc-diff-icon display_m_none">
                <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/life_mob.svg" alt="" width="66" height="66" class="hc-diff-icon display_d_none">
              </div>
              <div class="hc-diff-card-body">
                <h3 class="hc-diff-card-title">Whole family wellbeing</h3>
                <p class="hc-diff-card-text">Dedicated sections for teens, parents and adults support wellbeing across the whole family.</p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <!-- /How HappierMe is different -->

      <!-- testimonials -->
      <section class="hc-testimonials-section">
        <div class="section-header hc-testimonials-header">
          <div class="row center_flex tcenter" data-aos="fade-up" data-aos-delay="100">
            <div class="col-lg-10 col-md-10 col-sm-10 col-xs-10 col-10 p0">
              <h2 class="mtb0px fw_600 fc_000000 hc-testimonials-title">
                The HappierMe impact<br>across healthcare
              </h2>
            </div>
          </div>
        </div>

        <div class="row center_flex">
          <div class="hc-testimonials-wrap">
            <div class="owl_container owl_testimonials">
              <div class="owl-carousel owl-theme">

                <div class="item">
                  <div class="div_testimonials hc-testimonial-card">
                    <div class="hc-testimonial-header">
                      <img src="https://d1tenzemoxuh75.cloudfront.net/assets/webp/testimonial_dan_reidenberg.webp" class="hc-testimonial-avatar" alt="Dr Dan Reidenberg" loading="lazy">
                      <div class="hc-testimonial-meta">
                        <p class="hc-testimonial-name">Dr Dan Reidenberg</p>
                        <p class="hc-testimonial-role">Director, Mental Health Coalition, USA</p>
                      </div>
                    </div>
                    <p class="hc-testimonial-quote">“HappierMe is a well-designed intuitive app that provides many useful tools and resources for anyone wanting to improve their life resilience and well-being. Built upon the belief that the more you know the stronger you will be in moments of crisis HappierMe increases your knowledge awareness and internal strength in an easy to use format.”</p>
                  </div>
                </div>

                <div class="item">
                  <div class="div_testimonials hc-testimonial-card">
                    <div class="hc-testimonial-header">
                      <img src="https://d1tenzemoxuh75.cloudfront.net/assets/webp/martha.webp" class="hc-testimonial-avatar" alt="Martha Van Dam" loading="lazy">
                      <div class="hc-testimonial-meta">
                        <p class="hc-testimonial-name">Martha Van Dam</p>
                        <p class="hc-testimonial-role">Psychotherapist &amp; Cancer survivor, USA</p>
                      </div>
                    </div>
                    <p class="hc-testimonial-quote">“As a cancer survivor myself, I know that cancer affects much more than our physical health. Its emotional impact is felt by the whole family. HappierMe provides excellent, easy-to-use resources to help people understand and manage those emotional challenges. I use it myself and recommend it to my clients.”</p>
                  </div>
                </div>

                <div class="item">
                  <div class="div_testimonials hc-testimonial-card">
                    <div class="hc-testimonial-header">
                      <img src="https://d1tenzemoxuh75.cloudfront.net/assets/webp/testimonial_saakshi_singla.webp" class="hc-testimonial-avatar" alt="Sakshi Singla" loading="lazy">
                      <div class="hc-testimonial-meta">
                        <p class="hc-testimonial-name">Sakshi Singla</p>
                        <p class="hc-testimonial-role">Psychotherapist, India</p>
                      </div>
                    </div>
                    <p class="hc-testimonial-quote">“HappierMe is what today’s world which is full of stress, needs so so desperately. I have been using the HappierMe app in my counselling practice and it’s helped me fast track recovery of childhood trauma parents have been carrying.”</p>
                  </div>
                </div>

                <div class="item">
                  <div class="div_testimonials hc-testimonial-card">
                    <div class="hc-testimonial-header">
                      <img src="https://d1tenzemoxuh75.cloudfront.net/assets/webp/testimonial_jondi_whitis.webp" class="hc-testimonial-avatar" alt="Jondi Whitis" loading="lazy">
                      <div class="hc-testimonial-meta">
                        <p class="hc-testimonial-name">Jondi Whitis</p>
                        <p class="hc-testimonial-role">EFT trainer and coach, USA</p>
                      </div>
                    </div>
                    <p class="hc-testimonial-quote">“Having trouble figuring it all out? The HappierMe app is an awesome resource for everyday living. You’ll find easy, soothing support here - modern tools for exploring your own inner wisdom, for every dilemma”</p>
                  </div>
                </div>

                <div class="item">
                  <div class="div_testimonials hc-testimonial-card">
                    <div class="hc-testimonial-header">
                      <img src="https://d1tenzemoxuh75.cloudfront.net/assets/webp/testimonial_garry_prigg.webp" class="hc-testimonial-avatar" alt="Garry Prigg" loading="lazy">
                      <div class="hc-testimonial-meta">
                        <p class="hc-testimonial-name">Garry Prigg</p>
                        <p class="hc-testimonial-role">CEO, Australia</p>
                      </div>
                    </div>
                    <p class="hc-testimonial-quote">“The HappierMe app is a pre-eminent asset for people of all ages. It changes peoples’ lives by assisting them to better know themselves and live with peace, love, harmony, and fulfilment. It is a wonderful gift to humanity.”</p>
                  </div>
                </div>

                <div class="item">
                  <div class="div_testimonials hc-testimonial-card">
                    <div class="hc-testimonial-header">
                      <img src="https://d1tenzemoxuh75.cloudfront.net/assets/webp/testimonial_tim_merrick.webp" class="hc-testimonial-avatar" alt="Dr Tim Merrick" loading="lazy">
                      <div class="hc-testimonial-meta">
                        <p class="hc-testimonial-name">Dr Tim Merrick</p>
                        <p class="hc-testimonial-role">Executive Coach, USA</p>
                      </div>
                    </div>
                    <p class="hc-testimonial-quote">“It's so easy to get caught up in all the things we have to do, want to do, and should do. The HappierMe app is such an excellent pocket companion that brings wisdom and joy back to our daily existence.”</p>
                  </div>
                </div>

                <div class="item">
                  <div class="div_testimonials hc-testimonial-card">
                    <div class="hc-testimonial-header">
                      <img src="https://d1tenzemoxuh75.cloudfront.net/assets/webp/testimonial_dominic_curran.webp" class="hc-testimonial-avatar" alt="Dominic Curran" loading="lazy">
                      <div class="hc-testimonial-meta">
                        <p class="hc-testimonial-name">Dominic Curran</p>
                        <p class="hc-testimonial-role">England</p>
                      </div>
                    </div>
                    <p class="hc-testimonial-quote">“The HappierMe App has helped me to look at what I think, how I think, and helped me to question why I think in certain ways. This understanding has transformed my life.”</p>
                  </div>
                </div>

                <div class="item">
                  <div class="div_testimonials hc-testimonial-card">
                    <div class="hc-testimonial-header">
                      <img src="https://d1tenzemoxuh75.cloudfront.net/assets/webp/testimonial_anthony_seldon.webp" class="hc-testimonial-avatar" alt="Sir Anthony Seldon" loading="lazy">
                      <div class="hc-testimonial-meta">
                        <p class="hc-testimonial-name">Sir Anthony Seldon</p>
                        <p class="hc-testimonial-role">Vice Chancellor, UK</p>
                      </div>
                    </div>
                    <p class="hc-testimonial-quote">“After a lifetime in education, I think there is an urgent need for solutions to help students deal with problems like stress, anxiety, addiction and conflict in their relationships. I believe the HappierMe project is one of those solutions.”</p>
                  </div>
                </div>

                <div class="item">
                  <div class="div_testimonials hc-testimonial-card">
                    <div class="hc-testimonial-header">
                      <img src="https://d1tenzemoxuh75.cloudfront.net/assets/webp/testimonial_suzanne_oades.webp" class="hc-testimonial-avatar" alt="Suzanne Oades" loading="lazy">
                      <div class="hc-testimonial-meta">
                        <p class="hc-testimonial-name">Suzanne Oades</p>
                        <p class="hc-testimonial-role">Psychotherapist, UK</p>
                      </div>
                    </div>
                    <p class="hc-testimonial-quote">“By knowing more about how my mind works, I have learned to make better choices in how I think, behave and act. The HappierMe app is a space where I feel supported to grow into the person I want to be.”</p>
                  </div>
                </div>

                <div class="item">
                  <div class="div_testimonials hc-testimonial-card">
                    <div class="hc-testimonial-header">
                      <img src="https://d1tenzemoxuh75.cloudfront.net/assets/webp/testimonial_laura_toop.webp" class="hc-testimonial-avatar" alt="Laura Toop" loading="lazy">
                      <div class="hc-testimonial-meta">
                        <p class="hc-testimonial-name">Laura Toop</p>
                        <p class="hc-testimonial-role">Leadership consultant, London</p>
                      </div>
                    </div>
                    <p class="hc-testimonial-quote">“Oh how I wish I had this app available to me when my life imploded many years ago. For me, everyone should have access to this app, to unlock their own innate wisdom, their very own 'superpowers'.”</p>
                  </div>
                </div>

              </div>

              <div class="hc-testimonials-footer">
                <a class="sap hc-testimonials-more" href="https://happierme.app/adults/testimonials" aria-label="View all success stories">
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
      <section class="hc-section hc-skills-section">
        <div class="hc-section-inner">
          <div class="hc-section-head" data-aos="fade-up" data-aos-delay="100">
            <h2 class="hc-section-title">
              <span class="hc-copy-desktop display_m_none">Building human skills<br>for healthier, happier lives.</span>
              <span class="hc-copy-mobile display_d_none">Building human skills for healthier, happier lives.</span>
            </h2>
            <p class="hc-section-sub">Our wellbeing, relationships and decisions are shaped by how we think, feel and respond to life's challenges. HappierMe helps staff and patients develop the skills to navigate these challenges and thrive.</p>
          </div>
          <div class="hc-skills-grid" data-aos="fade-up" data-aos-delay="200">
            <article class="hc-skill-card">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/inspire_well_being.svg" class="hc-skill-icon" width="46" height="46" alt="">
              <div>
                <h3 class="hc-skill-title">Self-awareness</h3>
                <p class="hc-skill-text">Understand the thoughts, emotions and patterns behind your behaviour to develop greater self-understanding and make healthier choices.</p>
              </div>
            </article>
            <article class="hc-skill-card">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/inspire_intelligence.svg" class="hc-skill-icon" width="46" height="46" alt="">
              <div>
                <h3 class="hc-skill-title">Emotional intelligence and resilience</h3>
                <p class="hc-skill-text">Understand and manage your emotions, navigate stress and uncertainty, and respond constructively to life's challenges.</p>
              </div>
            </article>
            <article class="hc-skill-card">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/inspire_dealing_criticism.svg" class="hc-skill-icon" width="46" height="46" alt="">
              <div>
                <h3 class="hc-skill-title">Communication &amp; relationships</h3>
                <p class="hc-skill-text">Communicate with clarity and empathy, handle difficult conversations, resolve conflict and build stronger relationships.</p>
              </div>
            </article>
            <article class="hc-skill-card">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/inspire_critical_thinking.svg" class="hc-skill-icon" width="46" height="46" alt="">
              <div>
                <h3 class="hc-skill-title">Critical thinking &amp; decision-making</h3>
                <p class="hc-skill-text">Recognise biases, question assumptions and develop sound judgement to make better decisions.</p>
              </div>
            </article>
            <article class="hc-skill-card">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/inspire_productivity.svg" class="hc-skill-icon" width="46" height="46" alt="">
              <div>
                <h3 class="hc-skill-title">Adaptability &amp; growth</h3>
                <p class="hc-skill-text">Embrace change, overcome the fear of failure and develop the confidence to learn, adapt and grow.</p>
              </div>
            </article>
            <article class="hc-skill-card">
              <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/inspire_leadership.svg" class="hc-skill-icon" width="46" height="46" alt="">
              <div>
                <h3 class="hc-skill-title">Self-compassion and acceptance</h3>
                <p class="hc-skill-text">Develop a kinder relationship with yourself, reduce self-criticism and learn to accept what you cannot change while taking positive steps forward.</p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <!-- /Human skills -->

      <!-- Measure wellbeing: cream banner 400px; image from work page overflows -->
      <section class="hc-measure">
        <div class="hc-measure-band" aria-hidden="true"></div>
        <div class="hc-measure-inner" data-aos="fade-up" data-aos-delay="100">
          <div class="hc-measure-media">
            <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/meawell.svg" class="img-responsive" alt="Organization Dashboard">
          </div>
          <div class="hc-measure-copy">
            <h2 class="hc-section-title">Measure wellbeing.<br>Support staff to thrive.</h2>
            <p>Give staff support teams valuable insights into wellbeing, engagement and progress, helping them identify trends and provide more effective support.<br>All data is anonymised to protect individual privacy.</p>
          </div>
        </div>
      </section>
      <!-- /Measure wellbeing -->

      <!-- bring happierme -->
      <?php
        $hm_demo_title = 'Help staff and patients be happier and healthier';
        $hm_demo_subtitle = 'Discover how HappierMe can support mental wellbeing, strengthen relationships, build healthier habits and improve decision-making.';
        $hm_demo_email_placeholder = 'Email';
        $hm_demo_org_placeholder = 'Organisation name';
        $hm_demo_secondary_label = 'Try HappierMe free for 10 days';
        $hm_demo_secondary_href = '../organisation-choose.php/happierme';
      ?>
      <?php include('../includes/happierme-email.php'); ?>
      <!-- /bring happierme -->

      <!-- blog -->
      <section class="hc-blog-section">
        <div class="section-header hc-blog-header">
          <div class="row center_flex" data-aos="fade-up" data-aos-delay="100">
            <div class="col-lg-10 col-md-10 col-sm-10 col-xs-10 col-10 p0">
              <h2 class="mtb0px fw_600 fc_000000 hc-blog-title">
                Explore our blog
              </h2>
            </div>
          </div>
        </div>

        <div class="row center_flex">
          <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 p0 hc-blog-wrap">

            <div class="owl_blog">
              <div class="owl-carousel owl-theme">
                <a class="item" data-aos="fade-up" data-aos-delay="200" href="../blogs/avoid-and-overcome-burnout-with-self-awareness.php">
                  <div class="div_blog">
                    <div class="row">
                      <div class="col-xs-12 col-12 col-lg-12 col-md-12 col-sm-12 col-12 p0">
                        <img src="https://d1tenzemoxuh75.cloudfront.net/blogs/49.webp" class="img-responsive" alt="Avoid and overcome burnout, with wisdom">
                      </div>
                    </div>

                    <div class="row">
                      <div class="col-xs-12 col-12 col-lg-12 col-md-12 col-sm-12 col-12">
                        <h4 class="mtb0px fs_18px fw_500 lh_150p fc_000000">
                          Avoid and overcome burnout, with wisdom
                        </h4>
                      </div>
                    </div>
                  </div>
                </a>

                <a class="item" data-aos="fade-up" data-aos-delay="300" href="../blogs/how-to-manage-your-own-mental-health.php" aria-label="Understanding the impact of loneliness on adults">
                  <div class="div_blog">
                    <div class="row">
                      <div class="col-xs-12 col-12 col-lg-12 col-md-12 col-sm-12 col-12 p0">
                        <img src="https://d1tenzemoxuh75.cloudfront.net/blogs/54.webp" class="img-responsive" alt="Understanding the impact of loneliness on adults">
                      </div>
                    </div>

                    <div class="row">
                      <div class="col-xs-12 col-12 col-lg-12 col-md-12 col-sm-12 col-12">
                        <h4 class="mtb0px fs_18px fw_500 lh_150p fc_000000">
                          Understanding the impact of loneliness on adults
                        </h4>
                      </div>
                    </div>
                  </div>
                </a>

                <a class="item" data-aos="fade-up" data-aos-delay="400" href="../blogs/difficult-emotions.php">
                  <div class="div_blog">
                    <div class="row">
                      <div class="col-xs-12 col-12 col-lg-12 col-md-12 col-sm-12 col-12 p0">
                        <img src="https://d1tenzemoxuh75.cloudfront.net/blogs/52.webp" class="img-responsive" alt="The Path to a Positive Mindset: Unleashing Inner Strength and Happiness">
                      </div>
                    </div>

                    <div class="row">
                      <div class="col-xs-12 col-12 col-lg-12 col-md-12 col-sm-12 col-12">
                        <h4 class="mtb0px fs_18px fw_500 lh_150p fc_000000">
                          The Path to a Positive Mindset: Unleashing Inner Strength and Happiness
                        </h4>
                      </div>
                    </div>
                  </div>
                </a>
              </div>

              <div class="hc-blog-footer">
                <a class="sap hc-blog-more" href="https://happierme.app/adults/blogs">
                  <h4 class="mtb0px fs_18px fw_500 lh_150p td_underline">View all blogs</h4>
                  <span class="chevron-pink"><span style="-webkit-text-stroke: 1px;" class="bi bi-chevron-right"></span></span>
                </a>
                <div class="hc-blog-nav coaches-nav-btns" aria-label="Blog carousel controls">
                  <button type="button" class="coach-arrow coach-arrow-left" id="hc-blog-prev" aria-label="Previous">
                    <i class="bi bi-chevron-left"></i>
                  </button>
                  <button type="button" class="coach-arrow coach-arrow-right" id="hc-blog-next" aria-label="Next">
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
    <link rel="stylesheet" href="<?= hw_asset_url('../assets/css/healthcare.css'); ?>">
    <!-- Force Figma mobile title sizes (beats deferred index.css overrides) -->
    <style id="hc-mobile-title-figma">
      @media (max-width: 1200px) {
        body.page-healthcare .hc-measure-copy {
          flex: 0 0 auto !important;
          flex-basis: auto !important;
          min-width: 0 !important;
          height: auto !important;
        }
      }
      @media (max-width: 767px) {
        body.page-healthcare .hc-measure,
        body.page-healthcare .hc-measure-inner {
          height: auto !important;
          min-height: 0 !important;
        }
        body.page-healthcare .hc-measure-inner {
          flex-direction: column !important;
          gap: 18px !important;
          padding: 0 !important;
        }
        body.page-healthcare .hc-measure-copy {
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
        body.page-healthcare .hc-measure-media {
          flex: 0 0 auto !important;
          margin: 0 !important;
          padding: 0 !important;
        }
        body.page-healthcare main#main > .hc-measure + #bring_happierme {
          margin-top: 0 !important;
        }
        body.page-healthcare main#main h2.hc-testimonials-title,
        body.page-healthcare main#main h2.hc-section-title,
        body.page-healthcare main#main h2.hc-blog-title,
        body.page-healthcare main#main .hc-measure-copy h2.hc-section-title,
        body.page-healthcare #bring_happierme h2.work-demo-title,
        body.page-healthcare section.hpt120px ~ main#main .hc-testimonials-header h2.hc-testimonials-title,
        body.page-healthcare section.hpt120px ~ main#main .section-header h2.hc-testimonials-title,
        body.page-healthcare section.hpt120px ~ main#main .section-header h2.hc-blog-title {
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
        body.page-healthcare main#main h2.hc-testimonials-title {
          line-height: 1.5 !important;
        }
        body.page-healthcare main#main h2.hc-section-title,
        body.page-healthcare main#main .hc-measure-copy h2 {
          line-height: 1.4 !important;
        }
        body.page-healthcare main#main h2.hc-blog-title,
        body.page-healthcare .hc-blog-header h2.hc-blog-title {
          line-height: 1.2 !important;
          display: block !important;
          width: 100% !important;
          max-width: 335px !important;
          margin-left: auto !important;
          margin-right: auto !important;
          text-align: center !important;
        }
        body.page-healthcare #bring_happierme h2.work-demo-title {
          line-height: 1.5 !important;
          color: #fff !important;
        }
        body.page-healthcare main#main .hc-diff-section h2.hc-section-title {
          line-height: 1.2 !important;
        }
        body.page-healthcare main#main h2 .hc-copy-desktop,
        body.page-healthcare main#main .hc-copy-desktop {
          display: none !important;
        }
        body.page-healthcare main#main h2.hc-section-title .hc-copy-mobile,
        body.page-healthcare main#main h2.hc-testimonials-title .hc-copy-mobile,
        body.page-healthcare main#main h2.hc-blog-title .hc-copy-mobile,
        body.page-healthcare section.hpt120px ~ main#main section h2 .hc-copy-mobile {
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
        var hcTestimonialsMode = null;
        var hcBlogMode = null;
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

        function initHealthcareTestimonialsCarousel() {
          var $ = $jq();
          if (!$) return false;
          var $tc = $('body.page-healthcare .owl_testimonials .owl-carousel');
          if (!$tc.length) return true;

          var isMobile = window.matchMedia('(max-width: 767px)').matches;
          var nextMode = isMobile ? 'mobile' : 'desktop';

          if (hcTestimonialsMode === nextMode) {
            if (nextMode === 'desktop' && !$tc.hasClass('owl-loaded') && hasOwl()) {
              // Owl loaded after first attempt — continue
            } else if (nextMode === 'mobile' && !$tc.hasClass('hc-testimonials-native')) {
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
          $tc.removeClass('hc-testimonials-native owl-loaded owl-drag owl-grab');
          $tc.css({ display: '', flexDirection: '', flexWrap: '', overflowX: '', overflowY: '' });

          if (isMobile) {
            $tc.addClass('hc-testimonials-native');
            hcTestimonialsMode = 'mobile';
            return true;
          }

          if (!hasOwl()) {
            hcTestimonialsMode = null;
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
          hcTestimonialsMode = 'desktop';
          return true;
        }

        /* Native horizontal scroll — match index Explore our blog */
        function hcBlogStep(el) {
          var card = el.querySelector('a.item, .item');
          if (!card) return 510;
          var width = card.getBoundingClientRect().width;
          var styles = window.getComputedStyle(el);
          var gap = parseFloat(styles.columnGap || styles.gap) || 40;
          return Math.round((width || 470) + gap);
        }

        function syncHcBlogArrows(el) {
          var prev = document.getElementById('hc-blog-prev');
          var next = document.getElementById('hc-blog-next');
          var nav = document.querySelector('.hc-blog-nav');
          if (!el || !prev || !next) return;
          var max = el.scrollWidth - el.clientWidth;
          var canScroll = max > 2;
          if (nav) nav.classList.toggle('is-idle', !canScroll);
          prev.disabled = el.scrollLeft <= 1;
          next.disabled = max > 1 && el.scrollLeft >= max - 1;
        }

        function hcBlogWheelPassthrough(el) {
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

        function initHealthcareBlogCarousel() {
          var $ = $jq();
          if (!$) return false;
          var $blog = $('body.page-healthcare .owl_blog .owl-carousel');
          if (!$blog.length) return true;
          var el = $blog[0];

          if ($blog.hasClass('owl-loaded')) {
            try { $blog.trigger('destroy.owl.carousel'); } catch (e) {}
          }

          flattenCarouselItems($blog);
          $blog.removeClass('owl-loaded owl-drag owl-grab');
          $blog.addClass('hc-blog-native');
          $blog.css({ display: '', flexDirection: '', flexWrap: '', overflowX: '', overflowY: '', padding: '', transform: '' });

          hcBlogWheelPassthrough(el);
          syncHcBlogArrows(el);
          if (!el.dataset.hwNavInit) {
            el.dataset.hwNavInit = '1';
            el.addEventListener('scroll', function () { syncHcBlogArrows(el); }, { passive: true });
            window.addEventListener('resize', function () { syncHcBlogArrows(el); });
          }

          $('#hc-blog-prev').off('click.hcBlog').on('click.hcBlog', function () {
            el.scrollBy({ left: -hcBlogStep(el), behavior: 'smooth' });
            setTimeout(function () { syncHcBlogArrows(el); }, 120);
          });
          $('#hc-blog-next').off('click.hcBlog').on('click.hcBlog', function () {
            el.scrollBy({ left: hcBlogStep(el), behavior: 'smooth' });
            setTimeout(function () { syncHcBlogArrows(el); }, 120);
          });
          hcBlogMode = 'native';
          return true;
        }

        function runInits() {
          var testimonialsOk = initHealthcareTestimonialsCarousel();
          var blogOk = initHealthcareBlogCarousel();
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
        document.addEventListener('hw:owl-ready', function () {
          [50, 400, 1200].forEach(function (delay) {
            setTimeout(function () {
              hcBlogMode = null;
              initHealthcareBlogCarousel();
            }, delay);
          });
        });
        window.addEventListener('resize', function () {
          hcTestimonialsMode = null;
          hcBlogMode = null;
          if (!runInits()) {
            owlWaitStarted = false;
            waitForOwlAndInit();
          }
        });
      })();
    </script>

    <script>
      document.addEventListener('DOMContentLoaded', function () {
        var hcFrame = document.getElementById('hcYoutube');
        var hcCover = document.getElementById('hcYoutubeCover');
        if (hcFrame && hcCover) {
          hcCover.addEventListener('click', function () {
            if (!hcFrame.src || hcFrame.src === 'about:blank' || hcFrame.src.indexOf('about:blank') !== -1) {
              hcFrame.src = hcFrame.getAttribute('data-src');
            }
            hcCover.style.display = 'none';
          });
        }

        /* Keep hero CTA destinations after render.js rewrites .btn_tff hrefs */
        var tryFreeBtn = document.querySelector('.hc-hero-try a.hc-hero-btn');
        if (tryFreeBtn) {
          tryFreeBtn.setAttribute('href', '/organisation-choose.php/happierme');
        }
        var demoBtnRestore = document.getElementById('requestDemoForHealthcare');
        if (demoBtnRestore) {
          demoBtnRestore.setAttribute('href', '/healthcare/demo');
        }

        /* Hero “Request a demo” → smooth scroll to #bring_happierme */
        var demoBtn = document.getElementById('requestDemoForHealthcare');
        var demoSection = document.getElementById('bring_happierme');
        if (demoBtn && demoSection) {
          demoBtn.addEventListener('click', function (e) {
            e.preventDefault();
            var header = document.querySelector('.header_fixed');
            var offset = header ? header.offsetHeight + 16 : 180;
            var top = demoSection.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top: top, behavior: 'smooth' });
            if (history.replaceState) {
              history.replaceState(null, '', '/healthcare/demo');
            } else {
              window.location.hash = 'bring_happierme';
            }
          });
        }
        if (demoSection && window.location.pathname === '/healthcare/demo') {
          var header = document.querySelector('.header_fixed');
          var offset = header ? header.offsetHeight + 16 : 180;
          var top = demoSection.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      });
    </script>

  </body>

</html>
