const server = Bun.serve({
  port: process.env.PORT || 3000,
  async fetch(request) {
    return new Response("Hello, Bun is working!");
  },
});


console.log(`Server running at ${server.url}:${server.port}`);