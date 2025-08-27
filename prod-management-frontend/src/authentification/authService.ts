import api from '../axiosConfig';

export type User = {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: 'admin' | 'customer';
    isBanned: boolean;
};

export type SignupData = {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
};

type LoginResponse = {
    user: User;
};

export const login = async (email: string, password: string): Promise<LoginResponse> => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
};

export const signup = async (data: SignupData): Promise<User> => {
    const response = await api.post('/auth/signup', data);
    return response.data;
};

export const fetchUserProfile = async (): Promise<User> => {
    const response = await api.get('/users/profile');
    return response.data;
};

export const logout = async () => {
    const response = await api.post('/auth/logout');
    return response.data;
};