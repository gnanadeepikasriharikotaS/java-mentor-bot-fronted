export const roadmapTopics = [
  {
    id: "basics",
    title: "Java Basics",
    description: "Establish your foundations with language syntax, compilation, primitive types, and control flow.",
    subtopics: [
      "JDK, JRE, and JVM Architecture",
      "Variables & Primitive Data Types",
      "Operators & Expressions",
      "Control Flow Statements (if-else, switch, loops)",
      "Arrays and String Manipulation"
    ],
    difficulty: "Beginner"
  },
  {
    id: "oop",
    title: "OOP",
    description: "Learn Object-Oriented paradigms that organize Java classes, objects, and abstract models.",
    subtopics: [
      "Classes, Objects, and Constructors",
      "Inheritance (extends vs super)",
      "Polymorphism (Method Overriding & Overloading)",
      "Encapsulation (Access Modifiers & Getters/Setters)",
      "Abstraction (Abstract Classes vs Interfaces)"
    ],
    difficulty: "Beginner / Intermediate"
  },
  {
    id: "collections",
    title: "Collections",
    description: "Master Java's built-in data structures for managing collections of values efficiently.",
    subtopics: [
      "List Interface (ArrayList vs LinkedList)",
      "Set Interface (HashSet, LinkedHashSet, TreeSet)",
      "Map Interface (HashMap, LinkedHashMap, TreeMap)",
      "Queue & Deque APIs",
      "Sorting (Comparable vs Comparator)"
    ],
    difficulty: "Intermediate"
  },
  {
    id: "jdbc",
    title: "JDBC",
    description: "Connect your Java code to relational databases using standard drivers and queries.",
    subtopics: [
      "DriverManager and DataSource configurations",
      "Statement vs PreparedStatement",
      "Reading data using ResultSet",
      "Transaction Management & Commits",
      "Batch Updates for SQL Performance"
    ],
    difficulty: "Intermediate"
  },
  {
    id: "springboot",
    title: "Spring Boot",
    description: "Build production-ready, dependency-injected microservices and web controllers.",
    subtopics: [
      "Dependency Injection & IoC Container",
      "Building RESTful Web Controllers (@RestController)",
      "@SpringBootApplication & Auto-Configurations",
      "Spring Data JPA & Repositories",
      "Spring Boot Application Properties & Profiles"
    ],
    difficulty: "Advanced"
  },
  {
    id: "microservices",
    title: "Microservices",
    description: "Scale applications with cloud routing, discovery, and distributed service configurations.",
    subtopics: [
      "Service Discovery with Spring Cloud Eureka",
      "API Gateway Routing & Filters",
      "Distributed Configurations (Spring Cloud Config)",
      "Inter-service Communication (Feign Client)",
      "Circuit Breaker & Fallbacks (Resilience4j)"
    ],
    difficulty: "Advanced"
  }
];
