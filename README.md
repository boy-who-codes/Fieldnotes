# Fieldnotes

A simple, clean blog application for reading, writing, and organizing everyday essays and notes.

Built for the Fullstack Web Development Project (CSE-1).

## Features

- Browse stories by topic (*Design*, *Culture*, *Work*, *Travel*, *Everyday*)
- Search stories by title, author, or content
- Read full articles with estimated reading time
- Write, edit, and delete stories
- Bookmark stories to a personal **Saved** reading list
- Automatic local browser persistence with starter stories on first load

## Tech Stack

- **React** (JSX)
- **Vite**
- **React Router**
- **Redux Toolkit** & **React Redux**
- **Lucide React**

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```text
src/
├── components/     # Navbar, Footer, PostCard, ConfirmModal
├── data/           # Topic definitions and starter stories
├── pages/          # HomePage, StoryPage, StoryFormPage, AboutPage, NotFoundPage
├── store/          # Redux store and posts slice
└── utils/          # Date formatting and reading-time helpers
```
