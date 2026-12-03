import { createSlice } from '@reduxjs/toolkit';
import { SEED_POSTS } from '../data/seedPosts';

const STORAGE_KEY = 'fieldnotes_posts_v1';

function loadPosts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_POSTS));
      return SEED_POSTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_POSTS;
  } catch {
    return SEED_POSTS;
  }
}

function savePosts(posts) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  } catch {
  }
}

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .slice(0, 50);
}

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    items: loadPosts(),
    selectedCategory: 'All',
    searchQuery: '',
    onlySaved: false,
  },
  reducers: {
    addPost: (state, action) => {
      const { title, author, category, excerpt, content } = action.payload;
      const baseSlug = slugify(title) || 'story';
      const id = `${baseSlug}-${Date.now().toString(36)}`;
      const cleanExcerpt =
        excerpt?.trim() ||
        content.trim().split('\n')[0].slice(0, 150) + (content.length > 150 ? '…' : '');

      const newPost = {
        id,
        title: title.trim(),
        author: author.trim() || 'Guest Writer',
        category,
        excerpt: cleanExcerpt,
        content: content.trim(),
        createdAt: new Date().toISOString(),
        saved: false,
        featured: false,
      };

      state.items.unshift(newPost);
      savePosts(state.items);
    },
    updatePost: (state, action) => {
      const { id, title, author, category, excerpt, content } = action.payload;
      const index = state.items.findIndex((p) => p.id === id);
      if (index !== -1) {
        const cleanExcerpt =
          excerpt?.trim() ||
          content.trim().split('\n')[0].slice(0, 150) + (content.length > 150 ? '…' : '');
        state.items[index] = {
          ...state.items[index],
          title: title.trim(),
          author: author.trim() || 'Guest Writer',
          category,
          excerpt: cleanExcerpt,
          content: content.trim(),
          updatedAt: new Date().toISOString(),
        };
        savePosts(state.items);
      }
    },
    deletePost: (state, action) => {
      state.items = state.items.filter((p) => p.id !== action.payload);
      savePosts(state.items);
    },
    toggleSaved: (state, action) => {
      const post = state.items.find((p) => p.id === action.payload);
      if (post) {
        post.saved = !post.saved;
        savePosts(state.items);
      }
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setOnlySaved: (state, action) => {
      state.onlySaved = action.payload;
    },
  },
});

export const {
  addPost,
  updatePost,
  deletePost,
  toggleSaved,
  setSelectedCategory,
  setSearchQuery,
  setOnlySaved,
} = postsSlice.actions;

export default postsSlice.reducer;
