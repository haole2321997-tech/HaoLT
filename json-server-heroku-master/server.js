
const jsonServer = require('json-server');

const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

const port = process.env.PORT || 3000;

// Redirect legacy endpoints to Cinema endpoints
server.use((req, res, next) => {
  const aliases = [
    ['/dishes', '/movies'],
    ['/leaders', '/cinemaStaff'],
    ['/comments', '/movieComments']
  ];

  for (const [oldPath, newPath] of aliases) {
    if (
      req.path === oldPath ||
      req.path.startsWith(oldPath + '/')
    ) {
      req.url = req.url.replace(oldPath, newPath);
      break;
    }
  }

  next();
});

server.use(middlewares);
server.use(router);

server.listen(port, () => {
  console.log(`HaoLT Cinema API running on port ${port}`);
});
