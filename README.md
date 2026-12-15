# Personal Task Manager

An individual coursework project for 5COSC026C Advanced Client-Side
Development, built using React and TypeScript.

The application will help users create, organise and track personal tasks.

## Student Details

- Name: Rusith Minol Weerasiri
- Student ID: w2181803
- Academic Year: 2026/27
- Chosen Domain: Personal Task Manager

## Project Status

Finished testing

## Planned Features

- Create, view, edit and delete tasks.
- Set task descriptions, due dates, priorities and statuses.
- Simulated login, protected routes and logout.
- Form validation and clear user feedback.
- Responsive and accessible layouts.
- Loading, error and empty states.

## Planned Technologies

- React and TypeScript
- Vite
- React Router
- Zustand
- CSS
- Vitest and React Testing Library
- GitHub Pages

## Data

The application will fetch at least ten initial task records from a
JSON file in the public directory.

Task changes will be managed in client-side state. The persistence
approach and JSON structure will be documented during implementation.

Authentication will be simulated. No real credentials will be used.

## Setup and Running

Installation and running instructions will be added after the project
has been configured.

## Testing

The project uses Vitest and React Testing Library for component tests.
The test configuration uses `happy-dom` to provide a browser-like environment
and loads the `jest-dom` matchers through `src/setupTests.ts`.

Run the tests from the project folder:
`npm test`


## Screenshots

Screenshots will be added as the application is developed.

## Deployment

The GitHub Pages URL will be added after deployment.

## Reflection

The required 250–400-word reflection will be written after implementation.

## AI Use Declaration

ChatGPT has been used to interpret the coursework requirements and
help plan the application.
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