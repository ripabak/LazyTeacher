import { Essay } from "lazyteacher/questions";
import { QuestionEvaluator } from "lazyteacher/evaluator";

const essay = new Essay(
  "Explain the concept of RESTful API?",
  "A RESTful API follows the Representational State Transfer (REST) principles, using HTTP methods (GET, POST, PUT, DELETE) to interact with resources, typically in JSON or XML format. It is stateless, meaning each request contains all necessary information without relying on previous server sessions. REST is widely used for web applications due to its simplicity, scalability, and ease of integration."
);

const evaluator = new QuestionEvaluator();
const evaluation = await evaluator.evaluate(
  essay,
  "A RESTful API allows applications to communicate with a server using HTTP methods like GET (fetch data) and POST (send data), usually in JSON format."
);

console.log(evaluation);
