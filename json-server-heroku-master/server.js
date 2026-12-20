
const jsonServer = require('json-server');

const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

const port = process.env.PORT || 3000;

// Custom routes
const routes = {
  '/dishes': '/movies',
  '/dishes/:id': '/movies/:id',
  '/leaders': '/cinemaStaff',
  '/leaders/:id': '/cinemaStaff/:id',
  '/comments': '/movieComments',
  '/comments/:id': '/movieComments/:id'
};

server.use(middlewares);
server.use(jsonServer.rewriter(routes));
server.use(router);

server.listen(port, () => {
  console.log(`HaoLT Cinema JSON Server running on port ${port}`);
});
