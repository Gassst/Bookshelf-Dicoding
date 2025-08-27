const { 
  addBookshelf, 
  getAllBookshelf, 
  getBooksByIdBookshelf, 
  getBooksByIdFinishedStatus, 
  editBooksByIdBookshelf, 
  deleteBooksByIdBookshelf,
  deleteBooksByIdFinishedStatus,} = require("./handler")

const route = [
    {
      method: 'POST',
      path: '/books',
      handler: addBookshelf,
    },
    {
      method: 'GET',
      path: '/books',
      handler: getAllBookshelf,
    },
    {
      method: 'GET',
      path: '/books/{bookId}',
      handler: getBooksByIdBookshelf,
    },
    {
      method: 'GET',
      path: '/books/{bookId}/finished',
      handler: getBooksByIdFinishedStatus,  
    },
    {
      method: 'PUT',
      path: '/books/{bookId}',
      handler: editBooksByIdBookshelf,
    },
    {
      method: 'DELETE',
      path: '/books/{bookId}',
      handler: deleteBooksByIdBookshelf,
    },
    {
      method: 'DELETE',
      path: '/books/{bookId}/finished',
      handler: deleteBooksByIdFinishedStatus,  
    },
];

module.exports = route;

