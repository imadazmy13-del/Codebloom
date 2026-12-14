const question = (title, prompt, code, answers, correct, explain) => {
  const offset = Math.floor(Math.random() * answers.length);
  const shuffledAnswers = [...answers.slice(offset), ...answers.slice(0, offset)];
  return {
    title,
    prompt,
    code,
    answers: shuffledAnswers,
    correct: (correct - offset + answers.length) % answers.length,
    explain
  };
};
const unit = (title, skill, lessons) => ({ title, skill, lessons });

const courses = [
  {
    id: "python", name: "Python", short: "Py", description: "A friendly first language.", category: "beginner",
    level: "Beginner", icon: "🐍", color: "#eaf3fb", ink: "#3975a8", units: [
      unit("Python foundations", "Print, values & variables", [
        question("Say hello to Python", "Which line displays a greeting in Python?", "# Your first Python program", ['print("Hello, world!")', 'say("Hello, world!")', 'console.log("Hello, world!")'], 0, "print() displays the text you put inside its parentheses."),
        question("Leave a note", "Which line is a Python comment? Python ignores comments when it runs your code.", "# Leave yourself a note", ["# remember to water the plant", "// remember to water the plant", "/* remember to water the plant */"], 0, "In Python, a # starts a comment."),
        question("Save your score", "A variable keeps a value for later. Pick the line that saves 7 in score.", "# Keep a score", ["score = 7", "7 = score", "let score = 7"], 0, "Exactly! Use = to assign a value to a variable."),
        question("Text with Python", "Which value is a string (a piece of text)?", "greeting = ...", ['"Hi there!"', "42", "True"], 0, "Text surrounded by quotes is called a string."),
        question("Add it up", "What value does this expression create?", "total = 3 + 4", ["7", "34", "An error"], 0, "Python evaluates 3 + 4 to make 7.")
      ]),
      unit("Make decisions", "Booleans, comparisons & if", [
        question("True or false?", "Which value means a condition is true in Python?", "is_ready = ...", ["True", "true", '"True"'], 0, "Python's Boolean values are written True and False, with capitals."),
        question("Compare numbers", "Which operator checks whether 5 is greater than 3?", "answer = 5 ___ 3", [">", "=", "<"], 0, "The > operator asks whether the value on its left is greater."),
        question("Choose a path", "Which keyword begins a conditional in Python?", "___ temperature > 25:", ["if", "when", "check"], 0, "An if statement runs its indented block when its condition is true."),
        question("Indent the block", "Which line belongs inside the if block?", "if sunny:\n    ...", ['    print("Let’s go!")', 'print("Let’s go!")', "if print sunny:"], 0, "Python uses indentation to show which lines belong to a block."),
        question("Two conditions", "Which keyword combines two true/false conditions so both must be true?", "if sunny ___ warm:", ["and", "or", "not"], 0, "and is true only when both conditions are true.")
      ]),
      unit("Loops & lists", "Repeat work and organize values", [
        question("Repeat with range", "How many times does this loop run?", "for n in range(3):\n    print(n)", ["3 times", "2 times", "4 times"], 0, "range(3) produces 0, 1, and 2 — three values."),
        question("Build a list", "Which one is a Python list?", "colors = ...", ['["mint", "plum"]', '("mint", "plum")', '"mint", "plum"'], 0, "Square brackets make a list in Python."),
        question("First in line", "Python lists start counting at zero. What is pets[0]?", 'pets = ["cat", "dog"]', ['"cat"', '"dog"', "0"], 0, "Index 0 refers to the first item in a Python list."),
        question("Add to your list", "Which method adds a new item to the end of a list?", "pets = ['cat']\npets.___('dog')", ["append", "add_end", "push_back"], 0, "append() adds one item to the end of a list."),
        question("Visit every item", "Which line visits each fruit in the list?", 'fruits = ["pear", "plum"]', ["for fruit in fruits:", "foreach fruits as fruit:", "loop fruit of fruits:"], 0, "A for loop can visit each item in a list in order.")
      ]),
      unit("Functions & data", "Reusable code and dictionaries", [
        question("Create a function", "Which keyword starts a function definition in Python?", "___ greet():", ["def", "function", "make"], 0, "def introduces a function definition in Python."),
        question("Send back a result", "Which keyword sends a value out of a function?", "def double(n):\n    ___ n * 2", ["return", "send", "yield_value"], 0, "return sends the result back to the code that called the function."),
        question("Find a dictionary value", "Which expression gets the value stored under the key 'name'?", 'person = {"name": "Ari"}', ['person["name"]', "person.name()", 'person("name")'], 0, "Use a key in square brackets to look up its dictionary value."),
        question("Count a collection", "Which built-in function tells you how many items are in a list?", "count = ___([2, 4, 6])", ["len", "size", "count_of"], 0, "len() returns the number of items in a collection."),
        question("A default value", "Which function parameter uses 1 when no value is supplied?", "def greet(name, punctuation=___):", ["'!'", "None", "required"], 0, "A value after = gives a function parameter a default.")
      ]),
      unit("Put it together", "Strings, input & debugging", [
        question("Meet the f-string", "Which line inserts the value of name into a Python string?", 'name = "Mika"', ['f"Hello, {name}!"', '"Hello, [name]!"', '"Hello, " + {name}'], 0, "An f before the quotes lets Python insert expressions inside curly braces."),
        question("Ask a question", "Which built-in function reads a line typed by the user?", "answer = ___('What is your name? ')", ["input", "read_line", "scan"], 0, "input() displays a prompt and returns what the user types as text."),
        question("Convert to a number", "input() returns text. Which function converts that text to a whole number?", "age = ___(input('Age? '))", ["int", "str", "bool"], 0, "int() converts a number written as text to an integer."),
        question("Catch a problem", "Which keyword starts a block for code that might raise an error?", "___:\n    number = int(value)", ["try", "check", "error"], 0, "A try block lets you handle errors instead of stopping unexpectedly."),
        question("Make it reusable", "Which line calls the function named greet?", "def greet():\n    print('Hi!')", ["greet()", "call greet", "def greet"], 0, "Write a function's name followed by parentheses to call it.")
      ])
    ]
  },
  {
    id: "javascript", name: "JavaScript", short: "JS", description: "Make the web come alive.", category: "web",
    level: "Beginner", icon: "✨", color: "#fff5d8", ink: "#a77a17", units: [
      unit("JavaScript basics", "Console, variables & values", [
        question("Hello, JavaScript!", "Which command writes a message to the browser console?", "// Your first message", ['console.log("Hello!")', 'print("Hello!")', 'echo("Hello!")'], 0, "console.log() writes a message to the browser's developer console."),
        question("Declare a variable", "Which keyword creates a variable you can update later?", "___ score = 10;", ["let", "const", "fixed"], 0, "let declares a variable whose value can change."),
        question("Keep it constant", "Which keyword declares a value that should not be reassigned?", "___ appName = 'Bloom';", ["const", "let", "varies"], 0, "Use const when the variable should not be reassigned."),
        question("Join two strings", 'What does "Code" + "Bloom" make?', 'const name = "Code" + "Bloom";', ['"CodeBloom"', '"Code Bloom"', "An error"], 0, "The + operator joins the two strings together."),
        question("Make a function", "Which keyword declares a JavaScript function?", "___ greet() { }", ["function", "def", "fun"], 0, "JavaScript uses the function keyword for a function declaration.")
      ]),
      unit("Web interactions", "Conditions, arrays & the page", [
        question("Check equality", "Which operator checks whether two values are equal without converting their types?", "if (score ___ 10) {}", ["===", "=", "!=="], 0, "=== checks both value and type."),
        question("An array of friends", "Which brackets create a JavaScript array?", "const friends = ...", ["['Mia', 'Jo']", "{'Mia', 'Jo'}", "('Mia', 'Jo')"], 0, "Square brackets create an array."),
        question("First array item", "What is friends[0] in JavaScript?", "const friends = ['Mia', 'Jo'];", ['"Mia"', '"Jo"', "0"], 0, "JavaScript arrays, like Python lists, start at index 0."),
        question("Add a click listener", "Which method reacts when a button is clicked?", "button.___('click', handleClick);", ["addEventListener", "onClickNow", "listen"], 0, "addEventListener lets an element respond to events like clicks."),
        question("Find a page element", "Which method selects an element using a CSS selector?", "document.___('.card')", ["querySelector", "getElement", "findClass"], 0, "querySelector returns the first element matching a CSS selector.")
      ])
    ]
  },
  {
    id: "html", name: "HTML", short: "H", description: "Build the bones of a webpage.", category: "web",
    level: "Beginner", icon: "🌐", color: "#fff0e8", ink: "#d36c3d", units: [
      unit("Page structure", "Headings, paragraphs & links", [
        question("Your first heading", "Which tag creates the most important heading?", "<!-- Give your page a title -->", ["<h1>Hello!</h1>", "<heading>Hello!</heading>", "<p>Hello!</p>"], 0, "<h1> is the top-level heading on a page."),
        question("A little paragraph", "Which tag wraps a paragraph of text?", "<!-- Add a story -->", ["<p>Once upon a time...</p>", "<text>Once upon a time...</text>", "<paragraph>Once upon a time...</paragraph>"], 0, "The <p> tag is used for paragraphs."),
        question("Link it together", "Which tag makes clickable text that links to another page?", "<!-- Take me somewhere -->", ['<a href="https://example.com">Visit</a>', "<link>Visit</link>", "<url>Visit</url>"], 0, "The <a> tag creates a link, and href sets its destination."),
        question("Add an image", "Which attribute describes an image for screen readers?", '<img src="cat.png" ___="A sleepy cat">', ["alt", "title-text", "description"], 0, "alt text describes an image to people who use screen readers."),
        question("Make a list", "Which tag creates one item in an HTML list?", "<ul>\n  ___>Apples</___>\n</ul>", ["<li", "<item", "<list"], 0, "<li> stands for list item.")
      ]),
      unit("Forms & semantics", "Inputs, buttons & meaningful markup", [
        question("Create a button", "Which HTML tag creates an interactive button?", "<!-- Click me! -->", ["<button>Go</button>", "<click>Go</click>", "<input-button>Go</input-button>"], 0, "Use <button> for a clickable button."),
        question("Ask for a name", "Which input type is designed for ordinary text?", '<input type="___">', ["text", "words", "string"], 0, 'type="text" creates a regular text input.'),
        question("Connect a label", "Which label attribute points to an input's id?", '<label ___="email">Email</label>', ["for", "to", "name"], 0, "The for attribute connects a label to the matching input id."),
        question("Name a section", "Which element describes a self-contained piece of page content?", "<___>\n  <h2>News</h2>\n</___>", ["article", "box", "content"], 0, "<article> is for self-contained, reusable content."),
        question("Set the page language", "Which attribute tells browsers the document language?", '<html ___="en">', ["lang", "language", "locale"], 0, "The lang attribute on html declares the page's language.")
      ])
    ]
  },
  {
    id: "css", name: "CSS", short: "{}", description: "Add color and character to the web.", category: "web",
    level: "Beginner", icon: "🎨", color: "#f2edff", ink: "#7757c7", units: [
      unit("Style the page", "Selectors, color & type", [
        question("A splash of color", "Which property changes the text color?", "h1 {\n  ___: purple;\n}", ["color", "text-color", "font-color"], 0, "The color property sets the text color."),
        question("Select a class", "Which selector targets elements with class='card'?", "___ { border: 1px solid; }", [".card", "#card", "card()"], 0, "A dot selects a class in CSS."),
        question("Set a background", "Which property changes an element's background color?", ".card {\n  ___: lavender;\n}", ["background-color", "color-back", "fill"], 0, "background-color sets the color behind an element's content."),
        question("Change the type", "Which property changes the font size?", "p {\n  ___: 18px;\n}", ["font-size", "text-height", "size"], 0, "font-size sets how large text appears."),
        question("Round the corners", "What property gives a box soft, rounded corners?", ".button {\n  ___: 10px;\n}", ["border-radius", "corner-style", "round-edge"], 0, "border-radius controls how rounded the corners are.")
      ]),
      unit("Layout & spacing", "The box model, flexbox & responsive design", [
        question("Space inside", "Which property creates space between content and its border?", ".card {\n  ___: 16px;\n}", ["padding", "margin", "gap-outside"], 0, "Padding adds space inside an element's border."),
        question("Space outside", "Which property adds space outside an element's border?", ".card {\n  ___: 16px;\n}", ["margin", "padding", "outline-gap"], 0, "Margin creates space around the outside of an element."),
        question("Line up a flex row", "Which display value turns an element into a flex container?", ".menu {\n  display: ___;\n}", ["flex", "inline", "row"], 0, "display: flex enables the flexible box layout."),
        question("Center the contents", "Which flex property centers items along the main axis?", ".menu {\n  display: flex;\n  ___: center;\n}", ["justify-content", "text-align", "align-text"], 0, "justify-content aligns flex items on the main axis."),
        question("Adapt to a small screen", "Which CSS feature applies styles based on screen size?", "@___ (max-width: 600px) { ... }", ["media", "screen-size", "responsive"], 0, "A media query can apply different styles at different viewport widths.")
      ])
    ]
  },
  {
    id: "java", name: "Java", short: "Ja", description: "A powerful way to build anything.", category: "beginner",
    level: "Beginner", icon: "☕", color: "#fff0e9", ink: "#bc633b", units: [
      unit("Java foundations", "Output, variables & types", [
        question("Hello, Java!", "Which statement prints a line of text in Java?", "// A first message", ['System.out.println("Hello!");', 'print("Hello!");', 'console.log("Hello!");'], 0, "System.out.println() prints a line to the console."),
        question("Store a whole number", "Which type holds a whole number?", "___ score = 10;", ["int", "String", "boolean"], 0, "int is Java's type for a whole number."),
        question("Keep some text", "Which type stores text in Java?", '___ name = "Ari";', ["String", "int", "char[] only"], 0, "String is the type used for text."),
        question("Check a condition", "Which keyword starts a conditional in Java?", "___ (score > 5) { }", ["if", "when", "check"], 0, "if runs a block when its condition is true."),
        question("End a statement", "What punctuation usually ends a Java statement?", "int score = 0___", [";", ":", ","], 0, "Java statements usually end with a semicolon.")
      ]),
      unit("Methods & collections", "Reusable methods, arrays & loops", [
        question("Start a method", "Which keyword declares a method that gives no result back?", "public static ___ greet() { }", ["void", "empty", "null"], 0, "void means the method does not return a value."),
        question("Make an array", "Which expression creates an array of three integers?", "int[] scores = ___;", ["new int[3]", "int(3)", "array<int>(3)"], 0, "new int[3] creates an integer array with three slots."),
        question("First array value", "What is the index of the first item in a Java array?", "scores[___]", ["0", "1", "-1"], 0, "Java arrays start counting at index 0."),
        question("Repeat a task", "Which loop is often used when you know how many times to repeat?", "___ (int i = 0; i < 3; i++) { }", ["for", "repeat", "loop"], 0, "A for loop is a common choice for a counted repetition."),
        question("Return a result", "Which keyword sends a value back from a method?", "___ total;", ["return", "send", "yield"], 0, "return sends a result back to the caller.")
      ])
    ]
  },
  {
    id: "c", name: "C", short: "C", description: "Learn the roots of modern code.", category: "beginner",
    level: "Beginner", icon: "⚙️", color: "#eaf1ff", ink: "#4b72b5", units: [
      unit("C essentials", "Output, variables & conditions", [
        question("A C hello", "Which function prints formatted text in C?", "// A tiny C program", ['printf("Hello!");', 'print("Hello!");', 'console.log("Hello!");'], 0, "printf() displays formatted text in C."),
        question("Whole numbers", "Which type stores a whole number in C?", "___ score = 10;", ["int", "String", "text"], 0, "int is the standard C type for a whole number."),
        question("Include the tools", "Which header declares printf?", "#include <___>", ["stdio.h", "print.h", "stdlib.hpp"], 0, "stdio.h provides standard input and output functions such as printf."),
        question("Check a condition", "Which keyword starts a conditional in C?", "___ (score > 5) { }", ["if", "when", "check"], 0, "if runs a block when its condition is true."),
        question("End the line", "What punctuation usually ends a C statement?", "int score = 0___", [";", ":", ","], 0, "C statements usually end with a semicolon.")
      ]),
      unit("Functions & loops", "Arrays, functions & repetition", [
        question("Repeat with for", "Which keyword starts a counted loop in C?", "___ (int i = 0; i < 3; i++) { }", ["for", "repeat", "loop"], 0, "for is used for loops with an initializer, condition, and update."),
        question("Make an array", "Which declaration makes room for five integers?", "int scores[___];", ["5", "five", "5.0"], 0, "The number inside the brackets sets the array's size."),
        question("First array item", "What is the index of the first C array item?", "scores[___]", ["0", "1", "-1"], 0, "C arrays start at index 0."),
        question("Return from a function", "Which keyword sends a value back from a function?", "___ 42;", ["return", "send", "yield"], 0, "return sends a result back to the caller."),
        question("Start the program", "What is the conventional return type of C's main function?", "___ main(void) { }", ["int", "void", "program"], 0, "int main is the conventional entry point and returns an exit status.")
      ])
    ]
  },
  {
    id: "cpp", name: "C++", short: "C++", description: "Take your coding skills further.", category: "beginner",
    level: "Beginner", icon: "🚀", color: "#eaf1ff", ink: "#426da9", units: [
      unit("C++ essentials", "Output, variables & decisions", [
        question("Hello, C++!", "Which expression writes text to the console in C++?", "// A first message", ['std::cout << "Hello!";', 'print("Hello!");', 'echo("Hello!");'], 0, "std::cout << sends text to the console."),
        question("Whole numbers", "Which type stores a whole number?", "___ score = 10;", ["int", "String", "boolean"], 0, "int stores a whole number in C++."),
        question("Include the stream", "Which header provides std::cout?", "#include <___>", ["iostream", "console", "stdio.hpp"], 0, "iostream provides standard input and output streams."),
        question("Compare values", "Which operator checks whether two values are equal?", "if (score ___ 10) { }", ["==", "=", "!="], 0, "== compares two values; a single = assigns one."),
        question("End a statement", "What punctuation usually ends a C++ statement?", "int score = 0___", [";", ":", ","], 0, "C++ statements usually end with a semicolon.")
      ]),
      unit("Functions & collections", "Loops, vectors & reusable code", [
        question("Start a counted loop", "Which keyword begins a counted loop?", "___ (int i = 0; i < 3; i++) { }", ["for", "repeat", "loop"], 0, "A for loop is a common way to repeat a task a set number of times."),
        question("Make a vector", "Which standard-library type is a resizable list?", "std::___<int> scores;", ["vector", "array_list", "list_of"], 0, "std::vector is a resizable sequence container."),
        question("First vector item", "What is the index of the first vector item?", "scores[___]", ["0", "1", "-1"], 0, "C++ vectors use zero-based indexing."),
        question("Create a function", "Which keyword declares a function that sends back a whole number?", "___ add(int a, int b) { }", ["int", "void", "number"], 0, "The return type goes before the function name; int means a whole-number result."),
        question("Return a result", "Which keyword sends a value back from a function?", "___ a + b;", ["return", "send", "yield"], 0, "return sends the result back to the code that called the function.")
      ])
    ]
  }
];

const storageKey = "codebloom-progress-v1";
const freshProgress = () => ({ xp: 0, streak: 0, lastDay: "", completed: {}, totalLessons: 0 });
let progress = loadProgress();
let activeFilter = "all";
let selectedAnswer = null;
let currentCourse = null;
let currentLesson = null;
let answerChecked = false;
let answerWasCorrect = false;
let pythonWorker = null;
let pythonWorkerReady = null;
let pythonWorkerResolver = null;
let pythonWorkerRejecter = null;
let pythonRunResolver = null;
let pythonRunTimeout = null;
const starterCode = `name = "coder"
print(f"Hello, {name}!")

for step in range(1, 4):
    print(f"Little step {step}!")`;

function lessonsFor(course) {
  return course.units.flatMap((courseUnit, unitIndex) =>
    courseUnit.lessons.map((lesson, lessonInUnit) => ({ ...lesson, unitTitle: courseUnit.title, unitSkill: courseUnit.skill, unitIndex, lessonInUnit }))
  );
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (!saved || typeof saved !== "object") return freshProgress();
    return {
      ...freshProgress(),
      ...saved,
      completed: saved.completed && typeof saved.completed === "object" ? saved.completed : {}
    };
  } catch (error) {
    console.warn("Could not load saved learning progress.", error);
    return freshProgress();
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch (error) {
    console.warn("Could not save learning progress.", error);
  }
}

function completedFor(course) {
  const count = Number(progress.completed[course.id]);
  return Number.isFinite(count) ? Math.min(Math.max(0, count), lessonsFor(course).length) : 0;
}

function coursePercent(course) {
  return Math.round((completedFor(course) / lessonsFor(course).length) * 100);
}

function localDate(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function renderCourseCards() {
  const search = document.querySelector("#course-search").value.trim().toLowerCase();
  const visible = courses.filter((course) => {
    const matchesSearch = `${course.name} ${course.description}`.toLowerCase().includes(search);
    const matchesFilter = activeFilter === "all"
      || (activeFilter === "web" && course.category === "web")
      || (activeFilter === "beginner" && course.level === "Beginner");
    return matchesSearch && matchesFilter;
  });
  const grid = document.querySelector("#course-grid");
  grid.innerHTML = visible.map((course) => {
    const percent = coursePercent(course);
    const complete = percent === 100;
    const count = completedFor(course);
    const total = lessonsFor(course).length;
    return `<article class="course-card">
      <div class="course-card-top">
        <span class="mini-emblem" style="background:${course.color};color:${course.ink}" aria-hidden="true">${escapeHtml(course.short)}</span>
        <span class="course-card-status">${complete ? "✓ Complete" : count ? `${count} / ${total} lessons` : `${total} lessons · ${course.units.length} units`}</span>
      </div>
      <h3>${escapeHtml(course.name)}</h3>
      <p>${escapeHtml(course.description)}</p>
      <div class="course-card-bottom"><span class="course-level">${escapeHtml(course.level)}</span><button class="course-start" type="button" data-course="${course.id}">${complete ? "Review" : count ? "Continue" : "Start"} <span aria-hidden="true">→</span></button></div>
      <div class="course-progress" aria-label="${percent}% complete"><span style="width:${percent}%"></span></div>
    </article>`;
  }).join("");
  document.querySelector("#no-results").hidden = visible.length > 0;
  grid.querySelectorAll("[data-course]").forEach((button) => {
    button.addEventListener("click", () => openCoursePath(button.dataset.course));
  });
}

function refreshDashboard() {
  const practicedToday = progress.lastDay === localDate();
  document.querySelector("#top-xp").textContent = `${progress.xp} XP`;
  document.querySelector("#top-streak").textContent = progress.streak;
  document.querySelector("#sidebar-streak").textContent = `${progress.streak} day${progress.streak === 1 ? "" : "s"} streak`;
  document.querySelector("#profile-level").textContent = Math.floor(progress.xp / 50) + 1;
  document.querySelector("#goal-count").textContent = `${practicedToday ? 1 : 0} / 1`;
  document.querySelector("#goal-fill").style.width = practicedToday ? "100%" : "0%";
  document.querySelector("#goal-copy").textContent = practicedToday
    ? "Daily goal complete. Look at you go!"
    : "One lesson a day. You’ve got this!";

  const python = courses.find((course) => course.id === "python");
  const pythonLessons = lessonsFor(python);
  const done = completedFor(python);
  const percent = coursePercent(python);
  const nextLesson = pythonLessons[Math.min(done, pythonLessons.length - 1)];
  document.querySelector("#continue-lesson").textContent = percent === 100 ? "Python path complete!" : nextLesson.title;
  document.querySelector("#continue-subtitle").textContent = percent === 100
    ? "Amazing work. Revisit any lesson or explore a new language."
    : `${nextLesson.unitTitle} · ${nextLesson.unitSkill}`;
  document.querySelector("#python-progress").style.width = `${percent}%`;
  document.querySelector("#python-progress-label").textContent = `${percent}% complete`;
  document.querySelector("#continue-button-text").textContent = percent === 100 ? "Review lessons" : done ? "Continue learning" : "Start learning";
  renderCourseCards();
}

function openCoursePath(courseId) {
  currentCourse = courses.find((course) => course.id === courseId);
  if (!currentCourse) return;
  const allLessons = lessonsFor(currentCourse);
  const done = completedFor(currentCourse);
  document.querySelector("#course-dialog-icon").textContent = currentCourse.icon;
  document.querySelector("#course-dialog-icon").style.background = currentCourse.color;
  document.querySelector("#course-dialog-kicker").textContent = `${currentCourse.units.length} UNITS · ${allLessons.length} LESSONS`;
  document.querySelector("#course-dialog-title").textContent = `${currentCourse.name} course`;
  document.querySelector("#course-dialog-description").textContent = currentCourse.description;
  document.querySelector("#course-dialog-progress").style.width = `${coursePercent(currentCourse)}%`;
  document.querySelector("#course-dialog-progress-label").textContent = `${done} / ${allLessons.length} lessons`;

  let flatIndex = 0;
  document.querySelector("#unit-list").innerHTML = currentCourse.units.map((courseUnit, unitIndex) => {
    const lessonsMarkup = courseUnit.lessons.map((lesson) => {
      const lessonIndex = flatIndex++;
      const completed = lessonIndex < done;
      const unlocked = lessonIndex <= done;
      const current = lessonIndex === done && done < allLessons.length;
      const classes = ["unit-lesson", completed ? "complete" : "", current ? "current" : "", unlocked ? "unlocked" : "locked"].filter(Boolean).join(" ");
      const status = completed ? "Completed" : current ? "Next up" : unlocked ? "Practice" : "Locked";
      const indicator = completed ? "✓" : unlocked ? "•" : "⌑";
      return `<button class="${classes}" type="button" data-lesson="${lessonIndex}" ${unlocked ? "" : "disabled"}>
        <span class="unit-lesson-indicator">${indicator}</span><span>${escapeHtml(lesson.title)}</span><small>${status}</small>
      </button>`;
    }).join("");
    const countDone = Math.max(0, Math.min(courseUnit.lessons.length, done - currentCourse.units.slice(0, unitIndex).reduce((total, previous) => total + previous.lessons.length, 0)));
    return `<section class="unit-card"><div class="unit-card-heading"><span class="unit-number">${unitIndex + 1}</span><div><strong>${escapeHtml(courseUnit.title)}</strong><span>${escapeHtml(courseUnit.skill)} · ${countDone}/${courseUnit.lessons.length} lessons</span></div></div><div class="unit-lessons">${lessonsMarkup}</div></section>`;
  }).join("");
  document.querySelectorAll("#unit-list [data-lesson]:not(:disabled)").forEach((button) => {
    button.addEventListener("click", () => {
      startLesson(currentCourse.id, Number(button.dataset.lesson));
    });
  });
  document.querySelector("#course-dialog").showModal();
}

function startLesson(courseId, requestedIndex = null) {
  currentCourse = courses.find((course) => course.id === courseId);
  if (!currentCourse) return;
  const allLessons = lessonsFor(currentCourse);
  const done = completedFor(currentCourse);
  const index = requestedIndex === null
    ? (done >= allLessons.length ? 0 : done)
    : Math.max(0, Math.min(requestedIndex, allLessons.length - 1));
  showLesson(index);
  if (document.querySelector("#course-dialog").open) document.querySelector("#course-dialog").close();
  document.querySelector("#lesson-dialog").showModal();
}

function showLesson(index) {
  const allLessons = lessonsFor(currentCourse);
  currentLesson = index;
  selectedAnswer = null;
  answerChecked = false;
  answerWasCorrect = false;
  const lesson = allLessons[index];
  const done = completedFor(currentCourse);
  document.querySelector("#lesson-label").textContent = `${currentCourse.name.toUpperCase()} · UNIT ${lesson.unitIndex + 1} · LESSON ${lesson.lessonInUnit + 1}`;
  document.querySelector("#lesson-step-icon").textContent = currentCourse.icon;
  document.querySelector("#lesson-title").textContent = lesson.title;
  document.querySelector("#lesson-prompt").textContent = lesson.prompt;
  document.querySelector("#code-example").textContent = lesson.code;
  document.querySelector("#lesson-progress").style.width = `${Math.max(8, (done / allLessons.length) * 100)}%`;
  document.querySelector("#answer-feedback").textContent = "";
  document.querySelector("#answer-feedback").className = "answer-feedback";
  document.querySelector("#lesson-submit").disabled = true;
  document.querySelector("#lesson-submit").innerHTML = 'Check answer <span aria-hidden="true">→</span>';
  document.querySelector("#answer-list").innerHTML = lesson.answers.map((answer, answerIndex) =>
    `<button class="answer-option" type="button" data-answer="${answerIndex}">${escapeHtml(answer)}</button>`
  ).join("");
  document.querySelectorAll(".answer-option").forEach((button) => {
    button.addEventListener("click", () => chooseAnswer(Number(button.dataset.answer)));
  });
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function chooseAnswer(index) {
  if (answerChecked) return;
  selectedAnswer = index;
  document.querySelectorAll(".answer-option").forEach((button, buttonIndex) => {
    button.classList.toggle("selected", buttonIndex === index);
  });
  document.querySelector("#lesson-submit").disabled = false;
}

function submitAnswer() {
  const feedback = document.querySelector("#answer-feedback");
  const submit = document.querySelector("#lesson-submit");
  if (answerChecked) {
    if (!answerWasCorrect) {
      answerChecked = false;
      selectedAnswer = null;
      document.querySelectorAll(".answer-option").forEach((button) => {
        button.disabled = false;
        button.classList.remove("selected", "correct", "incorrect");
      });
      feedback.textContent = "";
      feedback.className = "answer-feedback";
      submit.disabled = true;
      submit.innerHTML = 'Check answer <span aria-hidden="true">→</span>';
      return;
    }

    const allLessons = lessonsFor(currentCourse);
    if (currentLesson + 1 >= allLessons.length) {
      document.querySelector("#lesson-dialog").close();
      refreshDashboard();
      openPanel("courseComplete", currentCourse);
      return;
    }
    showLesson(currentLesson + 1);
    return;
  }
  if (selectedAnswer === null) return;

  answerChecked = true;
  const lesson = lessonsFor(currentCourse)[currentLesson];
  answerWasCorrect = selectedAnswer === lesson.correct;
  document.querySelectorAll(".answer-option").forEach((button, index) => {
    button.disabled = true;
    if (index === lesson.correct) button.classList.add("correct");
    else if (index === selectedAnswer) button.classList.add("incorrect");
  });
  if (answerWasCorrect) {
    const wasCompleted = completedFor(currentCourse) > currentLesson;
    if (!wasCompleted) {
      progress.completed[currentCourse.id] = Math.max(completedFor(currentCourse), currentLesson + 1);
      progress.xp += 10;
      progress.totalLessons += 1;
      updateStreak();
      saveProgress();
      refreshDashboard();
    }
    feedback.textContent = lesson.explain + (wasCompleted ? "" : " +10 XP!");
    feedback.className = "answer-feedback";
    submit.innerHTML = currentLesson + 1 >= lessonsFor(currentCourse).length
      ? 'Finish course <span aria-hidden="true">✓</span>'
      : 'Next lesson <span aria-hidden="true">→</span>';
    submit.disabled = false;
  } else {
    feedback.textContent = "Not quite. The correct answer is highlighted. Ready to try again?";
    feedback.className = "answer-feedback error";
    submit.innerHTML = 'Try again <span aria-hidden="true">↻</span>';
    submit.disabled = false;
  }
}

function updateStreak() {
  const today = localDate();
  if (progress.lastDay !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    progress.streak = progress.lastDay === localDate(yesterday) ? progress.streak + 1 : 1;
    progress.lastDay = today;
  }
}

const panelContent = {
  leaderboard: {
    kicker: "A LITTLE FRIENDLY MOTIVATION", title: "The learning league",
    html: '<p>Every learner starts somewhere. Keep showing up, collect XP, and climb your own personal leaderboard.</p><div class="leaderboard-list"><div class="leaderboard-row"><span class="leaderboard-rank">01</span><span>🌱 Seedling Sam</span><strong>120 XP</strong></div><div class="leaderboard-row"><span class="leaderboard-rank">02</span><span>✨ Pixel Pat</span><strong>80 XP</strong></div><div class="leaderboard-row you"><span class="leaderboard-rank">03</span><span>🌷 Curious coder (you)</span><strong id="panel-xp">0 XP</strong></div></div>'
  },
  achievements: {
    kicker: "LOOK HOW FAR YOU'VE COME", title: "Little wins add up",
    html: '<p>Each lesson is a step forward. Here are a few milestones to look forward to:</p><div class="leaderboard-list"><div class="leaderboard-row"><span>🌱</span><span>First steps · Finish your first lesson</span><strong id="achievement-first">Locked</strong></div><div class="leaderboard-row"><span>🔥</span><span>On a roll · Learn 3 days in a row</span><strong id="achievement-streak">Locked</strong></div><div class="leaderboard-row"><span>💻</span><span>Polyglot · Try 3 languages</span><strong id="achievement-languages">Locked</strong></div></div>'
  },
  profile: {
    kicker: "YOUR CODING JOURNEY", title: "Curious coder",
    html: '<p>Every great developer was once a beginner. Your progress lives right here on this device.</p><div class="leaderboard-list"><div class="leaderboard-row"><span>✧</span><span>Total experience</span><strong id="panel-xp">0 XP</strong></div><div class="leaderboard-row"><span>✦</span><span>Day streak</span><strong id="panel-streak">0 days</strong></div><div class="leaderboard-row"><span>🌷</span><span>Lessons completed</span><strong id="panel-lessons">0</strong></div></div>'
  },
  goal: {
    kicker: "A GENTLE NUDGE", title: "Your daily goal",
    html: "<p>Small, regular practice helps new ideas stick. Finish one bite-sized lesson today to meet your goal. There’s no rush, and you can always pick up right where you left off.</p>"
  },
  courseComplete: {
    kicker: "COURSE COMPLETE", title: "You did it! 🎉",
    html: "<p>You made it through every lesson in this course. That took curiosity, patience, and a lot of little steps. Pick another language or revisit anything you’ve learned.</p>"
  }
};

function openPanel(panelName, course = null) {
  if (panelName === "playground") {
    document.querySelector("#playground-dialog").showModal();
    return;
  }
  const panel = panelContent[panelName];
  if (!panel) return;
  document.querySelector("#info-kicker").textContent = panel.kicker;
  document.querySelector("#info-title").textContent = panel.title;
  document.querySelector("#info-content").innerHTML = panel.html;
  if (panelName === "courseComplete" && course) {
    document.querySelector("#info-title").textContent = `${course.name} course complete!`;
  }
  if (panelName === "leaderboard" || panelName === "profile") {
    document.querySelector("#panel-xp").textContent = `${progress.xp} XP`;
  }
  if (panelName === "profile") {
    document.querySelector("#panel-streak").textContent = `${progress.streak} day${progress.streak === 1 ? "" : "s"}`;
    document.querySelector("#panel-lessons").textContent = progress.totalLessons;
  }
  if (panelName === "achievements") {
    document.querySelector("#achievement-first").textContent = progress.totalLessons > 0 ? "Earned ✓" : "Locked";
    document.querySelector("#achievement-streak").textContent = progress.streak >= 3 ? "Earned ✓" : "Locked";
    document.querySelector("#achievement-languages").textContent =
      Object.values(progress.completed).filter((count) => Number(count) > 0).length >= 3 ? "Earned ✓" : "Locked";
  }
  document.querySelector("#info-dialog").showModal();
}

function stopPythonWorker() {
  if (pythonRunTimeout) window.clearTimeout(pythonRunTimeout);
  pythonRunTimeout = null;
  pythonRunResolver = null;
  if (pythonWorker) pythonWorker.terminate();
  pythonWorker = null;
  pythonWorkerReady = null;
  pythonWorkerResolver = null;
  pythonWorkerRejecter = null;
}

function getPythonWorker() {
  if (pythonWorkerReady) return pythonWorkerReady;
  const workerSource = `
    importScripts("https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js");
    let runtime;
    (async () => {
      try {
        runtime = await loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/" });
        postMessage({ type: "ready" });
      } catch (error) {
        postMessage({ type: "boot-error", message: error.message || String(error) });
      }
    })();
    onmessage = async (event) => {
      if (!runtime) return;
      const printed = [];
      const errors = [];
      runtime.setStdout({ batched: (line) => printed.push(line) });
      runtime.setStderr({ batched: (line) => errors.push(line) });
      try {
        await runtime.runPythonAsync(event.data.code);
        postMessage({ type: "result", output: [...printed, ...errors].join("\\n"), error: errors.length > 0 });
      } catch (error) {
        postMessage({ type: "result", output: errors.join("\\n") || error.message || String(error), error: true });
      }
    };
  `;
  pythonWorkerReady = new Promise((resolve, reject) => {
    let workerUrl;
    try {
      workerUrl = URL.createObjectURL(new Blob([workerSource], { type: "text/javascript" }));
      pythonWorker = new Worker(workerUrl);
      URL.revokeObjectURL(workerUrl);
    } catch (error) {
      if (workerUrl) URL.revokeObjectURL(workerUrl);
      pythonWorkerReady = null;
      reject(error);
      return;
    }

    pythonWorkerResolver = resolve;
    pythonWorkerRejecter = reject;
    const worker = pythonWorker;
    worker.onmessage = (event) => {
      const message = event.data;
      if (message.type === "ready") {
        pythonWorkerRejecter = null;
        if (pythonWorkerResolver) pythonWorkerResolver(worker);
        pythonWorkerResolver = null;
        return;
      }
      if (message.type === "boot-error") {
        if (pythonWorkerRejecter) pythonWorkerRejecter(new Error(message.message));
        stopPythonWorker();
        return;
      }
      if (message.type === "result" && pythonRunResolver) {
        window.clearTimeout(pythonRunTimeout);
        pythonRunTimeout = null;
        const resolveRun = pythonRunResolver;
        pythonRunResolver = null;
        resolveRun(message);
      }
    };
    worker.onerror = (event) => {
      const error = new Error(event.message || "The Python worker stopped unexpectedly.");
      if (pythonWorkerRejecter) pythonWorkerRejecter(error);
      if (pythonRunResolver) {
        const resolveRun = pythonRunResolver;
        pythonRunResolver = null;
        resolveRun({ error: true, output: error.message });
      }
      stopPythonWorker();
    };
  });
  return pythonWorkerReady;
}

async function runPythonCode() {
  const code = document.querySelector("#code-editor").value;
  const output = document.querySelector("#playground-output");
  const status = document.querySelector("#runtime-status");
  const runButton = document.querySelector("#run-code");
  if (location.protocol === "file:") {
    status.className = "runtime-status error";
    status.innerHTML = "<i></i> Local server required";
    output.textContent = "The lessons work in this static mode, but the Python playground needs the site served from http://127.0.0.1. Install Python and run main.py to enable it.";
    output.className = "error-output";
    return;
  }
  if (!code.trim()) {
    output.textContent = "Write a little Python first, then run it.";
    output.className = "";
    return;
  }
  runButton.disabled = true;
  runButton.innerHTML = '<span aria-hidden="true">◌</span> Running…';
  status.className = "runtime-status loading";
  status.innerHTML = "<i></i> Starting Python in your browser…";
  output.className = "";
  output.textContent = "Loading Python…";
  try {
    const worker = await getPythonWorker();
    status.className = "runtime-status loading";
    status.innerHTML = "<i></i> Running code in a sandbox…";
    const result = await new Promise((resolve) => {
      pythonRunResolver = resolve;
      pythonRunTimeout = window.setTimeout(() => {
        stopPythonWorker();
        resolve({ error: true, output: "This run took longer than 5 seconds, so it was stopped. Try simplifying your code." });
      }, 5000);
      worker.postMessage({ code });
    });
    output.textContent = result.output || (result.error
      ? "Python could not run that code. Check the message above."
      : "Code ran without errors. Try print() to display a result.");
    output.className = result.error ? "error-output" : "";
    status.className = "runtime-status ready";
    status.innerHTML = "<i></i> Python is ready";
  } catch (error) {
    output.textContent = error.message || String(error);
    output.className = "error-output";
    status.className = "runtime-status error";
    status.innerHTML = "<i></i> There was a problem running that code";
  } finally {
    runButton.disabled = false;
    runButton.innerHTML = '<span aria-hidden="true">▶</span> Run code';
  }
}

document.querySelectorAll("[data-start]").forEach((button) => {
  button.addEventListener("click", () => startLesson(button.dataset.start));
});
document.querySelectorAll("[data-panel]").forEach((button) => {
  button.addEventListener("click", () => openPanel(button.dataset.panel));
});
document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});
document.querySelector("#lesson-submit").addEventListener("click", submitAnswer);
document.querySelector("#course-search").addEventListener("input", renderCourseCards);
document.querySelector("#all-courses-button").addEventListener("click", () => {
  document.querySelector("#courses").scrollIntoView({ behavior: "smooth" });
});
document.querySelectorAll(".filter-chip").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("selected", chip === button));
    renderCourseCards();
  });
});
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});
document.querySelector("#run-code").addEventListener("click", runPythonCode);
document.querySelector("#reset-code").addEventListener("click", () => {
  document.querySelector("#code-editor").value = starterCode;
  document.querySelector("#playground-output").textContent = "Your output will show up here.";
  document.querySelector("#playground-output").className = "";
  updateEditorGutter();
});
document.querySelector("#clear-output").addEventListener("click", () => {
  document.querySelector("#playground-output").textContent = "";
  document.querySelector("#playground-output").className = "";
});
document.querySelector("#code-editor").addEventListener("input", updateEditorGutter);
document.querySelector("#code-editor").addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;
  event.preventDefault();
  const editor = event.currentTarget;
  const start = editor.selectionStart;
  const end = editor.selectionEnd;
  editor.setRangeText("    ", start, end, "end");
  updateEditorGutter();
});

function updateEditorGutter() {
  const editor = document.querySelector("#code-editor");
  const lines = editor.value.split("\n").length;
  document.querySelector("#editor-gutter").textContent = Array.from({ length: Math.max(5, lines) }, (_, index) => index + 1).join("\n");
}

refreshDashboard();
updateEditorGutter();
