class Exam {
  constructor(studentName, marks) {
    this.studentName = studentName;
    this.marks = marks;
  }

  displayExam() {
    console.log(`Student Name: ${this.studentName}, Marks: ${this.marks}`);
  }
}

const exam1 = new Exam("Mathew", 85);
const exam2 = new Exam("John", 90);
exam1.displayExam();
exam2.displayExam();
