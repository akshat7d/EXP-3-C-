// ✅ Base Class: Person
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  // Method to display basic info
  displayInfo() {
    console.log(`Name: ${this.name}, Age: ${this.age}`);
  }
}

// ✅ Subclass: Student
class Student extends Person {
  constructor(name, age, course) {
    super(name, age); // call parent constructor
    this.course = course;
  }

  // Override displayInfo to include course
  displayInfo() {
    console.log(
      `Student Name: ${this.name}, Age: ${this.age}, Course: ${this.course}`
    );
  }
}

// ✅ Subclass: Teacher
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age); // call parent constructor
    this.subject = subject;
  }

  // Override displayInfo to include subject
  displayInfo() {
    console.log(
      `Teacher Name: ${this.name}, Age: ${this.age}, Subject: ${this.subject}`
    );
  }
}

// ✅ Create instances
const student1 = new Student("Alice", 20, "Computer Science");
const teacher1 = new Teacher("Mr. John", 45, "Mathematics");

// ✅ Call methods
student1.displayInfo(); // Student Name: Alice, Age: 20, Course: Computer Science
teacher1.displayInfo(); // Teacher Name: Mr. John, Age: 45, Subject: Mathematics

// ✅ Demonstrate base class usage
const person1 = new Person("Bob", 30);
person1.displayInfo(); // Name: Bob, Age: 30
