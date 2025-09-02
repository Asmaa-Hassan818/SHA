const quizzes = {
    html: {
        title: "HTML Quiz",
        questions: [
            {
                question: "What is the correct element for creating a hyperlink in HTML?",
                options: ["<link>", "<a>", "<href>", "<url>"],
                answer: "<a>"
            },
            {
                question: "Which of the following elements is used to create an unordered list?",
                options: ["<ol>", "<ul>", "<li>", "<list>"],
                answer: "<ul>"
            },
            {
                question: "Which element is used to embed an image in an HTML page?",
                options: ["<img>", "<picture>", "<image>", "<src>"],
                answer: "<img>"
            },
            {
                question: "Which attribute is used to specify alternative text for an image?",
                options: ["title", "src", "alt", "href"],
                answer: "alt"
            },
            {
                question: "What is the correct element for creating the largest heading?",
                options: ["<h6>", "<heading>", "<h1>", "<head>"],
                answer: "<h1>"
            }
        ]
    },
    css: {
        title: "CSS Quiz",
        questions: [
            {
                question: "What is the correct way to reference an element by its ID in CSS?",
                options: [".element", "*element", "#element", "element"],
                answer: "#element"
            },
            {
                question: "Which property is used to change the text color?",
                options: ["text-color", "font-color", "color", "text-style"],
                answer: "color"
            },
            {
                question: "Which property is used to define the space between the element's border and its content?",
                options: ["margin", "border", "spacing", "padding"],
                answer: "padding"
            },
            {
                question: "How would you make all elements with class 'active' appear in red?",
                options: ["active {color: red;}", ".active {color: red;}", "#active {color: red;}", "*active {color: red;}"],
                answer: ".active {color: red;}"
            },
            {
                question: "Which value makes an element invisible but still takes up space in the layout?",
                options: ["display: none;", "visibility: hidden;", "opacity: 0;", "hidden: true;"],
                answer: "visibility: hidden;"
            }
        ]
    },
    javascript: {
        title: "JavaScript Quiz",
        questions: [
            {
                question: "How do you declare a variable in JavaScript that cannot be reassigned?",
                options: ["var", "let", "const", "variable"],
                answer: "const"
            },
            {
                question: "What is the output of: console.log(2 + '2')?",
                options: ["4", "22", "'22'", "undefined"],
                answer: "22"
            },
            {
                question: "Which function is used to execute code after a specified delay?",
                options: ["setInterval()", "setTimeout()", "delay()", "wait()"],
                answer: "setTimeout()"
            },
            {
                question: "Which value represents 'nothing' or 'no value' in JavaScript?",
                options: ["0", "null", "undefined", "All of the above"],
                answer: "All of the above"
            },
            {
                question: "How would you check if variable 'x' is a number?",
                options: ["typeof x === 'number'", "x.isNumber()", "x.typeOf('number')", "isNumber(x)"],
                answer: "typeof x === 'number'"
            }
        ]
    },
    python: {
        title: "Python Quiz",
        questions: [
            {
                question: "How do you declare a function in Python?",
                options: ["function myFunc():", "def myFunc():", "create myFunc():", "myFunc():"],
                answer: "def myFunc():"
            },
            {
                question: "What is the output of: print(3 * 'hi')?",
                options: ["hihihi", "3hi", "hi hi hi", "Error"],
                answer: "hihihi"
            },
            {
                question: "Which of the following is used to create a list in Python?",
                options: ["(1, 2, 3)", "[1, 2, 3]", "{1, 2, 3}", "<1, 2, 3>"],
                answer: "[1, 2, 3]"
            },
            {
                question: "How do you open a file for reading in Python?",
                options: ["open('file.txt', 'read')", "open('file.txt', 'r')", "read('file.txt')", "file.open('file.txt')"],
                answer: "open('file.txt', 'r')"
            },
            {
                question: "What is the output of: print(len([1, 2, 3]))?",
                options: ["3", "[1, 2, 3]", "6", "1"],
                answer: "3"
            }
        ]
    },
    gamedev: {
        title: "Game Development Quiz",
        questions: [
            {
                question: "Which of these is NOT a common game development engine?",
                options: ["Unity", "Unreal Engine", "Godot", "Flask"],
                answer: "Flask"
            },
            {
                question: "What does FPS stand for in game development?",
                options: ["First Person Shooter", "Frames Per Second", "File Processing System", "Both A and B"],
                answer: "Both A and B"
            },
            {
                question: "Which programming language is primarily used in Unity?",
                options: ["C#", "Python", "Java", "C++"],
                answer: "C#"
            },
            {
                question: "What is the purpose of a game loop?",
                options: [
                    "To continuously update and render the game",
                    "To create circular levels",
                    "To loop background music",
                    "To handle player input only"
                ],
                answer: "To continuously update and render the game"
            },
            {
                question: "Which of these is a common physics engine used in games?",
                options: ["Box2D", "React", "Django", "TensorFlow"],
                answer: "Box2D"
            },
            {
                question: "What does NPC stand for in game design?",
                options: [
                    "Non-Player Character",
                    "Non-Playable Content",
                    "Network Protocol Controller",
                    "New Player Configuration"
                ],
                answer: "Non-Player Character"
            },
            {
                question: "Which file format is commonly used for 3D models in games?",
                options: [".fbx", ".mp3", ".jpg", ".txt"],
                answer: ".fbx"
            },
            {
                question: "What is the main purpose of collision detection?",
                options: [
                    "To determine when objects intersect",
                    "To detect player cheating",
                    "To optimize graphics",
                    "To manage memory usage"
                ],
                answer: "To determine when objects intersect"
            },
            {
                question: "Which of these is a common game development design pattern?",
                options: ["Singleton", "MVC", "Factory", "All of the above"],
                answer: "All of the above"
            },
            {
                question: "What is procedural generation in games?",
                options: [
                    "Creating content algorithmically",
                    "Generating legal documents",
                    "A type of shader programming",
                    "Automating quality assurance"
                ],
                answer: "Creating content algorithmically"
            },
            {
                question: "Which of these is NOT a common game AI technique?",
                options: [
                    "Finite State Machines",
                    "Behavior Trees",
                    "Neural Networks",
                    "SQL Queries"
                ],
                answer: "SQL Queries"
            },
            {
                question: "What is the purpose of deltaTime in game development?",
                options: [
                    "To make movement frame-rate independent",
                    "To measure network latency",
                    "To calculate time zones",
                    "To track development deadlines"
                ],
                answer: "To make movement frame-rate independent"
            }
        ]
    },
    "generative-art": {
        title: "Generative Art Quiz",
        questions: [
            {
                question: "Which of these is a common library for generative art in JavaScript?",
                options: ["p5.js", "React", "jQuery", "Express"],
                answer: "p5.js"
            },
            {
                question: "What is the primary characteristic of generative art?",
                options: [
                    "Created using algorithms",
                    "Always digital",
                    "Requires AI",
                    "Only uses geometric shapes"
                ],
                answer: "Created using algorithms"
            },
            {
                question: "Which algorithm is commonly used to create organic-looking patterns?",
                options: ["Perlin Noise", "Bubble Sort", "Dijkstra's", "Quick Sort"],
                answer: "Perlin Noise"
            },
            {
                question: "What is the main purpose of randomness in generative art?",
                options: [
                    "To create variation and unpredictability",
                    "To make the art look messy",
                    "To increase file size",
                    "To make the code run faster"
                ],
                answer: "To create variation and unpredictability"
            },
            {
                question: "Which of these artists is famous for generative art?",
                options: ["Vera Molnár", "Pablo Picasso", "Vincent van Gogh", "Salvador Dalí"],
                answer: "Vera Molnár"
            }
        ]
    },
    "xr-development": {
        title: "XR Development Quiz",
        questions: [
            {
                question: "Which of these is NOT a VR headset?",
                options: ["Oculus Quest", "HTC Vive", "PlayStation VR", "iPhone"],
                answer: "iPhone"
            },
            {
                question: "What is the primary difference between AR and VR?",
                options: [
                    "AR overlays digital content on the real world",
                    "VR is only for games",
                    "AR requires a headset",
                    "VR is cheaper to develop"
                ],
                answer: "AR overlays digital content on the real world"
            },
            {
                question: "Which SDK is commonly used for developing Oculus apps?",
                options: ["OVR", "ARKit", "Vuforia", "WebXR"],
                answer: "OVR"
            },
            {
                question: "What is the main challenge in VR locomotion?",
                options: [
                    "Preventing motion sickness",
                    "Creating realistic graphics",
                    "Adding multiplayer support",
                    "Making the headset lighter"
                ],
                answer: "Preventing motion sickness"
            },
            {
                question: "Which technology is essential for hand tracking in VR?",
                options: ["Computer vision", "Blockchain", "SQL databases", "CSS animations"],
                answer: "Computer vision"
            }
        ]
    },
    "procedural-worlds": {
        title: "Procedural Worlds Quiz",
        questions: [
            {
                question: "Which game famously uses procedural generation for its worlds?",
                options: ["Minecraft", "Tetris", "Pac-Man", "Super Mario Bros"],
                answer: "Minecraft"
            },
            {
                question: "What is Perlin noise commonly used for?",
                options: [
                    "Generating natural-looking terrain",
                    "Audio synthesis",
                    "UI design",
                    "Network security"
                ],
                answer: "Generating natural-looking terrain"
            },
            {
                question: "What is the main advantage of procedural generation?",
                options: [
                    "Infinite content variety",
                    "Smaller development teams",
                    "Better graphics quality",
                    "Faster loading times"
                ],
                answer: "Infinite content variety"
            },
            {
                question: "Which algorithm is used for dungeon generation in many roguelikes?",
                options: ["Binary Space Partitioning", "A* Pathfinding", "Dijkstra's", "Quick Sort"],
                answer: "Binary Space Partitioning"
            },
            {
                question: "What is L-system used for in procedural generation?",
                options: [
                    "Creating organic structures like plants",
                    "Generating random numbers",
                    "Optimizing game performance",
                    "Creating UI elements"
                ],
                answer: "Creating organic structures like plants"
            }
        ]
    },
    "interactive-installations": {
        title: "Interactive Installations Quiz",
        questions: [
            {
                question: "What is a common platform for interactive installations?",
                options: ["Arduino", "Photoshop", "Excel", "Word"],
                answer: "Arduino"
            },
            {
                question: "Which sensor is commonly used for detecting motion in interactive installations?",
                options: ["PIR sensor", "Temperature sensor", "Humidity sensor", "Light sensor"],
                answer: "PIR sensor"
            },
            {
                question: "What is the primary goal of interactive art installations?",
                options: [
                    "To engage users through interaction",
                    "To display static artwork",
                    "To optimize software performance",
                    "To store large datasets"
                ],
                answer: "To engage users through interaction"
            },
            {
                question: "Which programming environment is popular for interactive installations?",
                options: ["Processing", "Django", "Flask", "React"],
                answer: "Processing"
            },
            {
                question: "What is a common output device in interactive installations?",
                options: ["LED matrix", "Printer", "Mouse", "Keyboard"],
                answer: "LED matrix"
            }
        ]
    },
    "audio-programming": {
        title: "Audio Programming Quiz",
        questions: [
            {
                question: "Which library is commonly used for audio programming in Python?",
                options: ["PyAudio", "NumPy", "Pandas", "Matplotlib"],
                answer: "PyAudio"
            },
            {
                question: "What is the purpose of a Digital Audio Workstation (DAW)?",
                options: [
                    "To record and edit audio",
                    "To create 3D models",
                    "To manage databases",
                    "To design web pages"
                ],
                answer: "To record and edit audio"
            },
            {
                question: "What does MIDI stand for in audio programming?",
                options: [
                    "Musical Instrument Digital Interface",
                    "Media Input Device Interface",
                    "Music Integration Data Interface",
                    "Modular Instrument Digital Input"
                ],
                answer: "Musical Instrument Digital Interface"
            },
            {
                question: "Which synthesis technique generates sound by combining sine waves?",
                options: [
                    "Additive synthesis",
                    "Subtractive synthesis",
                    "FM synthesis",
                    "Granular synthesis"
                ],
                answer: "Additive synthesis"
            },
            {
                question: "What is the primary function of an audio buffer?",
                options: [
                    "To temporarily store audio data",
                    "To compress audio files",
                    "To convert audio to text",
                    "To display audio waveforms"
                ],
                answer: "To temporarily store audio data"
            }
        ]
    }
};

const quizzesSection = document.getElementById('quizzes-section');
const quizContainer = document.getElementById('quiz-container');
const resultsContainer = document.getElementById('results-container');
const quizNameElement = document.getElementById('quiz-name');
const questionCountElement = document.getElementById('question-count');
const questionTextElement = document.getElementById('question-text');
const optionsContainerElement = document.getElementById('options-container');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const backToQuizzesBtn = document.getElementById('back-to-quizzes');
const finalScoreElement = document.getElementById('final-score');
let currentQuiz = null;
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];

const maxScoreElement = document.getElementById('max-score');
// قيمة data-quiz هي quizId الي موجوده في ال html 
function startQuiz(quizId) {
    currentQuiz = quizzes[quizId];
    userAnswers = Array(currentQuiz.questions.length).fill(null);

    quizNameElement.textContent = currentQuiz.title;
    maxScoreElement.textContent = currentQuiz.questions.length;
    quizzesSection.style.display = 'none';
    quizContainer.style.display = 'block';
    showQuestion();
}
// ال currentQuestion عباره عن السؤال و الاختيارات و الاجابه الصح بس ال question هي راس السؤال بس 
function showQuestion() {
    var currentQuestion = currentQuiz.questions[currentQuestionIndex];
    questionTextElement.textContent = currentQuestion.question;
    questionCountElement.textContent = "Q" + (currentQuestionIndex + 1) + " of " + currentQuiz.questions.length;
    optionsContainerElement.innerHTML = '';
    //  علشان نمسح الاختيارات ف اقدر احط اختيارات جديده 

    currentQuestion.options.forEach(function(option) {
        var optionElement = document.createElement('div');
        optionElement.classList.add('option');
        optionElement.textContent = option;

        if (userAnswers[currentQuestionIndex] === option) {
            optionElement.classList.add('selected');
        }

        optionElement.addEventListener('click', function() {
            selectOption(optionElement, option);
        });
        optionsContainerElement.appendChild(optionElement);
    });

    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.style.display = currentQuestionIndex === currentQuiz.questions.length - 1 ? 'none' : 'block';
    submitBtn.style.display = currentQuestionIndex === currentQuiz.questions.length - 1 ? 'block' : 'none';
}

function selectOption(optionElement, option) {
    var options = document.querySelectorAll('.option');
    options.forEach(function(el) {
        el.classList.remove('selected');
    }); 
    // علشان ميبقاش في حاجات متحددين في نفس الوقت
    optionElement.classList.add('selected');
    userAnswers[currentQuestionIndex] = option;
}   
const resultMessageElement = document.getElementById('result-message');

function showResults() {
    quizContainer.style.display = 'none';
    resultsContainer.style.display = 'block';

    score = 0;
    currentQuiz.questions.forEach(function(q, index) {
        if (userAnswers[index] === q.answer) {
            score++;
        }
    });

    finalScoreElement.textContent = score;
    maxScoreElement.textContent = currentQuiz.questions.length;
}
function backToQuizzes() {
    quizzesSection.style.display = 'block';
    quizContainer.style.display = 'none';
    resultsContainer.style.display = 'none';
}

var startButtons = document.querySelectorAll('.start-quiz-btn');
startButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
        var quizId = btn.getAttribute('data-quiz');
        startQuiz(quizId);
    });
});

prevBtn.addEventListener('click', function() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion();
    }   
});

nextBtn.addEventListener('click', function() {
    if (currentQuestionIndex < currentQuiz.questions.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    }
});

submitBtn.addEventListener('click', showResults);
backToQuizzesBtn.addEventListener('click', backToQuizzes);