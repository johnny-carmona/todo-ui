export interface User {
  name: string;
  lastName: string;
  email: string;
  loggedIn: boolean;
}

export interface GoogleUserInfo {
  family_name: string;
  given_name: string;
  name: string;
  email: string;
  id: string;
  locale: string;
  verified_email: boolean;
  picture: string;
}