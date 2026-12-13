function validateLogin(login, password) {
  if (login === "" || password === "") {
    return "Заполните оба поля";
  }

  if (login === "ivanov" && password === "student123") {
    return "Добро пожаловать!";
  }

  return "Неверный логин или пароль";
}

const grades = [
  { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
  { subject: "Базы данных", semester: 3, grade: 4 },
  { subject: "Математика", semester: 3, grade: 4 },
  { subject: "Физическая культура", semester: 4, grade: 5 },
  { subject: "Экономика", semester: 4, grade: 4 },
  { subject: "История", semester: 4, grade: 4 }
];

function getGradesBySemester(grades, semester) {
  return grades.filter(item => item.semester === semester);
}

function getAverageGrade(grades) {
  if (grades.length === 0) {
    return 0;
  }

  return grades.reduce((sum, item) => sum + item.grade, 0) / grades.length;
}

function getSemesterAverage(grades, semester) {
  return getAverageGrade(getGradesBySemester(grades, semester));
}

function getTopSubjects(grades) {
  const maxGrade = Math.max(...grades.map(item => item.grade));
  return grades.filter(item => item.grade === maxGrade);
}

console.log(validateLogin("", ""));
console.log(validateLogin("ivanov", "wrong"));
console.log(validateLogin("ivanov", "student123"));
console.log("Все оценки:");
console.table(grades);
for (const semester of [3, 4]) {
  const average = getSemesterAverage(grades, semester);
  console.log(`Средний балл за ${semester}-й семестр: ${average.toFixed(2)}`);
}

const topSubjects = getTopSubjects(grades);
console.log("Наивысшая оценка:", topSubjects[0].grade);
console.log("Предметы с этой оценкой:", topSubjects.map(item => item.subject).join(", "));
console.log("Средний балл за учебный год (3-й и 4-й семестры):", getAverageGrade(grades).toFixed(2));
