import axios from 'axios';

const API_KEY = 'a192c079d1b143c69e63ec78d4a1d704';
axios.defaults.baseURL = 'https://newsapi.org/v2';

export const fetchNews = async (endpoint, params = {}) => {
  try {
    const response = await axios.get(endpoint, {
      params: {
        apiKey: API_KEY,
        ...params,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching news:', error.response?.data || error.message);
    throw error;
  }
};

export const searchNews = (query, params = {}) => {
  return fetchNews('/everything', {
    q: query,
    language: 'en',
    sortBy: 'publishedAt',
    pageSize: 20,
    ...params,
  });
};

export const getTopHeadlines = (params = {}) => {
  return fetchNews('/top-headlines', {
    language: 'en',
    pageSize: 20,
    ...params,
  });
};

export const getNewsByCategory = (category, params = {}) => {
  return fetchNews('/top-headlines', {
    category,
    language: 'en',
    pageSize: 20,
    ...params,
  });
};
