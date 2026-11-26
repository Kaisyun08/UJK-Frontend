import axios from 'axios'


const API_URL = 'http://192.168.11.191:3000/api/siswa';

export const getAllSiswa = () => {
    return axios.get(API_URL);
}
export const createSiswa = (data) => {
    return axios.post(API_URL, data);
}
export const updateSiswa = (id, data)=> {
    return axios.put(`${API_URL}/${id}`, data);
}
export const deleteSiswa = (id)=> {
    return axios.delete(`${API_URL}/${id}`)
}