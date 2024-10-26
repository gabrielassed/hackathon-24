import axios from 'axios';

const instance = axios.create({
    baseURL: 'http://localhost:8000',
});

instance.defaults.headers['Authorization'] = 'Token 89937ad15b3104ee0d1eb71912d1e8e2fe28e7740ea97056ad86e378a0e9e767';

export default instance;