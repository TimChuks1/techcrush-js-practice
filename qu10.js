let students = [
  { name: "Obi", score: 80 },
  { name: "Amara", score: 88 },
  { name: "John", score: 60 },
  { name: "Esther", score: 98 },
];

const summarizeStudent = students.map((student) => {
  const gradeScore = (score) => {
    if (score >= 80) {
      return "A";
    } else {
      return "B";
    }
  };
  return `${student.name} scored ${student.score} - Grade: ${gradeScore(student.score)}`;
});
console.log(summarizeStudent);
