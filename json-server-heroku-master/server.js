
const jsonServer = require('json-server');
const path = require('path');

const server = jsonServer.create();

const router = jsonServer.router(
  path.join(__dirname, 'db.json')
);

// Phục vụ ảnh trong thư mục public
const middlewares = jsonServer.defaults({
  static: path.join(__dirname, 'public')
});

const port = process.env.PORT || 3000;

// Middleware mặc định
server.use(middlewares);

// Giữ các API cũ để tương thích với bài tập
server.use(
  jsonServer.rewriter({
    '/dishes': '/movies',
    '/leaders': '/cinemaStaff',
    '/comments': '/movieComments'
  })
);

// API JSON
server.use(router);

// Khởi chạy server
server.listen(port, () => {
  console.log(`HaoLT Cinema API is running on port ${port}`);
});
