# Task API

A small to-do list API built with Node.js and Express. It supports creating, reading, updating, and deleting tasks from an in-memory array. Because the data is stored in memory only, it resets when the server stops.

## What this project does

- Shows a simple API home endpoint
- Checks server health at /health
- Lists all tasks at /tasks
- Reads one task by ID
- Creates a new task
- Updates a task by ID
- Deletes a task by ID
- Exposes interactive API docs at /docs with Swagger UI

## Prerequisites

- Node.js installed on your machine
- npm (usually comes with Node.js)

## Build and run

From the project folder:

```bash
npm install
npm start
```

You can also run it directly:

```bash
node Hello_server.js
```

To run the API and PostgreSQL with Docker Compose, from this project folder run:

```bash
docker compose up --build
```

In another terminal, check the health endpoint with:

```bash
curl.exe -i http://localhost:3000/health
```

The app runs on:

- http://localhost:3000
- Swagger docs: http://localhost:3000/docs

## API endpoints

| Method | Path | What it does | Success | Errors |
|---|---|---|---|---|
| GET | / | API info | 200 | none |
| GET | /health | Health check | 200 | none |
| GET | /tasks | List all tasks | 200 | none |
| GET | /tasks/:id | Get one task | 200 | 404 |
| POST | /tasks | Create a task | 201 | 400 |
| PUT | /tasks/:id | Update a task | 200 | 400, 404 |
| DELETE | /tasks/:id | Delete a task | 204 | 404 |

## Example output
```bash
curl.exe -i http://localhost:3000/health
```
```bash
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 15
ETag: W/"f-VaSQ4oDUiZblZNAEkkN+sX+q3Sg"
Date: Thu, 29 Oct 2026 14:19:24 GMT
Connection: keep-alive
Keep-Alive: timeout=5
{"status":"ok"}
```
```bash
curl.exe -i http://localhost:3000/tasks/99
```
```bash
HTTP/1.1 404 Not Found
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 29
ETag: W/"1d-kQQdPQ+i/Wk9IgXh55Kh5auGltk"
Date: Thu, 29 Oct 2026 14:20:32 GMT
Connection: keep-alive
Keep-Alive: timeout=5
{"error":"Task 99 not found"}
```

## Swagger UI

![Swagger UI](swagger.png)

## How I built it

I wrote the Express server, route handlers, and validation logic myself and tested the app by starting the server and calling the health endpoint and task routes with curl. AI helped explain Express routing and helped fix the request validation and route behavior, and I checked the final result by running the app locally and confirming the responses.

## Why SQLite

I chose SQLite because it requires no file setup, easy to install. 

## Where the database lives

The file is tasks.db in the project folder. It is created automatically on first run. It is ignored by Git, so each clone starts fresh.

## How to run

npm install
node Hello_server.js

## Database screenshot

![DB Browser](db-browser.png)

## SQL by hand

Query: SELECT * FROM tasks;
Result: It returned all the 6 id.

Query: SELECT COUNT(*) FROM tasks;
Result: It returned all the result 6.

Query:SELECT id from tasks
      where id= 2
Result: It returned the id no. 2


Query:SELECT id from tasks
where done=0
Result: It returned the all the id name which has done 0


Query:SELECT id from tasks
      where id= 2
Result: It returned the id no. 2 

AI gave me the connection pool lines and the shape of the init function. I wrote the seed check and tested it myself.


A bad id such as abc returned 500 on Postgres. I found it by testing and fixed it myself.

My routes changed. They use async and await now, and the SQL moved into taskRepository.js. Validation and status codes stayed the same.\\\

docker compose up starts the API and the database together.
I created tasks, ran docker compose down, then up, and the tasks were still there. The volume keeps them.
The Postgres 18 image needed the volume at the parent folder, not the old path in the guide. I found this in the container logs.
I added a database health check so the API waits for Postgres.

AI gave me the connection pool lines and the shape of the repository functions. I wrote the seed code, the routes, the fixes and all the tests.
My routes changed. They use async and await, and the SQL moved into taskRepository.js. Validation and status codes stayed the same.
A bad id returned 500 on Postgres. I found it by testing and fixed it.
The Postgres 18 image needed the volume at the parent folder. I found this in the container logs.