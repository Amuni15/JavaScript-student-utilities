const students = [
    { name: "Hana", score: 90, track: "Frontend" },
    { name: "Dawit", score: 72, track: "Backend" },
    { name: "Sara", score: 85, track: "Frontend" },
    { name: "Samuel", score: 58, track: "Backend" }
];

// 1. Calculate Grade
const calculateGrade = (score) => {
    if (score >= 90) return "A";
    else if (score >= 80) return "B";
    else if (score >= 70) return "C";
    else return "F";
};

// 2. Filter Students
const filterStudents = (students, minScore) => {
    return students.filter(s => s.score >= minScore);
};

// 3. Average Score
const averageScore = (students) => {
    if (students.length === 0) return 0;

    const scores = students.map(s => s.score);
    const total = scores.reduce((sum, n) => sum + n, 0);

    return Number((total / students.length).toFixed(2));
};

// 4. Search By Name
const searchByName = (students, query) => {
    return students.filter(s =>
        s.name.toLowerCase().includes(query.toLowerCase())
    );
};

// 5. Get Summary
const getSummary = (students) => {
    const scores = students.map(s => s.score);

    return {
        total: students.length,
        average: averageScore(students),
        highest: scores.length ? Math.max(...scores) : 0,
        lowest: scores.length ? Math.min(...scores) : 0
    };
};

// TEST ALL FIVE FUNCTIONS
console.log("1. Grade:", calculateGrade(85));
console.log("2. Filter:", filterStudents(students, 80));
console.log("3. Average:", averageScore(students));
console.log("4. Search:", searchByName(students, "sam"));
console.log("5. Summary:", getSummary(students));