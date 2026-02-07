// for scrollll
const aboutBtn = document.querySelector(".btn-about");
const skillsBtn = document.querySelector(".btn-skills")
const homeBtn = document.querySelector(".btn-home")
const aboutSection = document.querySelector(".about-me");
const skillsSection = document.querySelector(".skills");
const headerSection = document.querySelector(".header-section");

homeBtn.addEventListener("click", (e) => {
  e.preventDefault(); 
  headerSection.scrollIntoView({ behavior: "smooth" });
});

aboutBtn.addEventListener("click", (e) => {
  e.preventDefault(); 
  aboutSection.scrollIntoView({ behavior: "smooth" });
});

skillsBtn.addEventListener("click", (e) => {
  e.preventDefault();
  skillsSection.scrollIntoView({ behavior: "smooth" });
});




//for active btn
const navButtons = document.querySelectorAll(".nav-bar ul li a");
const sections = document.querySelectorAll("section");

navButtons.forEach(button => {
  button.addEventListener("click", e => {
    e.preventDefault();

    navButtons.forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    // Scroll to section
    let sectionClass = "";

    if(button.classList.contains("btn-home")) sectionClass = "home";
    else if(button.classList.contains("btn-about")) sectionClass = "about-me"; // keep your class
    else if(button.classList.contains("btn-skills")) sectionClass = "skills";
    else if(button.classList.contains("btn-experience")) sectionClass = "experience";

    const section = document.querySelector("." + sectionClass);
    section.scrollIntoView({ behavior: "smooth" });
  });
});


window.addEventListener("scroll", () => {
  let currentSection = "home"; 

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 70; 
    if (scrollY >= sectionTop) {
      currentSection = section.className.split(' ')[0];
    }
  });

  navButtons.forEach(button => {
    button.classList.remove("active");
    if (
      (button.classList.contains("btn-home") && currentSection === "home") ||
      (button.classList.contains("btn-about") && currentSection === "about-me") ||
      (button.classList.contains("btn-skills") && currentSection === "skills") ||
      (button.classList.contains("btn-experience") && currentSection === "experience")
    ) {
      button.classList.add("active");
    }
  });
});
