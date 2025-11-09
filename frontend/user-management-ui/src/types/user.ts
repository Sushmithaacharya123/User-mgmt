export interface Address {
  street: string;
  city: string;
  state: string;
  zip_code: string;
}

export interface User {
  _id?: string;
  name: string;
  email: string;
  age: number;
  role: string;
  joined_on?: string;
  addresses?: Address[];
}
