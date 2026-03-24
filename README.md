# Knowledge Management Hub

A lightweight knowledge management hub application built with Node.js and Express.

## Installation

Make sure you have [Node.js](https://nodejs.org/) installed, then install dependencies:

```bash
npm install
```

## Running locally

```bash
npm start
```

The server will start on port 3000 by default. Visit [http://localhost:3000](http://localhost:3000) to confirm it is running — you should see:

```json
{ "status": "ok", "message": "Knowledge Management Hub is running" }
```

To use a different port, set the `PORT` environment variable before starting:

```bash
PORT=8080 npm start
```

## Deployment

This application is configured for deployment on [Railway](https://railway.app/). Railway will automatically detect the Node.js project, install dependencies via `npm install`, and start the server using the `start` script defined in `package.json`.
