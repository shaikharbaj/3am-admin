import {createContext,useContext,useState} from 'react';
import {api} from './api';
const C=createContext<any>(null);
export function AuthProvider({children}:{children:React.ReactNode}){const [token,setToken]=useState(localStorage.getItem('admin_token'));const login=async(email:string,password:string)=>{const r=await api.post('/auth/login',{email,password});localStorage.setItem('admin_token',r.data.data.token);setToken(r.data.data.token)};const logout=()=>{localStorage.removeItem('admin_token');setToken(null)};return <C.Provider value={{token,login,logout}}>{children}</C.Provider>}
export const useAuth=()=>useContext(C);
