export type FaqItem = { question: string; answer: string };

export const homeFaqItems: FaqItem[] = [
  {
    question: "Is my file uploaded?",
    answer:
      "No. The check runs in the browser on this device. The document is not sent to CheckForMe, and closing the tab drops it.",
  },
  {
    question: "What counts as hidden text?",
    answer:
      "Text a person does not see on the page, such as white letters on a white background, type smaller than 2 points, or characters that are not painted. The [full FAQ](/faq) lists each check.",
  },
  {
    question: "Which files work?",
    answer: "PDF, Word .docx, and text you paste. A Google Doc has to be downloaded first. The page does not open a link.",
  },
  {
    question: "Does a clean result mean the file is fine?",
    answer:
      "It means the hidden-text checks did not fire. It does not read words that were turned into a picture, and it does not know your course rules.",
  },
];

export const faqGroups: { heading: string; items: FaqItem[] }[] = [
  {
    heading: "Scanning",
    items: [
      {
        question: "What does the scan look for?",
        answer:
          "Warnings are white or near-white text on a light background, text smaller than 2 points, transparent text, text that is not painted, text off the page or covered by a shape, zero-width characters, bidirectional overrides, and text Word marked as hidden. Comments, image descriptions, form fields, tracked changes, and file details are shown so you can read them. A sentence you can already read is not scored for its wording.",
      },
      {
        question: "What does a clean result mean?",
        answer:
          "None of the hidden-text warnings fired. That is not a promise that a picture of text was read, and it is not a statement about your course or an employer’s rules. Notes can still be empty on a clean result.",
      },
      {
        question: "What does Found mean?",
        answer:
          "Found is a warning. The quote is text the scan treated as hidden, and it changes the result. Open the row and read the full sentence and the place it was stored.",
      },
      {
        question: "What does Shown mean?",
        answer:
          "Shown is a note. Comments, image descriptions, form fields, tracked changes, and file details use this label. They are listed so you can read them. They do not change the result.",
      },
    ],
  },
  {
    heading: "Results",
    items: [
      {
        question: "What does the score mean?",
        answer:
          "100 means no hidden-text warnings. Each warning lowers the score. Notes do not. The score is a reading aid on this page. It is not a grade and not a hiring rank.",
      },
      {
        question: "What does the cleaned copy leave out?",
        answer:
          "It drops text that is hidden on the page, including white, tiny, transparent, off-page, covered, and Word-hidden runs, and it strips invisible characters. Writing you can already read stays, so you can compare the two. The cleaned copy is for comparison on your device.",
      },
      {
        question: "How do I report a wrong result?",
        answer:
          "Use the [contact page](/contact) and quote the sentence the scan showed, plus the file type. Do not attach the assignment or the résumé. Say what you expected to see. That is enough to look at the check without sending the document.",
      },
      {
        question: "Will white text on a dark banner be flagged?",
        answer:
          "No. White letters on a dark background are not a warning. If a heading you can already see is quoted, the file may not have recorded that dark shape. Read the quote before you delete it.",
      },
    ],
  },
  {
    heading: "Privacy",
    items: [
      {
        question: "Do you upload my assignment?",
        answer:
          "No. PDF and DOCX bytes are read in the browser. CheckForMe has no accounts and does not keep a copy of the file. The [privacy policy](/privacy) covers site logs and ads, which do not include the document.",
      },
      {
        question: "Can ads see the file I scan?",
        answer:
          "No. The file never becomes part of a request. Ad providers may use cookies to choose ads, as the privacy policy explains, and they do not receive the assignment.",
      },
    ],
  },
  {
    heading: "Files",
    items: [
      {
        question: "Which files can I check?",
        answer:
          "PDF, Word .docx, and plain text you paste or upload. Older .doc files, slides, and spreadsheets need to be saved as PDF or DOCX first.",
      },
      {
        question: "Can I scan a Google Doc?",
        answer:
          "Not from a link. Download the Doc as PDF or DOCX, then drop that file here. The page does not fetch a Google, Canvas, or email link.",
      },
      {
        question: "Does it work on a phone?",
        answer:
          "Yes. The same page runs in a mobile browser. You can drop a file or paste text. A small screen still shows the quote, the place it was stored, and whether the row is a warning or a note.",
      },
    ],
  },
  {
    heading: "Modes",
    items: [
      {
        question: "How is the résumé checker different?",
        answer:
          "It is the same local scan, with white text, tiny text, and invisible characters listed first. Use it when the file is a résumé. Switching to it keeps the file in the tab. The homework check stays the default at the home page.",
      },
      {
        question: "How is the document checker different?",
        answer:
          "It lists file details and comments first, and those notes still do not change the result. Hidden text is reported the same way. Use it for a file that is neither homework nor a résumé.",
      },
    ],
  },
];

export const faqItems: FaqItem[] = faqGroups.flatMap((group) => group.items);
