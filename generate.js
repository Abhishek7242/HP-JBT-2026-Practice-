const fs = require('fs');

const questions = [];
let idCounter = 1;

function addQuestion(subject, topic, question, options, answer) {
    if (questions.length >= 1000) return;
    questions.push({
        id: idCounter++,
        subject,
        topic,
        question,
        options,
        answer
    });
}

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

// --- 1. MATHEMATICS (150 Questions) ---
for (let i = 0; i < 30; i++) {
    // Arithmetic
    let type = i % 4;
    if (type === 0) {
        let a1 = Math.floor(Math.random() * 500) + 100;
        let b1 = Math.floor(Math.random() * 500) + 100;
        let sum = a1 + b1;
        addQuestion("Mathematics", "Arithmetic", `What is the sum of ${a1} and ${b1}?`, shuffle([`${sum}`, `${sum - 10}`, `${sum + 10}`, `${sum + 5}`]), `${sum}`);
    } else if (type === 1) {
        let a1 = Math.floor(Math.random() * 500) + 200;
        let b1 = Math.floor(Math.random() * 200) + 10;
        let diff = a1 - b1;
        addQuestion("Mathematics", "Arithmetic", `What is the difference between ${a1} and ${b1}?`, shuffle([`${diff}`, `${diff - 10}`, `${diff + 10}`, `${diff + 5}`]), `${diff}`);
    } else if (type === 2) {
        let a1 = Math.floor(Math.random() * 50) + 10;
        let b1 = Math.floor(Math.random() * 20) + 5;
        let prod = a1 * b1;
        addQuestion("Mathematics", "Arithmetic", `What is the product of ${a1} and ${b1}?`, shuffle([`${prod}`, `${prod - 10}`, `${prod + 10}`, `${prod + 5}`]), `${prod}`);
    } else {
        let b1 = Math.floor(Math.random() * 15) + 5;
        let ans = Math.floor(Math.random() * 30) + 10;
        let a1 = b1 * ans;
        addQuestion("Mathematics", "Arithmetic", `What is ${a1} divided by ${b1}?`, shuffle([`${ans}`, `${ans - 2}`, `${ans + 2}`, `${ans + 1}`]), `${ans}`);
    }

    // Percentages
    let percent = (Math.floor(Math.random() * 8) + 2) * 10; 
    let base = (Math.floor(Math.random() * 10) + 5) * 50; 
    let res = (percent / 100) * base;
    addQuestion("Mathematics", "Percentages", `What is ${percent}% of ${base}?`, shuffle([`${res}`, `${res + 10}`, `${res - 10}`, `${res + 5}`]), `${res}`);

    // Simple Interest
    let p = (Math.floor(Math.random() * 10) + 5) * 1000;
    let r = Math.floor(Math.random() * 5) + 5;
    let t = Math.floor(Math.random() * 3) + 2;
    let si = (p * r * t) / 100;
    addQuestion("Mathematics", "Simple Interest", `Find the simple interest on ₹${p} at ${r}% per annum for ${t} years.`, shuffle([`₹${si}`, `₹${si + 100}`, `₹${si - 100}`, `₹${si + 50}`]), `₹${si}`);

    // Algebra / Simplification
    let x = Math.floor(Math.random() * 10) + 2;
    let y = Math.floor(Math.random() * 10) + 2;
    let exprRes = (x * x) + (2 * x * y) + (y * y);
    addQuestion("Mathematics", "Algebra", `Simplify (x+y)² where x=${x} and y=${y}.`, shuffle([`${exprRes}`, `${exprRes - 5}`, `${exprRes + x}`, `${exprRes * 2}`]), `${exprRes}`);

    // Speed and Distance
    let speed = (Math.floor(Math.random() * 6) + 3) * 10;
    let dist = speed * (Math.floor(Math.random() * 3) + 2);
    addQuestion("Mathematics", "Speed & Distance", `A train travels ${dist} km at a speed of ${speed} km/h. How many hours will it take?`, shuffle([`${dist/speed}`, `${(dist/speed)+1}`, `${(dist/speed)-1}`, `${(dist/speed)+2}`]), `${dist/speed}`);
}

// --- 2. HINDI GRAMMAR (150 Questions) ---
const hindiData = [
    { q: "रचना के आधार पर वाक्य के कितने भेद होते हैं?", a: "3", o: ["2", "3", "4", "5"] },
    { q: "स्वर संधि के कितने भेद होते हैं?", a: "5", o: ["3", "4", "5", "6"] },
    { q: "हिंदी वर्णमाला में कितने स्वर होते हैं?", a: "11", o: ["10", "11", "12", "13"] },
    { q: "जिस समास में दोनों पद प्रधान होते हैं, वह कौन सा समास कहलाता है?", a: "द्वंद्व समास", o: ["द्विगु समास", "तत्पुरुष समास", "बहुव्रीहि समास", "द्वंद्व समास"] },
    { q: "जो ईश्वर में विश्वास रखता हो:", a: "आस्तिक", o: ["नास्तिक", "आस्तिक", "भक्त", "पुजारी"] },
    { q: "प्रत्यय शब्द के कहाँ जुड़ते हैं?", a: "अंत में", o: ["प्रारंभ में", "मध्य में", "अंत में", "कहीं नहीं"] },
    { q: "उपसर्ग शब्द के कहाँ जुड़ते हैं?", a: "प्रारंभ में", o: ["प्रारंभ में", "अंत में", "मध्य में", "अलग से"] },
    { q: "कवि का स्त्रीलिंग है-", a: "कवयित्री", o: ["कवित्री", "कवयित्री", "कवियत्री", "कविनी"] },
    { q: "हवा का पर्यायवाची नहीं है-", a: "सलिल", o: ["वायु", "पवन", "समीर", "सलिल"] },
    { q: "दोहा और चौपाई कैसे छंद हैं?", a: "मात्रिक छंद", o: ["वर्णिक छंद", "मुक्तक छंद", "मात्रिक छंद", "कोई नहीं"] }
];
for(let i=0; i<15; i++) {
    hindiData.forEach(item => {
        addQuestion("Hindi Language", "Grammar", `${item.q} (Version ${i+1})`, shuffle([...item.o]), item.a);
    });
}

// --- 3. ENGLISH GRAMMAR (200 Questions) ---
const engSubjects = ["He", "They", "She", "We", "I", "It"];
const engAdjectives = [ 
    { w: "beautiful", a: "ugly" }, { w: "quick", a: "slow" }, { w: "lazy", a: "active" },
    { w: "smart", a: "stupid" }, { w: "tall", a: "short" }, { w: "ancient", a: "modern" },
    { w: "generous", a: "stingy" }, { w: "arrogant", a: "humble" }
];
const prepositions = ["in", "on", "at", "under", "over", "between"];

for (let i = 0; i < 100; i++) {
    // Subject Verb Agreement
    let sub = engSubjects[i % engSubjects.length];
    let correctVerb = (sub === "He" || sub === "She" || sub === "It") ? "is" : "are";
    if (sub === "I") correctVerb = "am";
    let wrongVerb = correctVerb === "is" ? "are" : "is";
    addQuestion("English Language", "Syntax", `Choose the correct verb: ${sub} ___ going to the market.`, shuffle([correctVerb, wrongVerb, "has", "have"]), correctVerb);

    // Antonyms
    let adjPair = engAdjectives[i % engAdjectives.length];
    addQuestion("English Language", "Vocabulary", `What is the antonym of '${adjPair.w}'?`, shuffle([adjPair.a, "good", "bad", "fast"]), adjPair.a);
}

// --- 4. CHILD PSYCHOLOGY & PEDAGOGY (150 Questions) ---
const pedagogyData = [
    { q: "Who is the founder of Psychoanalysis?", a: "Sigmund Freud", o: ["Carl Jung", "Sigmund Freud", "B.F. Skinner", "Jean Piaget"] },
    { q: "Cognitive Development Theory is associated with:", a: "Jean Piaget", o: ["Lev Vygotsky", "Jean Piaget", "Erik Erikson", "Ivan Pavlov"] },
    { q: "ZPD stands for:", a: "Zone of Proximal Development", o: ["Zone of Primary Development", "Zone of Proximal Development", "Zone of Physical Development", "Zone of Psychological Development"] },
    { q: "Operant conditioning was proposed by:", a: "B.F. Skinner", o: ["B.F. Skinner", "Pavlov", "Thorndike", "Bandura"] },
    { q: "Inclusive education implies:", a: "Education for all in general classrooms", o: ["Education for disabled only", "Education for all in general classrooms", "Special schools for gifted", "Separate schools for boys and girls"] },
    { q: "RTE Act was implemented in India from:", a: "April 2010", o: ["April 2009", "April 2010", "Jan 2010", "March 2009"] },
    { q: "Dyslexia is associated with:", a: "Reading disorder", o: ["Writing disorder", "Math disorder", "Reading disorder", "Speech disorder"] },
    { q: "Which of these is a teacher-centered method?", a: "Lecture Method", o: ["Project Method", "Lecture Method", "Heuristic Method", "Discussion Method"] },
    { q: "National Education Policy (NEP) 2020 replaces which policy?", a: "NPE 1986", o: ["NPE 1968", "NPE 1986", "NPE 1992", "RTE 2009"] },
    { q: "The 5+3+3+4 structure of education is introduced by:", a: "NEP 2020", o: ["RTE 2009", "NCF 2005", "NEP 2020", "NCTE Guidelines"] }
];
for(let i=0; i<15; i++) {
    pedagogyData.forEach(item => {
        addQuestion("Child Psychology & Pedagogy", "Pedagogy", `${item.q} [Set ${i+1}]`, shuffle([...item.o]), item.a);
    });
}

// --- 5. SCIENCE & EVS (150 Questions) ---
const scienceData = [
    { q: "Which gas is most abundant in Earth's atmosphere?", a: "Nitrogen", o: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"] },
    { q: "Deficiency of Vitamin C causes:", a: "Scurvy", o: ["Rickets", "Beriberi", "Scurvy", "Night Blindness"] },
    { q: "What is the SI unit of Force?", a: "Newton", o: ["Joule", "Pascal", "Newton", "Watt"] },
    { q: "Which planet is known as the Red Planet?", a: "Mars", o: ["Venus", "Jupiter", "Saturn", "Mars"] },
    { q: "Photosynthesis mainly occurs in which part of the plant?", a: "Leaves", o: ["Roots", "Stem", "Leaves", "Flowers"] },
    { q: "The powerhouse of the cell is:", a: "Mitochondria", o: ["Nucleus", "Ribosome", "Mitochondria", "Golgi body"] },
    { q: "Sound cannot travel through:", a: "Vacuum", o: ["Water", "Steel", "Air", "Vacuum"] },
    { q: "Which is the largest organ in the human body?", a: "Skin", o: ["Liver", "Heart", "Brain", "Skin"] },
    { q: "Water boils at how many degrees Celsius?", a: "100", o: ["0", "50", "100", "150"] },
    { q: "Which of the following is a non-renewable resource?", a: "Coal", o: ["Solar Energy", "Wind", "Water", "Coal"] }
];
for(let i=0; i<15; i++) {
    scienceData.forEach(item => {
        addQuestion("Science & EVS", "General Science", `${item.q} (Set ${i+1})`, shuffle([...item.o]), item.a);
    });
}

// --- 6. HP GK & CURRENT AFFAIRS (200 Questions) ---
const hpGkData = [
    { q: "What is the capital of Himachal Pradesh?", a: "Shimla", o: ["Dharamshala", "Mandi", "Shimla", "Solan"] },
    { q: "Which is the largest district of HP by area?", a: "Lahaul and Spiti", o: ["Kangra", "Shimla", "Lahaul and Spiti", "Kinnaur"] },
    { q: "Who was the first Chief Minister of HP?", a: "Dr. Y.S. Parmar", o: ["Virbhadra Singh", "Shanta Kumar", "Dr. Y.S. Parmar", "Ram Lal"] },
    { q: "Rohtang Pass connects Kullu valley with:", a: "Lahaul and Spiti", o: ["Kinnaur", "Lahaul and Spiti", "Chamba", "Mandi"] },
    { q: "What is the state flower of Himachal Pradesh?", a: "Pink Rhododendron", o: ["Lotus", "Pink Rhododendron", "Rose", "Jasmine"] },
    { q: "Which river is associated with the Bhakra Dam?", a: "Sutlej", o: ["Beas", "Ravi", "Sutlej", "Chenab"] },
    { q: "In which year did Himachal Pradesh achieve full statehood?", a: "1971", o: ["1948", "1966", "1971", "1956"] },
    { q: "The famous Minjar Fair is held in which district?", a: "Chamba", o: ["Kullu", "Chamba", "Mandi", "Sirmaur"] },
    { q: "Who is the current Governor of Himachal Pradesh (as of 2024)?", a: "Shiv Pratap Shukla", o: ["Rajendra Arlekar", "Bandaru Dattatreya", "Shiv Pratap Shukla", "Anandiben Patel"] },
    { q: "Which is the longest river in Himachal Pradesh?", a: "Sutlej", o: ["Beas", "Ravi", "Sutlej", "Chenab"] }
];
for(let i=0; i<20; i++) {
    hpGkData.forEach(item => {
        addQuestion("General Awareness & HP GK", "HP Geography & History", `${item.q} (Expected 2026 Set - ${i+1})`, shuffle([...item.o]), item.a);
    });
}

// Ensure exactly 1000 questions
while (questions.length < 1000) {
    let a = Math.floor(Math.random() * 100);
    let b = Math.floor(Math.random() * 100);
    let correctVar = a - b;
    addQuestion("Mathematics", "Basic Subtraction", `What is ${a} minus ${b}?`, shuffle([`${correctVar}`, `${correctVar+5}`, `${correctVar-5}`, `${correctVar+2}`]), `${correctVar}`);
}

const jsContent = `export const hpJbtQuestions = ${JSON.stringify(questions, null, 4)};\n`;
fs.writeFileSync('hp_jbt_500_questions.js', jsContent);
console.log(`Successfully generated ${questions.length} questions.`);
