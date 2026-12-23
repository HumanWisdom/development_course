//const url = "https://happierme.app";
//const url ="https://staging.happierme.app"

$(".owl_container:not(.owl_testimonials) .owl-carousel").owlCarousel({
    stagePadding: 50,
    loop: !1,
    margin: 40,
    nav: !0,
    autoWidth: !0,
    dots: !1,
    navText: ['<i class="bi bi-chevron-left"></i>',
        '<i class="bi bi-chevron-right"></i>'
    ],
    navContainer: ".owl_container:not(.owl_testimonials) .owl-nav",
    responsive: { 0: { items: 1 }, 600: { items: 3 }, 1e3: { items: 3 } },
}),
    $(".owl_coach .owl-carousel").owlCarousel({
        stagePadding: 50,
        loop: !1,
        margin: 40,
        nav: !0,
        autoWidth: !0,
        dots: !1,
        navText: ['<span class="bi bi-chevron-left"></span>', '<span class="bi bi-chevron-right"></span>'],
        navContainer: ".owl_coach .owl-nav",
        responsive: { 0: { items: 1 }, 600: { items: 3 }, 1e3: { items: 3 } },
    }),
 $(".owl_blog .owl-carousel").owlCarousel({
        stagePadding: 50,
        loop: !1,
        margin: 40,
        nav: !0,
        autoWidth: !0,
        dots: !1,
        navText: ['<span class="bi bi-chevron-left"></span>', '<span class="bi bi-chevron-right"></span>'],
        navContainer: ".owl_blog .owl-nav",
        responsive: { 0: { items: 1 }, 600: { items: 3 }, 1e3: { items: 3 } },
    }),
    $(window).resize(function () {
        window.matchMedia("(max-width: 768px)").matches, $(".btn_tff").not("#headerTryForFree").not(".hc-hero-btn").not(".edu-hero-btn").not(".work-hero-btn").not("[href*='organisation-choose']").attr("href", "../pages/splash-options.php");
    }),
    $(window).resize(),
    $(window).resize(function () {
        window.matchMedia("(max-width: 768px)").matches ? 
       //  (logevent("click_free_trial_menu_web", "index.php") 
          $(".btn_tff_tn").not("#headerTryForFree").attr("href", "https://onelink.to/hsnt8b")   :  
          // (logevent("click_free_trial_menu_web", "index.php") 
           $(".btn_tff_tn").not("#headerTryForFree").attr("href", "../pages/splash-options.php");
    }),
    $(window).resize(),
    $(window).resize(function () {
        var isMobile = window.matchMedia("(max-width: 768px)").matches;
        var storeUrl = "https://onelink.to/hsnt8b";
        var host = window.location.hostname;
        var isLocal = host === "localhost" || host === "127.0.0.1" || host === "[::1]";
        var splashUrl = isLocal ? "/pages/splash-options.php" : "https://happierme.app/pages/splash-options.php";
        var ollyChatUrl = "https://happierme.app/adults/chat-bot";
        $("#transformDownloadApp").attr("href", isMobile ? storeUrl : splashUrl);
        $("#OllyChatBtn").attr("href", ollyChatUrl);
    }),
    $(window).resize(),
    $(".search-button").click(function () {
        $(".search-button").toggleClass("cp_absolute"), $(".fc_web_search").focus();
    }),
    jQuery(function (n) {
        var o = window.location.href;
        n("li a").each(function () {
            this.href === o && n(this).addClass("active_nav");
        });
    }),
    $(document).ready(function () {
        $(".blog_links a").click(function () {
            $(".blog_main a").css({ color: "black" });
        });
    });
const btnColor = document.querySelector(".teens");
btnColor && btnColor.addEventListener("click", changeBtnColor);
const badge_new = document.querySelector(".badge_new");
if (badge_new) {
}
