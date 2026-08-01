# AI_NOTES.md

## AI Tools Used

I used ChatGPT and Cursor AI while working on this assignment.

I mainly used them to understand some concepts, generate an initial project structure, and speed up development. I didn't directly copy everything into the project. I reviewed the generated code, made changes where required, tested it, and verified that it worked correctly before keeping it.

---

## 1. Which parts were AI-generated?

AI helped me with:

* Setting up the initial Express.js project structure.
* Creating the basic REST API routes.
* Writing the initial validation logic.
* Suggesting the file-based storage implementation.
* Creating the initial Jest and Supertest test cases.
* Preparing the first draft of the README.

---

## 2. What I validated, tested, or changed

I spent time reviewing and improving the generated code instead of using it as-is.

Some of the changes I made were:

* Changed the original in-memory storage to use a local JSON file (`expenses.json`) so that the data would persist while the server is running.
* Manually tested every API endpoint using Postman to make sure the responses were correct.
* Ran the complete Jest test suite and fixed issues until all tests passed.
* Improved the server startup output so it clearly shows the available API URLs.
* Added a root (`/`) endpoint that displays basic information about the API.
* Made small improvements to the validation logic and overall project structure.
* Updated the documentation after the implementation was complete.

Before finishing the assignment, I tested both successful requests and error scenarios for every endpoint.

---

## 3. AI suggestions I chose not to use

During development, AI suggested a few additional features, but I decided not to include them because they were outside the scope of this assignment.

These included:

* MongoDB or PostgreSQL integration
* Authentication (JWT)
* User accounts
* Docker support
* Logging frameworks

The assignment clearly mentioned that storing data in a local JSON file was acceptable, so I kept the project simple and focused on meeting the required functionality instead of adding unnecessary features.

---

## Final Note

AI was used as a development assistant throughout this assignment. I used it to understand concepts, get initial code suggestions, and improve my workflow. However, I reviewed, modified, tested, and validated the final implementation myself before submitting it.
