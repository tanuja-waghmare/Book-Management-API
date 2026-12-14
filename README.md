# Book Management REST API

## Project Description

A simple REST API built using Node.js and Express.js
to manage a collection of books through CRUD operations.

The application stores book information in an
in-memory JavaScript array without using a database.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman

## Features

- Retrieve all books
- Retrieve a book by ID
- Add a new book
- Update an existing book
- Delete a book
- Input validation
- Error handling

## Installation

Clone the repository:

git clone YOUR_GITHUB_REPOSITORY_URL

Navigate to the project folder:

cd Book-Management-API

Install dependencies:

npm install

Start the server:

npm start

Server runs at:

http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /books | Get all books |
| GET | /books/:id | Get book by ID |
| POST | /books | Add a book |
| PUT | /books/:id | Update a book |
| DELETE | /books/:id | Delete a book |

## Example Request

POST /books

{
  "title": "The Alchemist",
  "author": "Paulo Coelho"
}

## Storage

Book data is stored in an in-memory JavaScript array.
No database is required.

## Author

Created as part of the Web Development Internship.

## License

MIT