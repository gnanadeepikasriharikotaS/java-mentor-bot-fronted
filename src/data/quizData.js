export const quizQuestions = [
  // Java Basics
  {
    id: 1,
    topic: "Java Basics",
    question: "Which of the following is NOT a primitive data type in Java?",
    options: ["int", "double", "boolean", "String"],
    answerIndex: 3,
    explanation: "String is a class in Java (java.lang.String) and therefore a reference type, whereas 'int', 'double', and 'boolean' are primitive data types."
  },
  {
    id: 2,
    topic: "Java Basics",
    question: "What is the size of a float variable in Java?",
    options: ["8 bits", "16 bits", "32 bits", "64 bits"],
    answerIndex: 2,
    explanation: "A float variable in Java is a single-precision 32-bit IEEE 754 floating point number."
  },
  {
    id: 3,
    topic: "Java Basics",
    question: "Which keyword is used to prevent a variable from being re-assigned in Java?",
    options: ["const", "final", "static", "volatile"],
    answerIndex: 1,
    explanation: "The 'final' keyword in Java is used to declare constants. Once a final variable is initialized, its value cannot be changed."
  },

  // OOP
  {
    id: 4,
    topic: "OOP",
    question: "Which OOP concept is primarily achieved by using interfaces and abstract classes in Java?",
    options: ["Polymorphism", "Encapsulation", "Abstraction", "Inheritance"],
    answerIndex: 2,
    explanation: "Abstraction is the process of hiding implementation details and showing only the essential features of an object. In Java, interfaces and abstract classes are used to achieve abstraction."
  },
  {
    id: 5,
    topic: "OOP",
    question: "What is method overloading in Java?",
    options: [
      "Defining multiple methods with the same name but different signatures in the same class",
      "Redefining a method of the parent class in the child class",
      "Running a method inside multiple threads simultaneously",
      "Calling a private method from outside the class"
    ],
    answerIndex: 0,
    explanation: "Method overloading is a compile-time polymorphism where multiple methods in the same class share the same name but have different parameter lists (signatures)."
  },
  {
    id: 6,
    topic: "OOP",
    question: "Which keyword is used to refer to a direct parent class object or constructor in Java?",
    options: ["this", "super", "parent", "class"],
    answerIndex: 1,
    explanation: "The 'super' keyword in Java is a reference variable used to refer to immediate parent class objects, invoke parent methods, or call parent constructors."
  },

  // Collections
  {
    id: 7,
    topic: "Collections",
    question: "Which Collection interface allows duplicate elements and maintains their insertion order?",
    options: ["Set", "List", "Map", "Queue"],
    answerIndex: 1,
    explanation: "A List is an ordered collection (also known as a sequence) that allows duplicate elements and maintains insertion order."
  },
  {
    id: 8,
    topic: "Collections",
    question: "Which Set implementation in Java maintains elements in ascending sorted order?",
    options: ["HashSet", "LinkedHashSet", "TreeSet", "SortedHashSet"],
    answerIndex: 2,
    explanation: "TreeSet stores elements in a Red-Black tree structure and sorts elements in their natural ascending order, or using a custom Comparator."
  },
  {
    id: 9,
    topic: "Collections",
    question: "Which of the following is true about HashMap and Hashtable in Java?",
    options: [
      "Hashtable allows null keys and HashMap does not",
      "HashMap is synchronized, whereas Hashtable is not",
      "HashMap allows one null key and multiple null values, whereas Hashtable is synchronized and does not allow null keys or values",
      "HashMap is slower than Hashtable due to synchronization"
    ],
    answerIndex: 2,
    explanation: "HashMap is unsynchronized, faster, and allows one null key and multiple null values. Hashtable is synchronized, thread-safe, slower, and does not allow any null keys or values."
  },

  // Exception Handling
  {
    id: 10,
    topic: "Exception Handling",
    question: "Which block is guaranteed to execute after a try-catch block, regardless of whether an exception occurred?",
    options: ["finally", "catch", "final", "finalize"],
    answerIndex: 0,
    explanation: "The 'finally' block always executes when the try block exits, ensuring clean-up code (like closing streams) runs even if an exception is thrown."
  },
  {
    id: 11,
    topic: "Exception Handling",
    question: "What is the difference between 'throw' and 'throws' keywords in Java?",
    options: [
      "'throw' is for checked exceptions; 'throws' is for unchecked exceptions",
      "'throw' is used to explicitly throw an exception; 'throws' is declared in the method signature to specify exceptions it might throw",
      "'throws' is used inside a block; 'throw' is used in a method header",
      "There is no difference; they are interchangeable"
    ],
    answerIndex: 1,
    explanation: "'throw' is a statement used to throw an instance of Throwable. 'throws' is a clause in a method declaration warning caller methods of potential thrown exceptions."
  },
  {
    id: 12,
    topic: "Exception Handling",
    question: "Which class is the ultimate superclass of all errors and exceptions in the Java language?",
    options: ["java.lang.Exception", "java.lang.Throwable", "java.lang.RuntimeException", "java.lang.Error"],
    answerIndex: 1,
    explanation: "java.lang.Throwable is the root class of the Java Exception hierarchy. Both java.lang.Exception and java.lang.Error inherit directly from it."
  },

  // Multithreading
  {
    id: 13,
    topic: "Multithreading",
    question: "Which interface is designed to represent a task that can be executed concurrently by a thread and does not return a value?",
    options: ["Callable", "Runnable", "Thread", "Executor"],
    answerIndex: 1,
    explanation: "The 'Runnable' interface has a single 'run' method that doesn't return a value or throw checked exceptions. 'Callable' can return a value and throw checked exceptions."
  },
  {
    id: 14,
    topic: "Multithreading",
    question: "Which keyword prevents concurrent thread access to a block or method, ensuring mutual exclusion?",
    options: ["volatile", "synchronized", "transient", "strictfp"],
    answerIndex: 1,
    explanation: "The 'synchronized' keyword in Java prevents thread interference and memory consistency errors by locking the object/class monitor."
  },
  {
    id: 15,
    topic: "Multithreading",
    question: "What state is a thread in after calling its 'start()' method, but before the CPU scheduler selects it to run?",
    options: ["NEW", "RUNNABLE", "BLOCKED", "WAITING"],
    answerIndex: 1,
    explanation: "A thread is in the RUNNABLE state after start() is called. It is ready to run and waiting for CPU resource allocation."
  },

  // Spring Boot
  {
    id: 16,
    topic: "Spring Boot",
    question: "Which annotation is a combination of @Controller and @ResponseBody?",
    options: ["@RestController", "@Service", "@Repository", "@Component"],
    answerIndex: 0,
    explanation: "@RestController is a convenience annotation that combines @Controller (registers class as a bean/controller) and @ResponseBody (serializes return objects into HTTP response body, e.g. JSON)."
  },
  {
    id: 17,
    topic: "Spring Boot",
    question: "What is Dependency Injection (DI) in Spring Boot?",
    options: [
      "Injecting database SQL code directly into controller classes",
      "A pattern where objects define their dependencies and the container injects them at runtime",
      "A technique to increase network bandwidth of HTTP requests",
      "Inserting Java code dynamically during class loading"
    ],
    answerIndex: 1,
    explanation: "Dependency Injection is an implementation of Inversion of Control (IoC) where dependencies are provided (injected) by the Spring container at runtime, reducing coupling."
  },
  {
    id: 18,
    topic: "Spring Boot",
    question: "Which file is the default configuration file for a Spring Boot application?",
    options: ["web.xml", "pom.xml", "application.properties", "settings.gradle"],
    answerIndex: 2,
    explanation: "application.properties (or application.yml) is the default configuration file auto-detected by Spring Boot to configure database URLs, server port, etc."
  }
];
