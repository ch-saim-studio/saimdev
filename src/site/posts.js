export const DATE = '2026-12-31'
export const DATE_TEXT = '31 December 2026'
export const POSTS = [
{ slug: 'professional-website-every-device', category: 'Web Development',
title: 'How to Build a Website That Looks Professional and Works on Every Device',
description: 'Six practical steps for a clear, fast website that works well on phones, tablets and desktops.',
intro: 'A professional website is more than an attractive design. It should communicate clearly, load efficiently and provide a consistent experience across different screen sizes.',
sections: [
['Start with a clear purpose', 'Before choosing colours or writing code, finish this sentence: a visitor should be able to ___. It might be to read your work, book a table or send a message. That one answer decides what goes at the top of the page and what can be left out.', 'List the few things your visitor needs in order to act. If a section helps none of them, it is probably decoration.'],
['Build a strong visual hierarchy', 'People scan before they read. Make the most important thing the easiest to see, using size, weight, contrast and space. A page usually needs one main heading, a few section headings and comfortable body text.', 'A quick test is to blur your eyes or shrink the page. If everything looks equally loud, nothing stands out.'],
['Use consistent typography and colors', 'Two typefaces are plenty: one with character for headings and one that stays readable in long paragraphs. Pick a background, a text colour and a single accent, then give the accent a job, such as marking links and buttons.', 'Store these values as CSS variables so a change happens in one place. Check that text contrasts enough with its background, especially small grey text.'],
['Make the layout responsive', 'Design for a narrow screen as seriously as a wide one. Let columns stack, use flexible units, and set maximum widths so lines of text never stretch across a large monitor. CSS Grid, Flexbox and functions such as clamp() cover most needs without many breakpoints.', 'Touch screens have no hover, so anything important must also work with a tap.'],
['Optimize images and performance', 'Images are often the heaviest part of a page. Resize them to the size they will be shown, use a modern format such as WebP, and load images further down the page only when needed. Give each one a width and height so the layout does not jump.', 'Be careful with large libraries and effects. Add them when they help the visitor, and load them only where they are used.'],
['Test navigation and usability', 'Click every link and button. Move through the page using only the keyboard, and check that you can see where the focus is. Try it on a real phone on a slow connection, because a desktop browser hides many problems.', 'Then ask someone else to complete the main task without help. Where they hesitate is where to improve.'],
],
conclusion: 'A successful website combines thoughtful design, reliable functionality and a smooth user experience. None of these is finished in one pass, so keep testing and refining.' },
{ slug: 'learning-python-to-exploring-ai', category: 'Programming',
title: 'My Journey from Learning Python to Exploring AI',
description: 'From variables and loops to small projects, web development and first questions about AI.',
intro: 'Learning programming starts with curiosity. Python is a great language for understanding programming fundamentals and gradually exploring more advanced technologies.',
sections: [
['Why I started learning Python', 'I was curious about how software works and wanted to make things rather than only use them. Python is a friendly place to begin because its code reads almost like plain instructions, so attention can go to the idea instead of the punctuation.', 'It is also useful well beyond the first lessons, from automating small tasks to working with data.'],
['Understanding variables, loops and functions', 'A variable gives a value a name. A loop repeats work so you do not have to. A function packages a task so you can use it again. These three ideas appear in almost every language.', 'For example, a list of marks can live in a variable, a loop can add them up, and a function can return the average. Writing it yourself teaches more than reading it.'],
['Building small projects to practise', 'Exercises explain one idea at a time, while projects force you to combine them. A calculator, a quiz or a to-do list is enough to raise real questions: what if the input is empty, or not a number?', 'Keep projects small enough to finish. A finished simple program teaches more than an abandoned ambitious one.'],
['Exploring web development and other languages', 'The web lets you share what you make with a link. HTML gives a page structure, CSS gives it style and JavaScript makes it interactive. I have also worked with TypeScript, C++ and C#.', 'A new language is easier once the basic ideas are familiar, because much of the work is learning a different way to express them.'],
['Understanding what artificial intelligence is', 'Artificial intelligence is a broad name for software that performs tasks we associate with human judgement. Machine learning, one part of it, finds patterns in examples instead of following only hand-written rules.', 'These systems can be very capable and still be confidently wrong, so their output needs checking.'],
['Why consistent learning matters', 'Short, regular practice beats an occasional long session, because ideas stay fresh. When something breaks, read the error message, change one thing and try again.', 'Writing down what you learned, even a few lines, shows progress that is otherwise easy to miss.'],
],
conclusion: 'Programming is a continuous learning process. Every small project provides an opportunity to improve.' },
{ slug: 'how-ai-is-changing-web-development', category: 'Artificial Intelligence',
title: 'How AI Is Changing the Future of Web Development',
description: 'Where AI helps web developers, where it falls short and how to use it responsibly.',
intro: 'Artificial intelligence is creating new possibilities for web developers. It can help with research, development workflows, debugging and building smarter digital experiences.',
sections: [
['AI-assisted coding', 'AI tools can suggest the next lines, draft a component or explain unfamiliar code. They are most helpful when the request is specific: say what you are building, the constraints and what a correct result looks like.', 'Treat the answer as a draft from a fast helper. Read it, run it and change it until you understand it.'],
['Faster debugging and problem-solving', 'Pasting an error message along with the relevant code often produces a useful list of likely causes. That shortens the search, especially for a mistake you have not seen before.', 'A suggestion is a hypothesis. Confirm it by reproducing the problem, applying one fix and testing again. Never paste passwords or private keys into a tool.'],
['AI-powered website features', 'Websites can use AI to search by meaning, summarise long pages, translate content or sort incoming messages. Start with the user’s problem, and add AI only if a simpler method falls short.', 'Keep secret API keys on a server, never in browser code, and plan for slow responses and failures.'],
['Chatbots and intelligent user experiences', 'A good chatbot has a narrow, clear job. It should say what it can help with, admit when it does not know and offer a way to reach a person.', 'Show progress while it works, and support the languages your visitors actually use.'],
['Why developers still need programming fundamentals', 'Generated code can look right and still be insecure, slow or wrong in unusual cases. Knowing how data, the browser and servers behave is what lets you notice.', 'Fundamentals also help you ask better questions, because you can name the problem precisely.'],
['The importance of responsible AI use', 'Tell users when they are talking to AI. Collect only the data you need, check output that could affect people and watch for unfair results.', 'Respect licences and other people’s work, and remember that you are responsible for what you publish.'],
],
conclusion: 'AI is a powerful development tool, but creativity, problem-solving and technical understanding remain essential.' },
]
export const minutes = (p) => Math.ceil([p.intro, p.conclusion, ...p.sections.flat()].join(' ').split(/\s+/).length / 200)
