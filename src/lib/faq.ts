export type FaqItem = { question: string; answer: string };

export const faqItems: FaqItem[] = [
  {
    question: "Do you upload my assignment?",
    answer:
      "No. The scan runs in your browser. The PDF or DOCX is read on your device and is not sent to a server, stored, or added to an account. CheckForMe does not have accounts.",
  },
  {
    question: "What is hidden text?",
    answer:
      "It is text stored in a file that a person skimming the page does not see. Common versions are white text on a white page, text smaller than 2 points, text placed off the page, invisible characters, and text Word marked as hidden. The scan quotes that text in full so you can read it yourself.",
  },
  {
    question: "Which files can I check?",
    answer:
      "PDF, Word .docx, and plain text you paste or upload. Older .doc files, slides, and spreadsheets need to be exported to PDF or DOCX first. Google Docs links are not fetched — download the file, then drop it here.",
  },
  {
    question: "Will this catch every trap?",
    answer:
      "No. It looks for text that is actually hidden: white or near-white text on a light background, text smaller than 2 points, transparent text, text that is not painted, text off the page or covered by a shape, invisible characters, and Word’s hidden formatting. It also shows comments and file details, without counting them against the result. It does not judge the wording of a sentence, and it does not read text that was flattened into a picture. A clean result means none of the hidden-text checks fired.",
  },
  {
    question: "What does the cleaned copy leave out?",
    answer:
      "It drops text that is hidden on the page (white, tiny, transparent, off the page, covered, or marked hidden in Word) and strips invisible characters. Ordinary visible writing stays, including sentences you can already read, so you can compare it with the original.",
  },
  {
    question: "Is CheckForMe free?",
    answer:
      "Yes. There is no sign-up. CheckForMe is free and supported by ads. The [privacy policy](/privacy) explains how those ads use cookies and how to opt out of personalized ads.",
  },
];
