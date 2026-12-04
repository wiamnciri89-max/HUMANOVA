import { fetchJson } from './api.js';

export async function getRooms() {
  return fetchJson('data/rooms.json');
}

export async function getStatistics() {
  return fetchJson('data/statistics.json');
}

export async function getQuizQuestions() {
  return fetchJson('data/quiz.json');
}