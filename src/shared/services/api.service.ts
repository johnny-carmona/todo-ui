import axios from 'axios';
import config from '../../config';

export default class apiService {
  static baseUrl = config.API_URL;

  public static async get<T>(url: string, params?: any): Promise<T> {
    try {
      const response = await axios.get(`${this.baseUrl}${url}`, { params });
      return response.data;
    } catch (e) {
      console.log('api call error')
      return Promise.reject(e);
    }
  }
  public static async post<T>(url: string, params: any): Promise<T> {
    try {
      const response = await axios.post(`${this.baseUrl}${url}`,
        { params },
        {
          withCredentials: true
        }
      );
      return response.data;
    }
    catch (e) {
      console.log('api call error')
      return Promise.reject(e);
    }
  }
}