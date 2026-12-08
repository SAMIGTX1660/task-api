# Task API

A small to do list API built with Node.js and Express. It stores tasks in PostgreSQL, which runs in Docker. Tasks stay after a restart.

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

| GET | / | List all tasks | 200 | none |
| GET | /tasks | List all tasks | 200 | none |
| GET | /tasks/:id | Get one task | 200 | 404 for an unknown or bad id |
| PUT | /tasks/:id | Update a task | 200 | 400, 404 for an unknown or bad id |
| DELETE | /tasks/:id | Delete a task | 204 | 404 for an unknown or bad id |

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
curl.exe -i http://localhost:3000/tasks
```
```bash
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 118
ETag: W/"76-got2kiwYVcb2Lw0piQt+fKs2Gs4"
Date: Tue, 08 Dec 2026 18:07:28 GMT
Connection: keep-alive
Keep-Alive: timeout=5

[{"id":1,"title":"Task 1","done":false},{"id":2,"title":"Task 2","done":false},{"id":3,"title":"Task 3","done":false}]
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

## How to run

copy .env.example .env
docker compose up

The API runs at http://localhost:3000

## Storage

Tasks live in PostgreSQL in a Docker container. A volume named taskdata keeps them after docker compose down and up. The connection string is in .env, which Git ignores. .env.example shows the keys.

## History

A1 stored tasks in memory. A2 used SQLite. A3 uses PostgreSQL.

## Database screenshot

![DB Browser](db-browser.png)

## SQL by hand

Query: SELECT * FROM tasks;
Result: It returned all the 3 id.

Query: SELECT COUNT(*) FROM tasks;
Result: It returned all the result 3.

Query:SELECT id from tasks
      where id= 2
Result: It returned the id no. 2


Query:SELECT id from tasks
where done=0
Result: It returned the all the id name which has done 0


Query:SELECT id from tasks
      where id= 2
Result: It returned the id no. 2 


docker compose up starts the API and the database together.
I created tasks, ran docker compose down, then up, and the tasks were still there. The volume keeps them.
The Postgres 18 image needed the volume at the parent folder, not the old path in the guide. I found this in the container logs.
I added a database health check so the API waits for Postgres.

## What AI did and what I did

AI gave me the connection pool lines, the repository functions, the route changes, the Dockerfile, the compose file and the database health check.
I filled the blanks in the seed check and in the update and remove functions. I applied every change and ran every command myself.
I tested every endpoint with curl. A bad id such as abc returned 500. I applied the fix to all three routes.
I read the container logs and fixed the Postgres 18 volume path. The guide uses the old path.
I proved persistence. I created tasks, ran docker compose down, then up, and the tasks were still there.
My routes changed. They use async and await, and the SQL moved into taskRepository.js. Validation and status codes stayed the same.
