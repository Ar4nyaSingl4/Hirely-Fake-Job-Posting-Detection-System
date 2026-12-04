console.log("Hirely content script loaded");


function getFirstText(selectors) {
  for (const selector of selectors) {
    const element = document.querySelector(selector);

    if (element) {
      const text = element.innerText?.trim();

      if (text) {
        return text;
      }
    }
  }

  return null;
}


// Find a short piece of visible text on the page.
// Useful for job portals that don't use standard h1/h2 tags.
function findShortText(textToFind) {
  const elements = document.querySelectorAll(
    "div, span, p, strong, b, a"
  );

  for (const element of elements) {
    const text = element.innerText?.trim();

    if (text === textToFind) {
      return text;
    }
  }

  return null;
}


function getJobPageContent() {

  let title = null;
  let company = null;


  // =====================================================
  // LINKEDIN
  // =====================================================

  if (window.location.hostname.includes("linkedin.com")) {
  title = getFirstText([
    "h1.job-details-jobs-unified-top-card__job-title",
    ".job-details-jobs-unified-top-card h1",
    ".jobs-unified-top-card h1",
    "main h1"
  ]);

  company = getFirstText([
    ".job-details-jobs-unified-top-card__company-name",
    ".job-details-jobs-unified-top-card__primary-description a",
    ".jobs-unified-top-card__company-name"
  ]);
  }


  // =====================================================
  // INDEED
  // =====================================================

  else if (window.location.hostname.includes("indeed.com")) {

    title = getFirstText([
      "h1.jobsearch-JobInfoHeader-title",
      "h1[data-testid='jobsearch-JobInfoHeader-title']"
    ]);

    company = getFirstText([
      "[data-testid='inlineHeader-companyName']",
      "[data-testid='inlineHeader-companyName'] a"
    ]);
  }


  // =====================================================
  // GENERIC JOB WEBSITES
  // =====================================================

  if (!title) {

    title = getFirstText([
      "[data-testid='job-title']",
      "[data-testid='jobTitle']",
      ".job-title",
      ".job-title h1",
      ".job-header h1",
      ".job-details h1",
      "[class*='job-title']",
      "[class*='jobTitle']"
    ]);
  }


  if (!company) {

    company = getFirstText([
      "[data-testid='company-name']",
      "[data-testid='companyName']",
      ".company-name",
      ".job-company",
      "[class*='company-name']",
      "[class*='companyName']"
    ]);
  }


  // =====================================================
  // CAMPUS / CUSTOM JOB PORTAL FALLBACK
  // =====================================================

  /*
   * Some college/campus portals don't use normal job-title
   * HTML tags. In that case we look for common job-title
   * text directly on the page.
   */

  if (!title && !window.location.hostname.includes("linkedin.com")) {

    const possibleTitles = [
      "Multiple Opportunities",
      "Software Engineer",
      "Software Developer",
      "Data Analyst",
      "Data Scientist",
      "Web Developer",
      "Backend Developer",
      "Frontend Developer",
      "Full Stack Developer",
      "Java Developer",
      "Python Developer",
      "Machine Learning Engineer",
      "AI Engineer"
    ];

    for (const possibleTitle of possibleTitles) {

      const foundTitle = findShortText(possibleTitle);

      if (foundTitle) {
        title = foundTitle;
        break;
      }
    }
  }


// =====================================================
// COMPANY FALLBACK
// =====================================================

if (!company) {

  const pageText = document.body?.innerText || "";

  const companyPatterns = [
    /Xcelore\s+Pvt\s+Ltd/i
  ];

  for (const pattern of companyPatterns) {

    const match = pageText.match(pattern);

    if (match) {
      company = match[0].trim();
      break;
    }
  }
}


  // =====================================================
  // FINAL FALLBACK
  // =====================================================

  if (!title || title.length > 200) {
    title = document.title;
  }


  // Remove common website suffixes

  title = title
    ?.replace(/\s*\|\s*LinkedIn.*$/i, "")
    ?.replace(/\s*-\s*LinkedIn.*$/i, "")
    ?.replace(/\s*\|\s*Indeed.*$/i, "")
    ?.trim();


  const pageText = document.body?.innerText || "";


  console.log("Hirely extracted title:", title);
  console.log("Hirely extracted company:", company);


  return {

    title: title || "Unknown Job",

    company: company || null,

    url: window.location.href,

    text: pageText

  };
}


// =====================================================
// LISTEN FOR REQUEST FROM EXTENSION
// =====================================================

chrome.runtime.onMessage.addListener(
  (message, sender, sendResponse) => {

    if (message.type === "GET_JOB_CONTENT") {

      const jobContent = getJobPageContent();

      sendResponse({
        success: true,
        data: jobContent
      });

    }

    return true;
  }
);