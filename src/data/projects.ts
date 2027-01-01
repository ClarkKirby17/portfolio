// Your projects, in the order they show. Copy a block to add one: its card, page and links are made for you.
// `pic` is a file name in src/assets/projects/<slug>/. Leave anything out that isn't true or isn't ready.

export type Kind = 'AR' | 'Web' | 'Mobile';
/** `low` shows the bottom of a phone screen instead of the top. */
export interface Pic { file?: string; alt: string; low?: boolean }
export interface Step { title: string; text: string; pic: Pic }

export interface Project {
  slug: string;
  name: string;
  category: string;
  kinds: Kind[];
  year: string;
  line: string;
  /** Awards this project won. They show on its card and at the top of its page. */
  awards?: string[];
  /** Another name people will see for it. */
  alsoCalled?: string;
  cover: Pic;
  /** Shown under the slider. */
  coverNote?: string;
  stack: string[];
  links: { live?: string; github?: string; download?: string };
  /** If people can't simply open and use it, say how it works here. */
  access?: string;
  who: string;
  overview: string;
  problem: string;
  solution: string;
  features: { title: string; text: string; pic: Pic }[];
  /** One walkthrough, or one for each kind of user. */
  walkthrough: { role?: string; steps: Step[] }[];
  tech: { title: string; text: string }[];
  /** A small diagram: boxes from left to right. */
  flow?: { name: string; text: string }[];
  challenges: { title: string; what: string; why: string; how: string; learned?: string }[];
  /** Your title on the project, and what you did. */
  role: { title: string; text: string };
  /** Every page of the app, in order. The first one is the main picture. These fill the slider at the top. */
  gallery: { file: string; label: string }[];
  lessons: string[];
}

export const projects: Project[] = [
  {
    slug: 'ar-philippine-history',
    name: 'AR Philippine History',
    category: 'AR and mobile app',
    kinds: ['AR', 'Mobile'],
    year: '2026',
    line: 'Point your phone at a card and watch a hero from Philippine history stand up to tell his own story.',
    awards: ['Best in IT Capstone', 'Best in Augmented Reality'],
    alsoCalled: 'Inside the app, it’s called Philippine History Explorer.',
    cover: { file: '00-cover.webp', alt: 'Title art for Philippine History Explorer: a sailboat crossing an old map between islands' },
    coverNote: 'Screens from the app running in Unity with a simulated camera, so the background is plain. On a phone, you see the real table.',
    stack: ['Unity', 'C#', 'Vuforia', 'Android'],
    links: {},
    access: 'The app needs an Android phone and a printed scan card, so here is how it works in pictures.',
    who: 'Grade 5 and 6 pupils at OLFU Valenzuela, and the teachers who teach them Philippine history.',
    overview: 'AR Philippine History is an Android app that tells eleven stories, from Lapu-Lapu’s stand in 1521 to the Philippine–American War. In each one, a printed card brings a 3D hero to life, and a short quiz follows. We built it as our capstone project, and it works without internet.',
    problem: 'History can feel far away when you only meet it on a page. Grade 5 and 6 pupils read the names, dates and battles, but it’s hard to picture the people behind them. Digital lessons could help, yet many of them need an internet connection that not every classroom has.',
    solution: 'We gave the heroes a place on the pupil’s own desk. The phone recognizes a printed card, and the hero appears on top of it, moving and speaking as he tells his story. Pupils can walk around him, listen, and then test what they remember. Everything is stored in the app, so the lesson never depends on a signal.',
    features: [
      { title: 'Heroes that stand on the card', text: 'Each printed card calls up its own hero, who stands on it as if he were really there. Pupils can walk around him and see him from every side.', pic: { file: '05-ar-scene.webp', alt: 'Lapu-Lapu talking on his beach in the AR scene' } },
      { title: 'A timeline of eleven stories', text: 'The stories follow three eras, from the Spanish arrival to the Philippine–American War. Each one opens with a short introduction to the hero and a fun fact to remember him by.', pic: { file: '02-timeline.webp', alt: 'The story timeline' } },
      { title: 'A quiz and stars after every story', text: 'Every story can earn three stars: one for starting it, one for listening to the end, and one for answering at least two of the three questions correctly.', pic: { file: '07-answer.webp', alt: 'A correct answer in the quiz', low: true } },
    ],
    walkthrough: [{ steps: [
      { title: 'Pick a story', text: 'Tap Start Adventure and choose one from the timeline.', pic: { file: '02-timeline.webp', alt: 'The story timeline' } },
      { title: 'Read the story card', text: 'See who the hero is, a fun fact, and how to earn three stars. Then tap Open AR Camera.', pic: { file: '03-story-card.webp', alt: 'Lapu-Lapu’s story card' } },
      { title: 'Get the scan card ready', text: 'Put the story’s printed card on a table.', pic: { file: '08-scan-card.webp', alt: 'The Lapu-Lapu scan card on a table' } },
      { title: 'Point the phone at the card', text: 'Tap START. The hero stands up and tells the story.', pic: { file: '05-ar-scene.webp', alt: 'Lapu-Lapu standing on the card in the app' } },
      { title: 'Take the quiz', text: 'Answer three questions and collect your stars.', pic: { file: '06-quiz.webp', alt: 'A quiz question about Lapu-Lapu' } },
    ] }],
    tech: [
      { title: 'AR', text: 'Vuforia image targets recognize the printed cards. Each target holds its own model, voice and background.' },
      { title: 'App structure', text: 'Unity scenes written in C#. Home, loading and each of the eleven stories are separate scenes.' },
      { title: 'Voice and movement', text: 'A sync script moves every character by the time of the voice recording, so they stay together even when a phone slows down.' },
      { title: 'Data', text: 'Stories, fun facts and quiz questions are inside the app. Progress is saved on the phone. There is no server and no login.' },
    ],
    flow: [{ name: 'Printed card', text: 'Seen by the camera' }, { name: 'Vuforia', text: 'Recognizes which card it is' }, { name: 'Story scene', text: 'Hero, voice and background' }, { name: 'Quiz', text: 'Three questions, then stars' }],
    challenges: [
      { title: 'The AR scene became too heavy', what: 'At first, all eleven stories lived in one AR scene, and the app began to lag.', why: 'The phone had to load every hero, texture and sound at once, even when a pupil wanted to see only one story.', how: 'We gave each story a scene of its own. Pupils now choose a story first, so the phone loads only what that story needs.', learned: 'Load only what the person needs right now. It matters more on a phone than on my laptop.' },
      { title: 'Keeping the heroes in step with their voices', what: 'A hero’s movements could slowly drift away from his voice, which broke the feeling that he was really speaking.', why: 'Phones slow down when they’re busy, and the camera can lose sight of the card in the middle of a sentence.', how: 'The animations now follow the clock of the voice recording, so the hero always moves at the right moment, even after a pause.', learned: 'When two things have to stay together, let one of them lead.' },
    ],
    role: { title: 'System developer', text: 'I developed the app in Unity with C#. I worked on the story timeline, the AR scene for each hero, the timing between the voices and the animations, and the quiz.' },
    gallery: [
      { file: '01-home.webp', label: 'Home' },
      { file: '02-timeline.webp', label: 'The story timeline' },
      { file: '03-story-card.webp', label: 'Story card' },
      { file: '04-loading.webp', label: 'Loading a story' },
      { file: '05-ar-scene.webp', label: 'The hero in AR' },
      { file: '06-quiz.webp', label: 'Quiz' },
      { file: '07-answer.webp', label: 'A correct answer' },
      { file: '08-scan-card.webp', label: 'The scan card' },
    ],
    lessons: ['I learned to keep scenes small from the start, because splitting a large one later takes far more work.', 'Children need to know what to do without being told, so every story shows its goal before the camera opens.'],
  },
  {
    slug: 'netquest',
    name: 'NetQuest',
    category: 'Web platform',
    kinds: ['Web'],
    year: '2026',
    line: 'An online networking course where every module ends in a game you have to beat.',
    cover: { file: '01-landing-page.png', alt: 'NetQuest landing page' },
    stack: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'PostgreSQL', 'Supabase', 'Drizzle', 'Phaser', 'Auth.js'],
    links: { live: 'https://netquest-flame.vercel.app/', github: 'https://github.com/ClarkKirby17/netquest' },
    access: 'Anyone can open the website. The lessons need an account that an instructor approves.',
    who: 'Students taking a networking course, and the instructors who teach them.',
    overview: 'NetQuest is a web platform that turns a networking course into a journey. Students read through a module, then play a game that puts the lesson to use, and passing it opens the next one. Instructors approve their own students and can follow each one’s progress.',
    problem: 'Networks are invisible, which makes them hard to learn from text alone. A student can memorize what a router does and still not know what to do with one. For instructors, it’s just as hard to tell who is falling behind until the exam results come in.',
    solution: 'NetQuest lets students practice what they read. They route packets, defend a firewall and configure a router inside a game, and they move forward only when they’ve understood the lesson. Because every result is saved, instructors can see where a student is stuck while there’s still time to help.',
    features: [
      { title: 'Games that check the lesson', text: 'Students route a packet, defend a firewall or set up a router from a command line. The questions are part of the game, and the result decides whether the next module opens.', pic: { file: '05-router-racing.webp', alt: 'Router Racing, with a question about routers and the answers on signs in the road' } },
      { title: 'Modules that open in order', text: 'Each module builds on the one before it, so students take them in order. The server decides which lessons are open, and guessing a link won’t get anyone past it.', pic: { file: '04-modules.png', alt: 'The Modules page, with the next modules locked' } },
      { title: 'A portal for each role', text: 'Students, instructors and admins each see the pages made for them, and instructors get reports that show how their class is doing.', pic: { file: '03-waiting-for-approval.png', alt: 'The page a student sees while waiting for approval' } },
    ],
    walkthrough: [
      { steps: [
        { title: 'Register', text: 'Choose your course and section, then enter the code sent to your email.', pic: { file: '01-landing-page.png', alt: 'NetQuest landing page' } },
        { title: 'Wait for approval', text: 'Your instructor approves you, and you’re in.', pic: { file: '03-waiting-for-approval.png', alt: 'The page a student sees while waiting for approval' } },
        { title: 'Read the lessons', text: 'Go through the module one page at a time.', pic: { file: '04-modules.png', alt: 'The Modules page, with the next modules locked' } },
        { title: 'Pass the game', text: 'Finish the module’s game to open the next one.', pic: { file: '06-firewall-defense.webp', alt: 'Firewall Defense, with traffic moving along four lanes toward the firewall' } },
      ] },
    ],
    tech: [
      { title: 'Front end', text: 'Next.js and React with TypeScript and Tailwind CSS. The games run in Phaser, and the questions are React panels on top of the game.' },
      { title: 'Back end', text: 'Next.js server actions. The browser says which choice the player picked, and the server works out the score.' },
      { title: 'Database', text: 'PostgreSQL on Supabase, used through Drizzle. One users table has a role for each person, and sections belong to a course.' },
      { title: 'Login and access', text: 'Auth.js sessions, bcrypt passwords and email codes. Roles are checked before a page opens and again inside every action.' },
      { title: 'Testing and hosting', text: 'Vitest checks the grading and lesson rules. The site runs on Vercel.' },
    ],
    flow: [{ name: 'Phaser game', text: 'The player reaches a question' }, { name: 'React panel', text: 'Shows it and sends the choice' }, { name: 'Server', text: 'Grades it and saves the result' }, { name: 'PostgreSQL', text: 'Scores, progress and unlocks' }],
    challenges: [
      { title: 'Keeping scores honest', what: 'The games run in the browser, and anything in a browser can be changed by the person using it.', why: 'If the browser reported the score, a student could send a perfect one without ever playing.', how: 'The browser sends only the choices the player made, and the server grades them using its own copy of the questions.', learned: 'Never trust a result that comes from the browser.' },
      { title: 'Four kinds of users', what: 'The first version stored every role in a separate table.', why: 'That meant logging in and checking access had to be written, and fixed, four different ways.', how: 'The second version keeps everyone in one users table with a role, so there is one login and one access check for the whole site.', learned: 'A simple database makes everything built on top of it simpler.' },
    ],
    role: { title: 'Developer', text: 'I worked on both the front end and the back end. I designed the database, developed games in Phaser, and put the site online with Vercel.' },
    gallery: [{ file: '01-landing-page.png', label: 'Landing page' }, { file: '03-waiting-for-approval.png', label: 'Waiting for approval' }, { file: '04-modules.png', label: 'Modules' }, { file: '02-game-list.png', label: 'The games' }, { file: '05-router-racing.webp', label: 'Playing Router Racing' }, { file: '06-firewall-defense.webp', label: 'Playing Firewall Defense' }],
    lessons: ['A good game can show whether a student understood the lesson, not only whether they memorized it.', 'Hiding a button isn’t security. The server has to check who is asking every single time.'],
  },
  {
    slug: 'kiri',
    name: 'Kiri',
    category: 'Mobile app',
    kinds: ['Mobile'],
    year: '2026',
    line: 'An offline planner with an alarm that makes sure you keep your promises to yourself.',
    cover: { file: '00-cover.webp', alt: 'Title art for Kiri: a smiling popsicle waving on a pink polka dot background' },
    stack: ['TypeScript', 'React', 'Capacitor', 'Tailwind CSS', 'SQLite', 'Java'],
    links: {},
    access: 'Kiri is installed from a file and isn’t in the Play Store, so here is how it works in pictures.',
    who: 'Anyone who wants their plans on their own phone, with no account and no cloud.',
    overview: 'Kiri is an Android planner that brings your plans, tasks, notes and habits together in one place. At its center is the Commitment Alarm, which rings for the things you promised yourself and waits for you to answer.',
    problem: 'Reminders are easy to ignore. One swipe and they’re gone, along with the plan you meant to keep. Many planner apps also ask you to create an account and store your days on someone else’s server.',
    solution: 'Kiri makes a promise harder to break. Its alarm keeps ringing until you respond, and it shows you a message you wrote to yourself when you made the plan. All of it stays on your phone, with no account to create and nothing sent online.',
    features: [
      { title: 'An alarm you have to answer', text: 'To stop it, you hold a button, tap stickers in the right order or scan a code. Swipe the notification away, and it simply comes back.', pic: { file: '04-alarm.png', alt: 'Kiri’s alarm screen' } },
      { title: 'Photocards for finishing things', text: 'Every plan you finish flips over a photocard, and the cards slowly grow into a collection of the promises you kept.', pic: { file: '14-collection.png', alt: 'Card collection in Kiri' } },
      { title: 'Themes made from your own picture', text: 'Choose a picture you love, and Kiri picks out its colors and uses them across the whole app.', pic: { file: '15-make-a-theme.png', alt: 'Making a theme in Kiri' } },
    ],
    walkthrough: [{ steps: [
      { title: 'See your day', text: 'Home shows today’s plans, tasks and habits.', pic: { file: '01-home.png', alt: 'Kiri home screen' } },
      { title: 'Tap the plus button', text: 'Choose what to add: a plan, task, note, habit, countdown or focus session.', pic: { file: '02-add-menu.png', alt: 'The Add menu in Kiri' } },
      { title: 'Make a plan', text: 'Set the time, turn on the alarm, and write a line to your future self.', pic: { file: '03-new-plan.png', alt: 'The new plan page in Kiri' } },
      { title: 'Answer the alarm', text: 'When it rings, hold the button until it stops.', pic: { file: '04-alarm.png', alt: 'Kiri’s alarm screen' } },
      { title: 'Collect the card', text: 'Finish the plan, and its card joins your collection.', pic: { file: '14-collection.png', alt: 'Card collection in Kiri' } },
    ] }],
    tech: [
      { title: 'App', text: 'React and TypeScript, packaged for Android with Capacitor.' },
      { title: 'Database', text: 'SQLite on the phone for plans, tasks, notes, habits, alarms, themes and cards.' },
      { title: 'Alarms', text: 'A small Android part written in Java rings the alarm when the app is closed, and sets the alarms again after the phone restarts.' },
      { title: 'Testing', text: 'Vitest checks the database, alarm answers and themes. Playwright clicks through the app.' },
    ],
    flow: [{ name: 'React screens', text: 'You add a plan' }, { name: 'SQLite', text: 'Saves it on the phone' }, { name: 'Android alarm', text: 'Waits, even when Kiri is closed' }, { name: 'Alarm screen', text: 'Rings until you answer' }],
    challenges: [
      { title: 'Ringing while the app is closed', what: 'Kiri keeps your plans in a database that can be read only while the app is open.', why: 'Android often closes apps in the background, but an alarm that misses its time is no alarm at all.', how: 'Every time a plan changes, Kiri hands Android its own list of alarms, and a small service written in Java rings from that list.', learned: 'A web app inside a phone app can’t do everything. Some parts have to be written for Android itself.' },
    ],
    role: { title: 'Designer and developer', text: 'I designed the app and built its screens. I also wrote the Android service that rings the alarm, and tested everything on a phone.' },
    gallery: [
      { file: '01-home.png', label: 'Home' },
      { file: '02-add-menu.png', label: 'Add something' },
      { file: '03-new-plan.png', label: 'New plan' },
      { file: '04-alarm.png', label: 'The alarm' },
      { file: '05-calendar.png', label: 'Calendar, month' },
      { file: '06-week.png', label: 'Calendar, week' },
      { file: '07-tasks.png', label: 'Tasks' },
      { file: '08-notes.png', label: 'Notes' },
      { file: '09-habits.png', label: 'Habits and countdowns' },
      { file: '10-focus.png', label: 'Focus timer' },
      { file: '11-progress.png', label: 'Your progress' },
      { file: '14-collection.png', label: 'Card collection' },
      { file: '12-sticker-book.png', label: 'Sticker book' },
      { file: '15-make-a-theme.png', label: 'Make a theme' },
      { file: '13-settings.png', label: 'Settings' },
    ],
    lessons: ['People rely on an alarm, so I learned to test its rules before trusting it with a real plan.', 'Keeping everything on the phone protects people’s privacy, but it also makes the app responsible for looking after their data.'],
  },
  {
    slug: 'flashwise',
    name: 'FlashWise',
    category: 'AR and mobile app',
    kinds: ['AR', 'Mobile'],
    year: '2026',
    line: 'Printed flashcards that turn into 3D animals, colors, fruits, numbers and shapes.',
    cover: { file: '00-cover.webp', alt: 'Title art for FlashWise: two storybook houses in a garden under the FlashWise logo' },
    coverNote: 'Screens from the app running in Unity with a simulated camera, so the background is plain. On a phone, you see the real table.',
    stack: ['Unity', 'C#', 'Vuforia', 'Android'],
    links: {},
    access: 'The app needs an Android phone and the printed flashcards, so here is how it works in pictures.',
    who: 'Children learning their first animals, colors, fruits, numbers and shapes.',
    overview: 'FlashWise is an Android app that brings printed flashcards to life. A child points the camera at a card, and a 3D model rises from it, ready to be explored from every angle.',
    problem: 'Young children learn best when they can explore, but a flashcard gives them only a picture and a word. Once they’ve seen it, there’s little reason to look again.',
    solution: 'FlashWise gives every card something to discover. The picture becomes a 3D model that turns on the table, and one tap plays its sound. Children can move closer, look around it and listen again, so learning a new word feels like play.',
    features: [
      { title: 'Cards that come to life', text: 'The camera recognizes each card and sets the matching 3D model right on top of it, whether it’s a tiger, an apple or the number five.', pic: { file: '03-animals.webp', alt: 'A 3D tiger on its flashcard' } },
      { title: 'Five sets to learn from', text: 'Children can choose from animals, colors, fruits, numbers and shapes, and each set opens with a single tap.', pic: { file: '02-choose-a-set.webp', alt: 'The five sets in FlashWise' } },
      { title: 'Sound you can pause', text: 'One large button plays the card’s sound and pauses it, then continues from the same spot when the child is ready.', pic: { file: '06-numbers.webp', alt: 'The number five on its card, with the sound button below', low: true } },
    ],
    walkthrough: [{ steps: [
      { title: 'Choose a set', text: 'Tap Start and pick one, such as Animals.', pic: { file: '02-choose-a-set.webp', alt: 'The five sets in FlashWise' } },
      { title: 'Put a card on the table', text: 'Any card from that set will work.', pic: { file: '08-flashcard.webp', alt: 'The tiger flashcard on a table' } },
      { title: 'Point the camera at it', text: 'The model appears on the card and slowly turns. Move around it to see every side.', pic: { file: '03-animals.webp', alt: 'A 3D tiger on its flashcard' } },
      { title: 'Play the sound', text: 'Tap the yellow button to play or pause it.', pic: { file: '05-fruits.webp', alt: 'A 3D apple on its flashcard, with the yellow sound button', low: true } },
    ] }],
    tech: [
      { title: 'AR', text: 'Vuforia image targets, one for each printed card, with the 3D model placed on the card.' },
      { title: 'App structure', text: 'Unity with C#. Each of the five sets is its own scene, opened from the main menu.' },
      { title: 'Data', text: 'Cards, models and sounds are all inside the app. There is no server and no login.' },
    ],
    flow: [{ name: 'Flashcard', text: 'Seen by the camera' }, { name: 'Vuforia', text: 'Recognizes the card' }, { name: 'Unity', text: 'Shows the 3D model and sound' }],
    challenges: [
      { title: 'One button for play, pause and resume', what: 'Each card has a single button that has to start its sound, pause it and continue it.', why: 'A sound can also end by itself, which could leave the button showing the wrong picture.', how: 'The button checks whether the sound is playing and changes its picture to match. It also remembers a pause, so the sound continues from where it stopped.', learned: 'Even a small button needs a plan for every state it can be in.' },
    ],
    role: { title: 'System developer', text: 'I developed the app in Unity with C#. I set up the five card sets, placed the 3D models on their cards, and wrote the scripts for the menus and the sound button.' },
    gallery: [
      { file: '01-home.webp', label: 'Home' },
      { file: '02-choose-a-set.webp', label: 'Choose a set' },
      { file: '03-animals.webp', label: 'Animals' },
      { file: '04-colors.webp', label: 'Colors' },
      { file: '05-fruits.webp', label: 'Fruits' },
      { file: '06-numbers.webp', label: 'Numbers' },
      { file: '07-shapes.webp', label: 'Shapes' },
      { file: '08-flashcard.webp', label: 'The printed flashcard' },
    ],
    lessons: ['Giving each set its own scene made it easy to add a new one without touching the others.', 'In AR, the printed card matters as much as the app, because it’s the first thing a child holds.'],
  },
];
