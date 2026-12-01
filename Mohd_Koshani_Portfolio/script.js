document.getElementById("year").textContent = new Date().getFullYear();
const c = window.PORTFOLIO_CONFIG || {};
if (c.email && !c.email.includes("YOUR_EMAIL")) document.getElementById("email").href = "mailto:" + c.email;
if (c.linkedin && !c.linkedin.includes("YOUR-LINKEDIN")) document.getElementById("linkedin").href = c.linkedin;
if (c.github && !c.github.includes("YOUR-GITHUB")) document.getElementById("github").href = c.github;