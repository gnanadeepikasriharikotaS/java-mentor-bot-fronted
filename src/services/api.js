import axios from 'axios';

// Load webhook URL from environment variables
const WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL || '';

/**
 * Sends a question to the Java AI Mentor endpoint.
 * Falls back to local smart generation if the webhook URL is not defined or the request fails.
 * 
 * @param {string} question - The user's query
 * @param {string} topic - The selected learning topic context
 * @returns {Promise<{ answer: string }>} - The mentor's response
 */
export const askMentor = async (question, topic) => {
  // If webhook URL is set, attempt to make a real network request
  if (WEBHOOK_URL && WEBHOOK_URL.trim() !== '') {
    try {
      const response = await axios.post(WEBHOOK_URL, {
        question,
        topic
      });
      if (response.data && response.data.answer) {
        return { answer: response.data.answer };
      }
      // If response format is different but contains text
      if (response.data && typeof response.data === 'string') {
        return { answer: response.data };
      }
    } catch (error) {
      console.warn("n8n Webhook API request failed. Falling back to local Java Mentor AI response...", error);
    }
  }

  // Smart local mock fallback response delay to simulate typing
  await new Promise(resolve => setTimeout(resolve, 1500));

  const lowerQ = question.toLowerCase();
  
  // Custom response logic
  if (topic === "Java Basics") {
    if (lowerQ.includes("jvm") || lowerQ.includes("jre") || lowerQ.includes("jdk")) {
      return {
        answer: "Excellent question! \n\n- **JVM (Java Virtual Machine)**: Executes the compiled Java bytecode on the host OS.\n- **JRE (Java Runtime Environment)**: Contains the JVM and the core libraries needed to run Java programs.\n- **JDK (Java Development Kit)**: Includes JRE plus compiler (`javac`), debugger, and development tools to build programs.\n\nBasically: **JDK = JRE + Development Tools**, and **JRE = JVM + Library Classes**."
      };
    }
    if (lowerQ.includes("primitive") || lowerQ.includes("data type")) {
      return {
        answer: "Java has **8 primitive data types**:\n1. `byte` (8-bit signed)\n2. `short` (16-bit signed)\n3. `int` (32-bit signed)\n4. `long` (64-bit signed)\n5. `float` (32-bit single-precision floating point)\n6. `double` (64-bit double-precision floating point)\n7. `char` (16-bit Unicode character)\n8. `boolean` (true/false)\n\nAll other types (like `String`, `Array`, and any custom Class) are **Reference Types**."
      };
    }
    if (lowerQ.includes("loop") || lowerQ.includes("for") || lowerQ.includes("while")) {
      return {
        answer: "Java supports three main types of loops:\n1. **`for` loop**: Best when the number of iterations is known beforehand (e.g., `for(int i=0; i<10; i++)`).\n2. **`while` loop**: Continues executing as long as a boolean condition remains true.\n3. **`do-while` loop**: Similar to while, but guarantees the block executes *at least once* before checking the condition."
      };
    }
  }

  if (topic === "OOP") {
    if (lowerQ.includes("polymorphism") || lowerQ.includes("overload") || lowerQ.includes("override")) {
      return {
        answer: "**Polymorphism** (meaning 'many forms') allows objects to be treated as instances of their parent class. In Java, we have:\n\n1. **Compile-time Polymorphism (Method Overloading)**: Same method name, different signatures (parameters) in the same class.\n2. **Runtime Polymorphism (Method Overriding)**: A child class providing a specific implementation of a method already declared in its parent class. This is resolved at runtime."
      };
    }
    if (lowerQ.includes("inheritance") || lowerQ.includes("extends") || lowerQ.includes("implements")) {
      return {
        answer: "**Inheritance** is when a subclass inherits state and behaviors from a superclass using the `extends` keyword. This promotes code reuse.\n\nNote that Java supports **Single Inheritance** for classes (a class can only extend one class) to avoid ambiguity, but a class can implement **multiple interfaces**!"
      };
    }
    if (lowerQ.includes("encapsulation") || lowerQ.includes("private") || lowerQ.includes("getter")) {
      return {
        answer: "**Encapsulation** is the practice of keeping fields within a class private, then exposing them via public **Getter** and **Setter** methods.\n\nThis shields the data from unauthorized direct access or modification from outside the class, enabling data validation and read/write control."
      };
    }
    if (lowerQ.includes("abstraction") || lowerQ.includes("abstract") || lowerQ.includes("interface")) {
      return {
        answer: "**Abstraction** focuses on exposing *what* an object does rather than *how* it does it. In Java, it is achieved via:\n\n- **Abstract Classes**: Can have both abstract (signature only) and concrete (with body) methods. Cannot be instantiated directly.\n- **Interfaces**: Provide a full contract of methods. Since Java 8, interfaces can also contain `default` and `static` implementations."
      };
    }
  }

  if (topic === "Collections") {
    if (lowerQ.includes("list") || lowerQ.includes("arraylist") || lowerQ.includes("linkedlist")) {
      return {
        answer: "A **List** is an ordered collection that permits duplicate values. The two most common implementations are:\n\n- **`ArrayList`**: Backed by a dynamic array. Excellent for random access ($O(1)$) but slower for insertions/deletions in the middle ($O(n)$).\n- **`LinkedList`**: Backed by a doubly-linked list. Quick insertions and deletions ($O(1)$ once target is reached) but slow search/retrieval ($O(n)$)."
      };
    }
    if (lowerQ.includes("set") || lowerQ.includes("hashset") || lowerQ.includes("treeset")) {
      return {
        answer: "A **Set** is a collection that cannot contain duplicate elements. Main implementations:\n\n- **`HashSet`**: Unordered, backed by a HashMap. Offers constant time ($O(1)$) performance for basic operations.\n- **`LinkedHashSet`**: Maintains insertion order of elements.\n- **`TreeSet`**: Elements are sorted in ascending order. Backed by a Red-Black tree, making operations take $O(\\log n)$ time."
      };
    }
    if (lowerQ.includes("map") || lowerQ.includes("hashmap") || lowerQ.includes("hashtable")) {
      return {
        answer: "A **Map** represents key-value associations where keys must be unique. The standard implementations are:\n\n- **`HashMap`**: Fast, unsynchronized, and permits one `null` key and multiple `null` values.\n- **`Hashtable`**: Legacy class, fully synchronized (thread-safe), and does NOT allow any `null` keys or values."
      };
    }
  }

  if (topic === "Exception Handling") {
    if (lowerQ.includes("throw") || lowerQ.includes("throws")) {
      return {
        answer: "Here is the key difference between **`throw`** and **`throws`**:\n\n- **`throw` keyword**: Used to explicitly trigger and throw a specific exception instance in code (e.g. `throw new IllegalArgumentException(\"Invalid input\");`).\n- **`throws` keyword**: Used in a method signature to declare that this method might throw certain exceptions, forcing the caller method to handle or re-declare them."
      };
    }
    if (lowerQ.includes("checked") || lowerQ.includes("unchecked") || lowerQ.includes("runtime")) {
      return {
        answer: "Java exceptions are divided into two main groups:\n\n1. **Checked Exceptions**: Checked at compile time. The compiler forces you to handle them (with try-catch or throws). Inherit from `Exception` (but not `RuntimeException`), e.g., `IOException`, `FileNotFoundException`.\n2. **Unchecked Exceptions (Runtime Exceptions)**: Not checked at compile time. They indicate programming bugs. Inherit from `RuntimeException`, e.g., `NullPointerException`, `ArrayIndexOutOfBoundsException`."
      };
    }
    if (lowerQ.includes("finally")) {
      return {
        answer: "The **`finally`** block is paired with a try-catch block. It is **guaranteed to run** after the try and catch blocks finish, regardless of whether an exception was thrown or handled.\n\nThis is ideal for putting resource-cleanup code (such as closing database connections or files) to prevent memory leaks."
      };
    }
  }

  if (topic === "Multithreading") {
    if (lowerQ.includes("thread") || lowerQ.includes("runnable")) {
      return {
        answer: "In Java, you can create a thread in two main ways:\n\n1. **Extend the `Thread` class**: Override the `run()` method and call `start()` on your Thread instance.\n2. **Implement the `Runnable` interface**: Implement the `run()` method, pass the Runnable instance to a `new Thread(runnable)` constructor, and call `start()`.\n\n**Best practice**: Implement `Runnable` (or `Callable`) because Java only supports single class inheritance, leaving your class free to extend other classes."
      };
    }
    if (lowerQ.includes("synchronized") || lowerQ.includes("lock") || lowerQ.includes("mutex")) {
      return {
        answer: "The **`synchronized`** keyword is used to restrict access to a block or method to a single thread at a time. It prevents race conditions when multiple threads read/write shared mutable state.\n\nUnder the hood, Java uses an implicit internal lock called an **intrinsic lock** or **monitor lock** on the specified object."
      };
    }
    if (lowerQ.includes("volatile")) {
      return {
        answer: "The **`volatile`** keyword indicates that a variable's value can be modified by different threads. It tells the JVM to read/write the variable directly from **Main Memory** rather than caching it in CPU registers, ensuring visibility across threads."
      };
    }
  }

  if (topic === "Spring Boot") {
    if (lowerQ.includes("restcontroller") || lowerQ.includes("controller")) {
      return {
        answer: "**`@RestController`** is a specialized controller annotation in Spring Boot. It combines:\n\n- **`@Controller`**: Marks the class as a Spring Bean controller.\n- **`@ResponseBody`**: Instructs Spring to automatically serialize return objects into HTTP response body (typically JSON/XML) rather than trying to resolve a HTML view/template."
      };
    }
    if (lowerQ.includes("injection") || lowerQ.includes("di") || lowerQ.includes("ioc")) {
      return {
        answer: "**Dependency Injection (DI)** is the core pattern of the Spring framework. Instead of writing `new MyService()` inside a class, you let the Spring IoC container instantiate and inject it for you.\n\nCommon ways to inject dependencies:\n1. **Constructor Injection** (Recommended: ensures fields can be `final` and supports testing)\n2. **Setter Injection**\n3. **Field Injection** using `@Autowired` (easy to write, but harder to unit test)"
      };
    }
    if (lowerQ.includes("jpa") || lowerQ.includes("database") || lowerQ.includes("repository")) {
      return {
        answer: "In Spring Boot, database interaction is simplified using **Spring Data JPA**. You just extend the `JpaRepository<EntityClass, IdType>` interface. \n\nSpring automatically generates implementation classes for basic CRUD operations and custom query methods parsed directly from their method names (like `findByEmail(String email)`)."
      };
    }
  }

  // Dynamic generic educational prompt if no keywords match
  return {
    answer: `Hello! I am your Java Mentor. You asked me about **${topic}**: \n\n"${question}"\n\nTo help you learn, let me explain: **${topic}** is a core part of Java. If you want to dive deeper into this specific topic, try asking about particular keywords (like ${
      topic === "Java Basics" ? "JVM, Data Types, or Loops" :
      topic === "OOP" ? "Polymorphism, Abstraction, Encapsulation, or Inheritance" :
      topic === "Collections" ? "List vs Set, HashMap vs Hashtable, or ArrayList" :
      topic === "Exception Handling" ? "Checked vs Unchecked Exceptions, throw vs throws, or finally" :
      topic === "Multithreading" ? "Thread vs Runnable, synchronized keyword, or volatile" :
      "REST Controller, Dependency Injection, or JPA Repositories"
    }).\n\nHow else can I assist you with Java today?`
  };
};
