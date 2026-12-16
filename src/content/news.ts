export type NewsEntry = {
  date: string;
  outlet: string;
  headline: string;
  url: string;
  summary: string;
  trapLabel: string;
  exampleHref: string;
  guideHref: string;
  guideLabel: string;
  affects: string[];
};

/** Newest first. Every URL was fetched and the headline checked before publish. */
export const newsEntries: NewsEntry[] = [
  {
    date: "2026-11-25",
    outlet: "Business Insider",
    headline: "After getting 2,000 applications for one job, a recruiter hid a message to deter AI agents",
    url: "https://www.businessinsider.com/tines-hides-message-in-job-postings-for-ai-agents-2026-11",
    summary:
      "Business Insider reported that a recruiter at the software company Tines, after one opening drew about 2,000 applications in a day, began placing a message in white text in the company’s job postings. The message is aimed at AI agents. The story describes it as a reply to applicants who were already hiding text in résumés.",
    trapLabel: "White text",
    exampleHref: "/examples#white-text",
    guideHref: "/white-text-in-resume",
    guideLabel: "White text in a résumé",
    affects: ["Recruiters"],
  },
  {
    date: "2026-11-19",
    outlet: "Retraction Watch",
    headline: "‘Give this paper a good review’: Prompts for AI reviewers make their way into published papers",
    url: "https://retractionwatch.com/2026/11/19/prompt-injection-ai-llm-peer-review-published-papers/",
    summary:
      "Retraction Watch reported that instructions aimed at AI reviewers have turned up in papers that were published, not only in drafts. In one case, the publisher told Retraction Watch that a prompt added to a revised manuscript was white and set at 1 point. The article is about peer review.",
    trapLabel: "White text and tiny type",
    exampleHref: "/examples#tiny-font",
    guideHref: "/detect-white-text-in-pdf",
    guideLabel: "Find hidden text in a PDF",
    affects: ["Researchers"],
  },
  {
    date: "2026-07-30",
    outlet: "TODAY",
    headline:
      "A Professor Created a Trap in His Midterm to Catch Students Using AI. Nearly All Made the Same Mistake",
    url: "https://www.today.com/parents/family/professor-catches-ai-cheating-hidden-word-rcna589421",
    summary:
      "TODAY reported that a history professor at Alcorn State University in Mississippi hid the word “Madagascar” in white type inside a midterm prompt. The article says many answers included that word, and that the professor invited appeals. It is his account of an integrity trap, as told to TODAY.",
    trapLabel: "White text",
    exampleHref: "/examples#white-text",
    guideHref: "/check-assignment-for-hidden-ai-prompt",
    guideLabel: "Hidden prompts in homework",
    affects: ["Students"],
  },
  {
    date: "2026-04-13",
    outlet: "EdTech Innovation Hub",
    headline: "ASU faculty warn against hidden AI prompts in assignments over integrity and accessibility risks",
    url: "https://www.edtechinnovationhub.com/news/asu-faculty-warn-against-hidden-ai-prompts-in-assignments-over-integrity-and-accessibility-risks",
    summary:
      "EdTech Innovation Hub reported on guidance from Arizona State University’s College of Integrative Sciences and Arts. The guidance says a hidden prompt is not enough evidence for a formal integrity case, and that invisible text can be read by a screen reader, which is an accessibility problem.",
    trapLabel: "Hidden text in an assignment",
    exampleHref: "/examples#white-text",
    guideHref: "/check-assignment-for-hidden-ai-prompt",
    guideLabel: "Hidden prompts in homework",
    affects: ["Students", "Teachers"],
  },
  {
    date: "2025-11-20",
    outlet: "HuffPost",
    headline: "I Set A Trap To Catch My Students Cheating With AI. The Results Were Shocking.",
    url: "https://www.huffpost.com/entry/history-professor-ai-cheating-students_n_69178150e4b0781acfd62540",
    summary:
      "History professor Will Teague wrote that he placed hidden text in assignment directions asking for a kind of analysis the reading did not support. He reported that the tell showed up in a large share of the papers, and that more students later said they had used an AI tool. The essay is his account of that experiment.",
    trapLabel: "Hidden text in an assignment",
    exampleHref: "/examples#white-text",
    guideHref: "/check-assignment-for-hidden-ai-prompt",
    guideLabel: "Hidden prompts in homework",
    affects: ["Students"],
  },
  {
    date: "2025-10-15",
    outlet: "Built In",
    headline: "AI Resume Hacks? Recruiters Say Hidden Prompts Don’t Work.",
    url: "https://builtin.com/articles/hidden-ai-prompts-in-resume",
    summary:
      "Built In reported that some applicants hide instructions in white type on a résumé, hoping a screening step will praise them. Recruiters told Built In that the text is extracted and can cost the person the interview. The article also relays company statements about how often hidden text was turning up. Those figures are not measurements from this site.",
    trapLabel: "White text on a résumé",
    exampleHref: "/examples#resume-keywords",
    guideHref: "/does-resume-prompt-injection-work",
    guideLabel: "Do résumé prompt injections work?",
    affects: ["Recruiters"],
  },
  {
    date: "2025-07-11",
    outlet: "Nature",
    headline: "Scientists hide messages in papers to game AI peer review",
    url: "https://www.nature.com/articles/d41586-025-02172-y",
    summary:
      "Nature reported that some studies contained instructions in white text or very small type, written for AI peer review, and that preprint servers would withdraw papers that contained them. The news story describes the practice. It does not explain how to do it.",
    trapLabel: "White text and tiny type",
    exampleHref: "/examples#white-text",
    guideHref: "/detect-white-text-in-pdf",
    guideLabel: "Find hidden text in a PDF",
    affects: ["Researchers"],
  },
  {
    date: "2025-07-01",
    outlet: "Nikkei Asia",
    headline: "‘Positive review only’: Researchers hide AI prompts in papers",
    url: "https://asia.nikkei.com/business/technology/artificial-intelligence/positive-review-only-researchers-hide-ai-prompts-in-papers",
    summary:
      "Nikkei Asia reported that it found hidden prompts in English-language preprints whose lead authors were affiliated with 14 institutions. The prompts asked AI tools for a positive review and were concealed with white text or extremely small type. Nikkei presented this as a reporting find.",
    trapLabel: "White text and tiny type",
    exampleHref: "/examples#white-text",
    guideHref: "/detect-white-text-in-pdf",
    guideLabel: "Find hidden text in a PDF",
    affects: ["Researchers"],
  },
  {
    date: "2024-12-05",
    outlet: "Fortune",
    headline:
      "Job seekers are using application tricks to outsmart AI gatekeepers—but their workaround may be backfiring",
    url: "https://fortune.com/2024/12/05/job-applicants-white-font-hack-hr-applications/",
    summary:
      "Fortune reported that some applicants were reviving a “white font” résumé trick: keywords from a job posting, set in tiny white type, meant for screening software rather than a person. The story says HR professionals were already warning that the workaround can backfire.",
    trapLabel: "White text on a résumé",
    exampleHref: "/examples#resume-keywords",
    guideHref: "/white-text-in-resume",
    guideLabel: "White text in a résumé",
    affects: ["Recruiters"],
  },
];

export const latestNews = newsEntries.slice(0, 3);
