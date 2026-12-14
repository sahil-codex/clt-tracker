# CLI Task Tracker

A lightweight command-line task management application built with **Node.js**. It allows users to manage their daily tasks directly from the terminal using simple commands.

Tasks are stored in a local JSON file, ensuring that data persists between application runs.

## Features

- **Add Tasks:** Create new tasks with a title.
- **List Tasks:** View all tasks with their completion status.
- **Complete Tasks:** Mark tasks as completed.
- **Delete Tasks:** Remove tasks from the task list.
- **Persistent Storage:** Store tasks locally in a JSON file.
- **Command-Line Interface:** Manage tasks directly from the terminal.

## Tech Stack

- Node.js
- JavaScript
- npm
- File System (`fs/promises`)
- JSON

## Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)

### Installation

1. Clone the repository:

   ```bash
   git clone <https://github.com/sahil-codex/clt-tracker.git>
   ```

2. Navigate to the project directory:

   ```bash
   cd task-tracker
   ```

3. Run the application using Node.js.

## Usage

The application supports the following commands:

### 1. Add a Task

Add a new task by providing its title.

```bash
node index.js add "Learn Node.js"
```

**Output:**
```text
Added: Learn Node.js
```

### 2. List All Tasks

Display all existing tasks along with their completion status.

```bash
node index.js list
```

**Output:**
```text
Your Tasks:

1.Read a book [Pending] ID:1797165396706
2.Learn Node.js [Pending] ID:1797235082270
3.Read a book [Pending] ID:1797235094126
4.Buy milk from market [Pending] ID:1797235109660
```

- `[Pending]` - Pending task
- `[Complete]` - Completed task

### 3. Complete a Task

Mark a task as completed using its ID.

```bash
node index.js done 1797165396706
```

**Output:**
```text
Task completed: Read a book
```

### 4. Delete a Task

Remove a task using its ID.

```bash
node index.js delete 1797235082270
```

**Output:**
```text
Task deleted: Learn Node.js
```

## Project Structure

```text
cli-task-tracker/
│
├── index.js
├── tasks.json
├── package.json
└── README.md
```

| File | Description |
|---|---|
| `index.js` | Main application entry point and command handling. |
| `tasks.json` | Stores task data in JSON format. |
| `package.json` | Contains project metadata and configuration. |
| `README.md` | Project documentation. |

## Data Storage

Tasks are stored locally in `tasks.json`.

Example:

```json
[
  {
    "id": 1797236022304,
    "title": "Learn Node.js",
    "done": false,
    "createdAt": "2026-12-14T08:13:42.304Z"
  },
  {
    "id": 1797235109660,
    "title": "Buy milk from market",
    "done": false,
    "createdAt": "2026-12-14T07:58:29.660Z"
  }
]
```

## Learning Objectives

This project was built to understand and practice core Node.js concepts:

- Node.js environment and npm.
- JavaScript modules.
- Command-line arguments using `process.argv`.
- File handling using `fs/promises`.
- Reading and writing JSON data.
- Asynchronous programming with `async/await`.
- Basic command-line application design.

## Future Improvements

- Add task descriptions and due dates.
- Implement task filtering (completed and pending).
- Add task editing functionality.
- Introduce priority levels.
- Add better error handling and input validation.

## License

This project is open-source and available under the [MIT License](LICENSE).
