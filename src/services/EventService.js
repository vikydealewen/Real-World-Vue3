import axios from 'axios';

//общий url до сервера
const apiClient = axios.create({
  baseURL: 'https://my-json-server.typicode.com/Code-Pop/Real-World_Vue-3',
  withCredentials: false,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

export default {
  getEvents() {
    //путь до events
    return apiClient.get('/events');
  },
  getEvent(id) {
    //путь до events
    return apiClient.get('/events/' + id);
  },
};
