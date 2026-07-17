// =========================================================
// The Quiet Edge — landing page behavior
// =========================================================

// ---- Buy button link -------------------------------------------------
// Every buy button points here. Change this one line to update them all.
const CHECKOUT_URL = "https://pay.hotmart.com/U106778640U";

document.querySelectorAll("[data-buy]").forEach((btn) => {
  btn.setAttribute("href", CHECKOUT_URL);
});

// ---- Header hairline + mobile dock on scroll -------------------------
const head = document.getElementById("head");
const dock = document.getElementById("dock");

const onScroll = () => {
  const y = window.scrollY;
  head.classList.toggle("scrolled", y > 10);
  if (dock) dock.classList.toggle("show", y > 640);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---- Reveal on scroll ------------------------------------------------
const revealEls = document.querySelectorAll(
  ".tri-item, .ticket, .rating-line, .pullquote p, .cover"
);
revealEls.forEach((el) => el.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}
