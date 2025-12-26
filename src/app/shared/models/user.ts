export interface Iuser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'Admin' | 'User' | 'Manager';
  status: 'Active' | 'Inactive';
  gender: 'Male' | 'Female' | 'Other';
  age: number;
  joinedDate: string; 
  profileImage: string;
  city: string;
  description: string; 
}
