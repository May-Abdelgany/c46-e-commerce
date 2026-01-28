export interface Isignup {
  message: string;
  user: User;
  token: string;
}

interface User {
  name: string;
  email: string;
  role: string;
}

export interface SignupData {
  name: string ;
  email: string ;
  password: string ;
  rePassword: string ;
  phone: string ;
}
