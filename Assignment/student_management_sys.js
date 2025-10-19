function studentManager() {
  // Initial list of students
  const students = [
    { name: 'Vandana', marks: 100, section: 'ECE' },
    { name: 'Reyanshi', marks: 99, section: 'ECE' },
    { name: 'Deepika', marks: 98, section: 'IT' },
    { name: 'Naman', marks: 50, section: 'IT' }
  ];

  return {
    getStudents(section) {
      return students.filter(student => student.section === section);
    },

    getAvg(section) {
      const sectionStudents = students.filter(student => student.section === section);
      if (sectionStudents.length === 0) return 0;

      const totalMarks = sectionStudents.reduce((sum, student) => sum + student.marks, 0);
      return totalMarks / sectionStudents.length;
    },

    addStudent(name, marks = 0, section) {
      if (!name || !section) return; 
      students.push({ name, marks, section });
    },

    updateMarks(name, marks) {
      const student = students.find(s => s.name === name);
      if (student) {
        student.marks = marks;
      }
    }
  };
}
