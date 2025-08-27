const {nanoid} = require("nanoid");
const bookshelf = require("./bookshelf");

const addBookshelf = async (request, h) => {
  const { name, year, author, summary, publisher, pageCount, readPage, reading } = request.payload;

  const id = nanoid(16);
  const createdAt = new Date().toISOString();
  const updatedAt = createdAt;
  const finished = pageCount === readPage;

  let errorMessage = null;
  if (!name) {
      errorMessage = 'Gagal menambahkan buku. Mohon isi nama buku';
  } else if (readPage > pageCount) {
      errorMessage = 'Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount';
  }

  if (errorMessage) {
      const response = h.response({
          status: 'fail',
          message: errorMessage,
      });
      response.code(400);
      return response;
  }

  
  const newBook = { id, name, year, author, summary, publisher, pageCount, readPage, finished, reading, createdAt, updatedAt };
  bookshelf.push(newBook); 

  const response = h.response({
      status: 'success',
      message: 'Buku berhasil ditambahkan',
      data: { bookId: id },
  });
  response.code(201);
  return response;
};
  

const getAllBookshelf = async (request, h) => {
  const { name, reading, finished } = request.query;

  try {
      let filteredBooks = bookshelf;

      if (name) {
          filteredBooks = filteredBooks.filter((book) =>
              book.name.toLowerCase().includes(name.toLowerCase())
          );
      }

      if (reading !== undefined) {
          const readingBool = reading === '1';
          filteredBooks = filteredBooks.filter((book) => book.reading === readingBool);
      }

      if (finished !== undefined) {
          const finishedBool = finished === '1';
          filteredBooks = filteredBooks.filter((book) => book.finished === finishedBool);
      }

      if (filteredBooks.length > 0 ){
        filteredBooks = [filteredBooks[0]];
      }

      const books = filteredBooks.map((book) => ({
          id: book.id,
          name: book.name,
          publisher: book.publisher,
      }));

      const response = h.response({
          status: 'success',
          data: { books },
      });

      response.code(200);
      return response;

  } catch (error) {
      console.error('Error fetching books:', error);

      const response = h.response({
          status: 'fail',
          message: `Server Error: ${error.message}`,
      });

      response.code(500);
      return response;
  }
};




const getBooksByIdFinishedStatus = async (request, h) => {
  const { bookId } = request.params;  

  
  const book = bookshelf.find(b => b.id === bookId && b.finished === true);

  if (!book) {
      const response = h.response({
          status: 'fail',
          message: 'Buku tidak ditemukan atau belum selesai dibaca',
      });
      response.code(404);
      return response;
  }

  const response = h.response({
      status: 'success',
      data: { book },
  });
  response.code(200);
  return response;
};


const getBooksByIdBookshelf = async (request, h) => {
  const { bookId } = request.params;

  const book = bookshelf.find((b) => b.id === bookId);

  if (!book) {
      const response = h.response({
          status: 'fail',
          message: 'Buku tidak ditemukan',
      });
      response.code(404);
      return response;
  }

  const response = h.response({
      status: 'success',
      data: {
          book: {
              id: book.id,
              name: book.name,
              year: book.year,
              author: book.author,
              summary: book.summary,
              publisher: book.publisher,
              pageCount: book.pageCount,
              readPage: book.readPage,
              finished: book.finished,
              reading: book.reading,
              insertedAt: book.createdAt,
              updatedAt: book.updatedAt,
          },
      },
  });
  response.code(200);
  return response;
};



const editBooksByIdBookshelf = async (request, h) => {
  const { bookId } = request.params;
  const { name, year, author, summary, publisher, pageCount, readPage, reading } = request.payload;
  const updatedAt = new Date().toISOString();
  const finished = pageCount === readPage;

  if (!name) {
    const response = h.response({
        status: 'fail',
        message: 'Gagal memperbarui buku. Mohon isi nama buku',
    });
    response.code(400);
    return response;
}

if (readPage > pageCount) {
    const response = h.response({
        status: 'fail',
        message: 'Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount',
    });
    response.code(400);
    return response;
}

  const bookIndex = bookshelf.findIndex(b => b.id === bookId);

  if (bookIndex === -1) {
      const response = h.response({
          status: 'fail',
          message: 'Gagal memperbarui buku. Id tidak ditemukan',
      });
      response.code(404);
      return response;
  }

  bookshelf[bookIndex] = {
      ...bookshelf[bookIndex],
      name,
      year,
      author,
      summary,
      publisher,
      pageCount,
      readPage,
      finished,
      reading,
      updatedAt,
  };

  const response = h.response({
      status: 'success',
      message: 'Buku berhasil diperbarui',
  });
  response.code(200);
  return response;
};

const deleteBooksByIdBookshelf = async (request, h) => {
  const { bookId } = request.params;

  const bookIndex = bookshelf.findIndex(b => b.id === bookId);

  if (bookIndex === -1) {
      const response = h.response({
          status: 'fail',
          message: 'Buku gagal dihapus. Id tidak ditemukan',
      });
      response.code(404);
      return response;
  }

  bookshelf.splice(bookIndex, 1);

  const response = h.response({
      status: 'success',
      message: 'Buku berhasil dihapus',
  });
  response.code(200);
  return response;
};

const deleteBooksByIdFinishedStatus = async (request, h) => {
  const { bookId } = request.params;

  const bookIndex = bookshelf.findIndex(b => b.id === bookId && b.finished === true);

  if (bookIndex === -1) {
      const response = h.response({
          status: 'fail',
          message: 'Buku gagal dihapus. Id tidak ditemukan atau buku belum selesai dibaca',
      });
      response.code(404);
      return response;
  }

  bookshelf.splice(bookIndex, 1);

  const response = h.response({
      status: 'success',
      message: 'Buku berhasil dihapus',
  });
  response.code(200);
  return response;
};



module.exports = { 
  addBookshelf, 
  getAllBookshelf, 
  getBooksByIdBookshelf, 
  getBooksByIdFinishedStatus,
  editBooksByIdBookshelf, 
  deleteBooksByIdBookshelf,
  deleteBooksByIdFinishedStatus,};
