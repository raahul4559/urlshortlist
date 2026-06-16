# URL Shortener

A simple URL shortening service built with Node.js, Express, MongoDB, and NanoID.

## Features

- Generate short URLs from long URLs
- Store URL mappings in MongoDB
- REST API endpoint for URL creation
- Unique short IDs generated using NanoID
- Environment variable support using dotenv

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- NanoID
- Dotenv

## Project Structure

```
urlshortlist/
│
├── controllers/
│   └── url.js
│
├── models/
│   └── url.js
│
├── routes/
│   └── url.js
│
├── utilis/
│   └── db.js
│
├── .env
├── index.js
├── package.json
└── package-lock.json
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/raahul4559/urlshortlist.git
cd urlshortlist
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
MONGO_URL=your_mongodb_connection_string
PORT=8001
```

## Running the Application

Start the server:

```bash
npm start
```

Server will run on:

```text
http://localhost:8001
```

## API Endpoints

### Create Short URL

**POST**

```http
POST /url
```

#### Request Body

```json
{
  "url": "https://www.example.com"
}
```

#### Response

```json
{
  "id": "AbCd1234"
}
```

## Example Using cURL

```bash
curl -X POST http://localhost:8001/url \
-H "Content-Type: application/json" \
-d '{
  "url":"https://www.google.com"
}'
```

Response:

```json
{
  "id": "xYz12AbC"
}
```

## Database Schema

```javascript
{
  shortId: String,
  redirectURL: String,
  visitHistory: [
    {
      timestamp: Number
    }
  ]
}
```

## Dependencies

- express
- mongoose
- mongodb
- nanoid
- dotenv
- nodemon

## Future Improvements

- URL redirection endpoint
- Click analytics
- Custom short URLs
- URL validation
- User authentication
- Dashboard for URL management

## License

ISC License
