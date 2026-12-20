
const jsonServer = require('json-server');
const path = require('path');

const server = jsonServer.create();
const router = jsonServer.router(
  path.join(__dirname, 'db.json')
);

const middlewares = jsonServer.defaults();

// Serve images from the public folder
server.use(
  require('express').static(
    path.join(__dirname, 'public')
  )
);

// Legacy API aliases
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

const port = process.env.PORT || 3000;

server.listen(port, () => {
  console.log(`HaoLT Cinema API running on port ${port}`);
});
