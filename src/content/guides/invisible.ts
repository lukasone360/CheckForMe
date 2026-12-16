import type { GuideContent } from "./types";

export const invisibleGuide: GuideContent = {
  href: "/invisible-character-detector",
  label: "Invisible characters",
  kicker: "Unicode",
  title: "Invisible character detector",
  description:
    "Paste text to find zero-width characters and bidirectional overrides with the same checks CheckForMe uses on PDF and DOCX files. Lookalike letters are not checked. The paste stays in your browser.",
  lede: "Some characters take no space or reverse the direction of the letters around them. They copy and paste with the words. A person sees a normal sentence. A program sees extra code points. The box on this page runs the same invisible-character checks as the file scanner. Nothing you paste is uploaded.",
  sections: [
    {
      heading: "Three tricks that survive a glance",
      paragraphs: [
        "Zero-width characters are Unicode code points that do not paint a glyph and do not take horizontal space. The ones this check cares about include the zero-width space (U+200B), the word joiner (U+2060), the byte-order mark (U+FEFF), and a set of invisible operators in the U+2060 block. Placed between the letters of a word, they leave the word looking unchanged while the raw string is different. Joiners used by emoji, and soft hyphens used to break lines, are not flagged, because they show up in ordinary files.",
        "Bidirectional overrides change display order. U+202E, the right-to-left override, makes the following characters display in reverse until a pop marker such as U+202C. The stored order and the visual order disagree. A filename trick made this famous. Inside a sentence it can show you one word and hand a program another. Embeddings in the U+202A–U+202D range are reported too. Isolates in U+2066–U+2069 are not, because word processors insert them in Hebrew, Arabic, and mixed-language text.",
        "Lookalike letters from another alphabet are not checked. Cyrillic “а” (U+0430) is not Latin “a” (U+0061), and a mixed Hebrew and English document can look like a pile of swapped letters to a script that only knows Latin. That check false-alarmed on real coursework, so it is gone. Read the words yourself if a letter looks odd. The scanner will not score it.",
      ],
    },
    {
      heading: "A worked example",
      paragraphs: [
        "Type, or rather paste, the sentence “The mitochondria is the powerhouse of the cell.” Now insert U+200B between “mito” and “chondria.” On screen you still read mitochondria. The detector’s quote shows the word with a marker where the invisible character sits, and it names the code point. That is the same marker the file scanner uses when a PDF or DOCX contains the character. The sample buttons under the box insert this sentence and a bidi example so you can see each hit without building the strings yourself.",
        "The bidi sample is “The formula reads ” plus U+202E, the letters s-e-c-r-e-t, U+202C, and “ on the board.” Depending on your browser, the word between the controls may display forwards, backwards, or with a odd gap. The stored text is what the check reports. Do not trust the visual order when an override is present. A Hebrew sentence with no override is ordinary text, and this box should stay quiet.",
        "In a real assignment these characters are rarely the whole trap. They are mixed into a sentence that is also white, or into a comment, or into an otherwise normal paragraph that a classmate forwarded. The file scanner runs these same functions on every run of text it extracts, including comments and properties. This page is the paste-sized version for a paragraph you can already see.",
      ],
    },
    {
      heading: "Use the box, then check the source",
      paragraphs: [
        "Paste is enough for a paragraph. A file can hide the same characters in places paste-from-the-page never copies. Use both when you have the original.",
      ],
      steps: [
        "Paste the suspicious paragraph into the box and run the check. Read each code point, not only the count.",
        "If the hit is inside a word, assume the string a program reads is not the string you see. The visualized line shows where.",
        "Try both samples once so you know what a zero-width space and a direction override look like in the results.",
        "For a PDF or DOCX, also use the file drop further down the page. Invisible characters in a comment or in white text will not be in your paste if you retyped the visible sentence.",
        "In a plain editor that can show special characters, turn that view on. Notepad and TextEdit usually will not show zero-width characters. The box above will.",
        "Do not “clean” a string by deleting characters you do not understand in a language you do not read. Direction marks exist for a reason. Look at the code point first.",
      ],
    },
    {
      heading: "Legitimate uses and false alarms",
      paragraphs: [
        "Zero-width joiners are part of how some emoji and some writing systems form a single glyph. U+200D is invisible, and it is not reported, because a festive emoji in a header is not hidden text. The same is true of the non-joiner and of soft hyphens that only exist to break a line. A zero-width space sitting inside an English word is a different character, and that one is reported.",
        "Direction marks are required for Arabic, Hebrew, and mixed-direction text to display correctly. Those marks are not warnings. An override wrapped around an English word in an otherwise left-to-right paragraph can show one order and store another. The check reports that override. It does not know the language of the course. You supply the context.",
        "People’s names and place names use the letters they use. Hebrew, Arabic, Cyrillic, and Greek text is ordinary writing. The scanner does not score lookalike letters, because that check false-alarmed on mixed-language documents. If a word looks odd, read it. The report will not invent a finding from the alphabet.",
      ],
    },
    {
      heading: "Limits",
      paragraphs: [
        "The box checks the characters in the paste. It does not OCR a picture, and it does not see a character you did not paste. It uses the same lists as the file scanner: a fixed set of zero-width spaces and bidi overrides. Direction marks, emoji joiners, and lookalike letters are not in that set. A novel invisible character outside the list can be missed. When that happens, the file scan can still catch the text if it is also white, tiny, or marked hidden. A PDF with a zero-width space and a bidirectional override is on the [examples page](/examples#zero-width).",
        "Finding an invisible character tells you the string is not as plain as it looks. It does not tell you the author’s motive, and it does not tell you to run the paragraph through a chatbot. Academic rules apply to the assignment either way. Use the result to see the code points, then read the visible question and follow the policy you were given.",
      ],
    },
  ],
  tool: "invisible-characters",
  faq: [
    {
      question: "Which invisible characters are detected?",
      answer:
        "Zero-width spaces and a few related format characters (including U+200B, U+2060, and U+FEFF), plus bidirectional overrides (including U+202E and U+202A through U+202D). Emoji joiners, Hebrew and Arabic direction marks, and lookalike letters are not included. The labels in the results use the same names as the file scanner.",
    },
    {
      question: "Does the paste leave my browser?",
      answer:
        "No. The check runs on this page, in the tab, using the same checks as a PDF or DOCX scan. Nothing you paste is uploaded. Closing the tab drops the text.",
    },
    {
      question: "Why wasn’t an emoji flagged?",
      answer:
        "Some emoji are several code points joined by U+200D, the zero-width joiner. That joiner is invisible, and it is not reported, because it is there to form the emoji. A zero-width space inside a word is a different character and is reported.",
    },
    {
      question: "A word I typed in Hebrew was not flagged. Is the tool broken?",
      answer:
        "No. Hebrew, Arabic, and other alphabets are ordinary text. Lookalike letters are not checked, because that test false-alarmed on mixed-language documents. Direction marks used by those languages are not warnings either.",
    },
    {
      question: "Can zero-width characters hide in a PDF if I only paste the visible words?",
      answer:
        "If you retype the words, you leave the invisible characters behind, and this box will correctly say the retyped sentence is clean. The PDF can still contain them. Drop the file in the scanner below to check the text layer, not your retyping.",
    },
    {
      question: "Will this help me sneak characters past a plagiarism checker?",
      answer:
        "No. The page exists so you can see characters that are already in a document you have. It is not a way to disguise an essay, evade a course policy, or tamper with a detector. If you found a surprise character, the honest use is to remove it from your own draft or to ask where it came from.",
    },
  ],
};
