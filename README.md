# Personal Task Manager

An individual coursework project for 5COSC026C Advanced Client-Side
Development, built using React and TypeScript.

The application will help users create, organise and track personal tasks.

## Student Details

- Name: Rusith Minol Weerasiri
- Student ID: w2181803
- Academic Year: 2026/27
- Chosen Domain: Personal Task Manager
- Live Application: https://rusiya001.github.io/Personal-Task-Manager/#/

## Setup and Installation

Install Node.js and npm if they are not already installed. Then clone the repository and install its dependencies:

```bash
git clone https://github.com/Rusiya001/Personal-Task-Manager.git
cd Personal-Task-Manager
npm ci
```

## Running the Application

```bash
npm run dev
```

Open the local URL printed in the terminal. Choose **Login** and use the demo credentials shown on the page to access Tasks.

## Implemented Features

- View the task list and open individual task details.
- Create, edit, and delete tasks. Editing opens a prefilled form, and deletion asks for confirmation.
- Set a title, description, due date, priority, and status. The form shows validation messages and prevents invalid submissions.
- Sign in and out with simulated authentication. Protected task routes redirect signed-out users to Login.
- Load starter tasks from JSON and show loading, empty, and error states. Failed loads offer a **Try again** button.
- Reuse `TaskForm`, `TaskCard`, and `LoadError` across pages.
- Support mobile and laptop layouts, with keyboard navigation and visible focus styles.

## Testing

The project uses Vitest and React Testing Library for component tests.
`happy-dom` provides a browser-like environment, and `jest-dom` adds
assertions for checking what appears on the page.

Run the tests from the project folder with `npm test`.

All five tests passed. They cover invalid login credentials, successful
login, the signed-out redirect from Tasks, short-title validation, and
submission of a valid task form.

## Screenshots

### Tasks list
![alt text](<Screenshots/Task page.png>)

### Task details
![alt text](<Screenshots/Task Details.png>)

### Add task
![alt text](<Screenshots/Add task form.png>)

### Login
![alt text](<Screenshots/Login page.png>)

## JSON Data Structure

The starter data is an array of task objects in `public/data/tasks.json`. Each task has:

| Field | Purpose |
| --- | --- |
| `id` | A numeric identifier used to find the task and build its details route. |
| `title` | The name shown in the task list and details. |
| `description` | Additional information about the task. |
| `dueDate` | The due date as a `YYYY-MM-DD` string. |
| `priority` | The task priority, such as `Medium`. |
| `status` | The task's progress, such as `To Do` or `Completed`. |

`TaskService` fetches the JSON using Vite’s base URL so the file can load both locally and on GitHub Pages. Zustand keeps the loaded tasks in memory. Adding, editing, or deleting a task changes that in-memory list; it does not rewrite the JSON file. Refreshing restores the starter data.

## Deployment

- Live Application: https://rusiya001.github.io/Personal-Task-Manager/#/

## Reflection

I built the Personal Task Manager to practise making a React app with several pages that work together. I wanted users to be able to sign in, view their tasks, and add, edit, or delete them. The part I learned the most from was connecting the login page to the protected task pages.

At first, I didn’t understand why someone who typed the Tasks URL directly would still be sent to Login. I thought the check happened when the user clicked the navbar link. I learned that the check belongs in the route itself. My ProtectedRoute component checks whether there is a token in Zustand before it shows a task page. That means typing the URL and clicking a link both go through the same check. I also learned why I needed shared state: the login form can keep its inputs in useState, but the token needs to be available to both the login page and the route guard.

I used ChatGPT to help me understand how to test my React components with Vitest. Before this project, I mostly checked features by using the app myself. Writing the tests taught me to think about what should happen in different situations, such as entering the wrong password or opening Tasks while signed out. I also learned that checking what the user sees after an action is more useful than just checking whether the page loads.

I kept the demo token in memory instead of saving it in localStorage. This means refreshing the page signs the user out. It avoids keeping the token after a refresh, but it does not make the app secure: if malicious JavaScript runs on the page through cross-site scripting (XSS), it could still access the token while the app is open. The route guard controls what React displays; it does not protect the public JSON file.

If I had more time, I would add search and filtering to the task list. Right now, users have to scroll through the whole list to find a task. Searching by title would help them find a specific task faster, and filtering by status would let them see only the tasks they still need to finish.

## AI Use Declaration

I used ChatGPT to help me understand the coursework requirements, plan the project structure, and learn how HashRouter, Zustand, and protected routes work.
- When getting help planning the application I asked how to structure the folders.
- Got help from ChatGPT to understand how HashRouter works when implementing ReactRouters.
- Used AI to generate the 10 tasks for the project.
- There was an error where the tasks did not load therfore used AI to find what the error was.
- Got an explanation on what lighthouse is and how to use it.
- ChatGPT helped identify a mismatch between the task types and JSON value. I had added done in Tasks.ts instead of completed which i added in the JSON.
- Got an explanation on Zustand, regarding on how and where to use it.
- ChatGPT explained the existing npm run lint command and suggested using it to check for potential code issues during development.
- Asked for guidance on task editing, including updating Zustand state. It provided explanations and example code for the Zustand updateTask function and keywords to use to write the code.
- I asked ChatGPT to explain how simulated login would work in the Personal Task Manager and to help me plan the flow before implementation. We discussed validating demo credentials, storing a fake session token in Zustand, redirecting logged-out users to the login page when they try to open Tasks, and clearing the token on logout. This discussion influenced the design of the authentication flow.
- I used ChatGPT to understand protected routes and plan the logout code. ChatGPT recommended conditional rendering to my code but it was too complex for me to understand and code by using protected routes so I kept the Log out button on the Login page because it was simpler to code and understand.
- I asked ChatGPT to suggest five tests for my app. It helped me install the test packages, update `package.json`, configure Vitest, and understand where `.test.tsx` files go and how they work. 
- I used a lot of its guidance to write my first login test. When the test failed, I shared the error with ChatGPT. It pointed out that I was checking for the button text instead of the heading text. I fixed the test and ran it again successfully.

**Approximate influence on submitted code:** ChatGPT’s suggestions influenced parts of the task-editing and simulated authentication code. I relied more heavily on its guidance for the test setup and the first login test. It also generated all ten starter task records. For topics such as HashRouter, Zustand, lint, and Lighthouse, I also used it for explanations and troubleshooting.