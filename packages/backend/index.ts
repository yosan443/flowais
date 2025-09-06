import { Elysia } from 'elysia';

const app = new Elysia()
  .get('/', () => 'Hello from LLM Flow App Backend!')
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
