# Task 3: Basic System Thinking

## 1. Scaling problems (thousands of requests per minute)

- Everything is saved only in memory → if server restarts, all tasks disappear
- Node.js is single threaded → too many requests at once will make it slow or crash
- No protection against too many requests from one person (easy to attack)

## 2. Performance improvements

- Use real database like PostgreSQL or MongoDB to save tasks forever
- Add caching (Redis) for get all tasks
- Run multiple copies of the server (load balancing)
- Make code faster with better queries

## 3. Production monitoring

I would watch:

- How long requests take (response time)
- How many errors happen
- CPU and memory usage of the server
- How many requests per second
- Database health (slow queries, connections)
