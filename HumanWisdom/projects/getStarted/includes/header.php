<!-- header -->
<?php
if (!function_exists('hw_page_assets_flag')) {
    require_once __DIR__ . '/page-assets.php';
}
if (!function_exists('hw_nav_active_class')) {
    /**
     * Purple active state for the audience bar (Teenagers, Work, Healthcare, Education).
     * Public URLs drop .php (/pages/teenagers, /work), so match both forms.
     */
    function hw_nav_active_class($id) {
        static $active = null;
        if ($active === null) {
            $path = strtolower(parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH) ?: '');
            $path = rtrim($path, '/');
            $script = strtolower($_SERVER['SCRIPT_NAME'] ?? '');
            $active = '';
            $map = [
                'teenagers' => 'teenagersHeaderClick',
                'work' => 'work',
                'healthcare' => 'healthcare',
                'education' => 'education',
            ];
            foreach ($map as $slug => $navId) {
                $exact = [
                    '/' . $slug,
                    '/' . $slug . '.php',
                    '/pages/' . $slug,
                    '/pages/' . $slug . '.php',
                ];
                $matched = in_array($path, $exact, true)
                    || strpos($path, '/' . $slug . '/demo') !== false
                    || ($script !== '' && substr($script, -strlen('/' . $slug . '.php')) === '/' . $slug . '.php');
                if ($matched) {
                    $active = $navId;
                    break;
                }
            }
        }
        return $id === $active ? ' active_nav' : '';
    }
}
if (!hw_page_assets_flag('css', 'header_in_critical')) :
?>
<style>
  /* Full-bleed fixed stack: main.css .header uses padding: 30px 60px which inset the subnav — remove horizontal padding and auto height so both rows + cream bar fit */
  .header_fixed.header.header_site_stack {
    flex-direction: column !important;
    align-items: stretch !important;
    width: 100% !important;
    max-width: none !important;
    height: auto !important;
    min-height: 0 !important;
    padding: 0 !important;
    margin: 0 !important;
    left: 0 !important;
    right: 0 !important;
    box-sizing: border-box;
  }
  .header_site_top {
    display: flex;
    justify-content: center;
    width: 100%;
    background: #ffffff;
    box-sizing: border-box;
    padding: 29px 0;
    height:120px;
    align-items: center;
  }
  .header_main_inner {
    justify-content: center;
    width: 100%;
    max-width: 1440px;
    text-align: center;
    display: flex;
    padding: 0 40px;
    box-sizing: border-box;
  }
  .header_subnav {
    width: 100% !important;
    max-width: none !important;
    margin: 0 !important;
    background: rgba(255, 249, 238, 1);
    display: flex;
    justify-content: center;
    box-sizing: border-box;
    border-top: 1px solid rgba(215, 88, 107, 0.25);
    flex-shrink: 0;
  }
  .header_subnav_inner {
    width: 100%;
    max-width: 1440px;
    box-sizing: border-box;
    height: 49px;
    padding: 15px 40px;
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    justify-content: center;
    gap: 60px;
    line-height: 1.2;
  }
  .header_subnav_inner a {
    color: rgba(215, 88, 107, 1);;
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 15px;;
  }
  .header_subnav_inner a:hover,
  .header_subnav_inner a:focus,
  .header_subnav_inner a:active,
  .header_subnav_inner a.active_nav,
  .header_subnav_inner a.active_nav:hover,
  .header_subnav_inner a.active_nav:focus {
    color: #803358 !important;
  }
  /* Desktop (≥1025px): cream subnav. ≤1024px: hamburger visible — hide subnav; links live in drawer */
  .header_nav_mobile_only {
    display: none !important;
  }
  @media (max-width: 1024px) {
    .header_subnav {
      display: none !important;
    }
    .header_nav_mobile_only {
      display: list-item !important;
    }
  }
  @media (max-width: 767px) {
    .header_fixed.header_site_stack {
      justify-content: flex-start !important;
    }
    .header_main_inner {
      width: 100% !important;
      padding: 0 16px !important;
      justify-content: space-between !important;
      align-items: center !important;
    }
    .header_site_top {
      padding: 12px 0;
      height: auto !important;
      min-height: 0;
    }
    /* Top row: logo | compact CTA + menu — avoid oversized button crowding the bar */
    .header_main_inner > .dflex_end {
      display: flex !important;
      align-items: center !important;
      justify-content: flex-end !important;
      flex-wrap: nowrap !important;
      gap: 10px;
      flex: 1 1 auto;
      min-width: 0;
      max-width: none;
    }
    .header_site_top .btn_tff.btn_popup {
      width: auto !important;
      min-width: 0;
      max-width: none;
      height: 40px !important;
      padding: 8px 14px !important;
      font-size: 13px !important;
      line-height: 1.2 !important;
      border-radius: 20px;
      flex-shrink: 0;
      box-sizing: border-box;
    }
    .header_main_inner .mobile-nav-show {
      margin: 0 !important;
      flex-shrink: 0;
    }
  }
  @media (min-width: 1025px) {
    .mobile-nav-show,
    .mobile-nav-hide {
      display: none !important;
    }
  }
  @media (min-width: 768px) {
    .header a#headerTryForFree.btn_tff {
      width: 154px;
      height: 48px;
      padding: 0;
      box-sizing: border-box;
      font-family: Poppins, sans-serif;
      font-weight: 600;
      font-size: 15px;
      line-height: 140%;
      letter-spacing: 0;
      text-align: center;
    }
    .header_fixed .navbar > ul > li > a:hover {
      text-decoration: none !important;
    }
    .header_fixed .navbar > ul > li > a:before,
    .header_fixed .navbar > ul > li > a:hover:before,
    .header_fixed .navbar > ul > li:hover > a:before {
      width: 0 !important;
      visibility: hidden !important;
    }
  }
  .badge_new {
    width: 22px;
    height: 12px;
    border-radius: 7px;
    background: #d16b75;
    padding: 2px 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    right: 0;
    top: -10px;
    bottom: 0;
    margin: 0 auto;
  }
  #teenagersHeaderClick .badge_new,
  #teenagersHeaderClick_mobile .badge_new {
    background: #D7586B !important;
    border: none;
    box-sizing: border-box;
    transition: background 0.2s ease;
    border-radius: 999px;
    padding: 2px 6px;
    line-height: 1;
  }
  #teenagersHeaderClick:hover .badge_new,
  #teenagersHeaderClick.active_nav .badge_new,
  #teenagersHeaderClick_mobile:hover .badge_new,
  #teenagersHeaderClick_mobile.active_nav .badge_new {
    background: #803358 !important;
  }
  #teenagersHeaderClick .badge_new h6,
  #teenagersHeaderClick .badge_new h6:hover,
  #teenagersHeaderClick .badge_new_text,
  #teenagersHeaderClick .badge_new_text:hover,
  #teenagersHeaderClick_mobile .badge_new h6,
  #teenagersHeaderClick_mobile .badge_new h6:hover,
  #teenagersHeaderClick_mobile .badge_new_text,
  #teenagersHeaderClick_mobile .badge_new_text:hover {
    margin: 0;
    font-size: 6px;
    font-weight: 600;
    line-height: 1;
    color: #ffffff !important;
    -webkit-text-fill-color: #ffffff !important;
    text-decoration: none !important;
    white-space: nowrap;
  }
</style>
<?php endif; ?>
<div class="header_fixed header header_site_stack" style="justify-content: flex-start; display: flex;">
  <div class="header_site_top">
    <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 header_main_inner p0">

      <div class="col-lg-2 col-md-2 col-sm-4 col-xs-4 col-4 p0">
        <a class="" href="../index.php" aria-label="index">
          <img src="https://d1tenzemoxuh75.cloudfront.net/website/svgs/logo_new.svg" class="img-responsive" alt="logo">
        </a>
      </div>

      <div class="col-lg-10 col-md-10 col-sm-8 col-xs-8 col-8 p0 dflex_end">
        <nav id="navbar" class="navbar m0pxi">
          <button type="button" class="mobile-nav-toggle mobile-nav-hide mobile-nav-close d-none" aria-label="Close menu">
            <svg class="hw-ui-icon" xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/></svg>
          </button>
          <ul class="mobile-nav-list">
            <li><a href="../pages/about-us.php"  href="About us"  aria-label="About us"id="AboutUs" class="nav">About us</a></li>
            <li><a href="../blogs/blog-index.php" aria-label= "Blog" id="blogs" class="nav">Blog</a></li>
            <li><a id="pricing" class="nav"  aria-label=" Pricing" href="/pricing">Pricing</a></li>
            <li><a id="events" class="nav" aria-label=" Events" href="https://happierme.app/adults/events" target="_self" rel="noopener noreferrer">Events</a></li>
            <li><a id="loginClick" class="nav" aria-label="Login" href="../pages/splash-options.php">Login</a></li>
            <li class="header_nav_mobile_only">
              <a id="teenagersHeaderClick_mobile" class="nav<?php echo hw_nav_active_class('teenagersHeaderClick'); ?>" href="../pages/teenagers.php" aria-label="For Teenagers">For Teenagers</a>
            </li>
            <li class="header_nav_mobile_only"><a id="work_mobile" class="nav<?php echo hw_nav_active_class('work'); ?>" href="../pages/work.php " aria-label="Work ">For Work</a></li>
            <li class="header_nav_mobile_only"><a id="healthcare_mobile" class="nav<?php echo hw_nav_active_class('healthcare'); ?>" href="../pages/healthcare.php" aria-label="Healthcare">For Healthcare</a></li>
            <li class="header_nav_mobile_only"><a id="education_mobile" class="nav<?php echo hw_nav_active_class('education'); ?>" href="../pages/education.php" aria-label="Education">For Education</a></li>
          </ul>
          <div class="mobile-nav-social" aria-label="Social media">
            <a href="https://facebook.com/happiermeapp/"  aria-label="facebook"class="mobile-nav-social-link" target="_blank" rel="noopener noreferrer">
              <img src="https://d1tenzemoxuh75.cloudfront.net/assets/svgs/v1_3/web_facebook.svg" width="18" height="18" alt="facebook">
            </a>
            <a href="https://twitter.com/happiermeapp"  aria-label="twitter"class="mobile-nav-social-link" target="_blank" rel="noopener noreferrer">
              <img src="https://d1tenzemoxuh75.cloudfront.net/assets/svgs/v1_3/web_twitter.svg" width="18" height="18" alt="twitter">
            </a>
            <a href="https://www.instagram.com/happierme.app/" aria-label="instagram" class="mobile-nav-social-link" target="_blank" rel="noopener noreferrer">
              <img src="https://d1tenzemoxuh75.cloudfront.net/assets/svgs/v1_3/web_instagram.svg" width="18" height="18" alt="instagram">
            </a>
            <a href="https://www.linkedin.com/company/humanwisdom" aria-label="linkedin" class="mobile-nav-social-link" target="_blank" rel="noopener noreferrer">
              <img src="https://d1tenzemoxuh75.cloudfront.net/assets/svgs/v1_3/web_linkedin.svg" width="18" height="18" alt="linkedin">
            </a>
            <a href="https://www.youtube.com/channel/UCdNujB6X0slYKxLSdWuqCrA"  aria-label="youtube" class="mobile-nav-social-link" target="_blank" rel="noopener noreferrer">
              <img src="https://d1tenzemoxuh75.cloudfront.net/assets/svgs/v1_3/web_youtube.svg" width="18" height="18" alt="youtube">
            </a>
          </div>
        </nav>
        <style>
          a.no-underline-hover:hover {
            text-decoration: none !important;
          }
          /* Match work.php header CTA hover everywhere (overrides global a:hover / page CSS) */
          .header a#headerTryForFree.btn_tff,
          .header a#headerTryForFree.btn_tff:visited,
          .header a#headerTryForFree.btn_tff:focus {
            color: #fff !important;
            -webkit-text-fill-color: #fff !important;
            text-decoration: none !important;
            background: linear-gradient(180deg, #ed7d6f 0%, #d7586b 100%) !important;
          }
          .header a#headerTryForFree.btn_tff:hover,
          .header a#headerTryForFree.btn_tff:focus:hover,
          .header a#headerTryForFree.btn_tff:active {
            color: #fff !important;
            -webkit-text-fill-color: #fff !important;
            text-decoration: none !important;
            background: linear-gradient(180deg, #da7d71 0%, #bf5061 100%) !important;
          }
        </style>
        <a class="btn_tff btn_tff_tn btn_popup no-underline-hover" id="headerTryForFree" href="#downloadAppModal" aria-label="get the app" data-bs-toggle="modal" data-bs-target="#downloadAppModal" role="button">Get the app</a>
        <i class="mobile-nav-toggle mobile-nav-show bi bi-list" role="button" aria-label="Open menu" tabindex="0"></i>
      </div>

    </div>
  </div>

  <nav class="header_subnav" aria-label="HappierMe for">
    <div class="header_subnav_inner">
      <a id="teenagersHeaderClick" class="nav<?php echo hw_nav_active_class('teenagersHeaderClick'); ?>" href="../pages/teenagers.php" aria-label="For Teenagers, new">
        For Teenagers
        <span class="badge_new" aria-hidden="true">
          <span class=" nav badge_new_text mtb0px fs_6px fw_600 lh_130p fc_ffffff">NEW</span>
        </span>
      </a>
      <a id="work"  class="nav<?php echo hw_nav_active_class('work'); ?>"  href="../pages/work.php">For Work</a>
      <a id="healthcare"  class="nav<?php echo hw_nav_active_class('healthcare'); ?>" href="../pages/healthcare.php" aria-label="Healthcare">For Healthcare</a>
      <a id="education"   class="nav<?php echo hw_nav_active_class('education'); ?>" href="../pages/education.php" aria-lael="education">For Education</a>
    </div>
  </nav>
</div>
<!-- /header -->
<?php include __DIR__ . '/download-app-modal.php'; ?>
<script>
(function () {
  var headerEventMap = {
    headerTryForFree: 'Click_GetTheApp',
    AboutUs: 'Click_AboutUs',
    blogs: 'Click_Blog',
    pricing: 'Click_Pricing',
    events: 'Click_Events',
    loginClick: 'Click_Login',
    teenagersHeaderClick: 'Click_ForTeenagers',
    teenagersHeaderClick_mobile: 'Click_ForTeenagers',
    work: 'click_ForWork',
    work_mobile: 'click_ForWork',
    healthcare: 'Click_ForHealthcare',
    healthcare_mobile: 'Click_ForHealthcare',
    education: 'Click_Education',
    education_mobile: 'Click_Education'
  };
  document.addEventListener('click', function (e) {
    var el = e.target;
    while (el && el !== document) {
      if (el.id && Object.prototype.hasOwnProperty.call(headerEventMap, el.id)) {
        var ev = headerEventMap[el.id];
        if (typeof logevent === 'function') {
          logevent(ev, window.location.pathname || 'header');
        } else if (typeof gtag === 'function') {
          var evWeb = /_Web$/i.test(ev) ? ev : ev + '_Web';
          gtag('event', evWeb, { screen_name: window.location.pathname || 'header' });
        }
        break;
      }
      el = el.parentElement;
    }
  }, true);
})();
</script>
