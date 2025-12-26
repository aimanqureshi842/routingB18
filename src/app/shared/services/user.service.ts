import { Injectable } from '@angular/core';
import { Iuser } from '../models/user';
import { Observable, of } from 'rxjs';
import { Iresponse } from '../models/response';

@Injectable({
  providedIn: 'root'
})
export class UserService {
users: Iuser[] = [
  {
    id: 'u101',
    name: 'Aiman Khan',
    email: 'aiman.khan@gmail.com',
    phone: '9876543210',
    role: 'Admin',
    status: 'Active',
    gender: 'Female',
    age: 24,
    joinedDate: '2024-01-10',
    profileImage: 'https://img.freepik.com/free-photo/young-beautiful-girl-posing-black-leather-jacket-park_1153-8104.jpg',
    city: 'Pune',
    description: 'Frontend Angular developer with strong UI skills. Works closely with design and backend teams.'
  },
  {
    id: 'u102',
    name: 'Rahul Sharma',
    email: 'rahul.sharma@gmail.com',
    phone: '9123456780',
    role: 'User',
    status: 'Active',
    gender: 'Male',
    age: 27,
    joinedDate: '2023-11-22',
    profileImage: '',
    city: 'Delhi',
    description: 'Regular platform user managing daily activities. Actively engages with dashboard features.'
  },
  {
    id: 'u103',
    name: 'Neha Verma',
    email: 'neha.verma@gmail.com',
    phone: '9012345678',
    role: 'User',
    status: 'Inactive',
    gender: 'Female',
    age: 25,
    joinedDate: '2023-08-05',
    profileImage: 'https://img.freepik.com/free-photo/portrait-happy-smiling-woman-standing-square-sunny-summer-spring-day-outside_231208-6734.jpg',
    city: 'Indore',
    description: 'Previously active user with content contributions. Currently inactive due to personal reasons.'
  },
  {
    id: 'u104',
    name: 'Amit Patel',
    email: 'amit.patel@gmail.com',
    phone: '9988776655',
    role: 'Manager',
    status: 'Active',
    gender: 'Male',
    age: 32,
    joinedDate: '2022-02-18',
    profileImage: '',
    city: 'Ahmedabad',
    description: 'Manages user operations and approvals. Ensures smooth coordination across teams.'
  },
  {
    id: 'u105',
    name: 'Sneha Kulkarni',
    email: 'sneha.kulkarni@gmail.com',
    phone: '9090909090',
    role: 'User',
    status: 'Active',
    gender: 'Female',
    age: 26,
    joinedDate: '2024-05-30',
    profileImage: '',
    city: 'Nagpur',
    description: 'Newly onboarded user exploring platform features. Shows high engagement and consistency.'
  }
];

  constructor() { }
  fetchAllUser(): Observable<Iresponse<Iuser[]>> {
    return of({
      success: true,
      msg: {
        msg: 'Users fetched successfully',
        data: this.users
      }
    })
  }

  fetchUser(id:string):Observable<Iresponse<Iuser>>{
 let user=this.users.find(user=>user.id===id) as Iuser
 return of ({
success:true,
msg:{
  msg:'user fetched successfully',
  data:user
}
 })
  }

  createUser(userObj:Iuser):Observable<Iresponse<Iuser>>{
    this.users.unshift(userObj)
    return of({
      success:true,
      msg:{
        msg:'User added successfully',
        data:userObj
      }
    })
  }

  removeUser(id:string):Observable<Iresponse<string>>{
    let getIndex=this.users.findIndex(user=>user.id===id)
    this.users.splice(getIndex,1)
    return of({
      success:true,
      msg:{
        msg:'User removed successfully',
        data:id
      }
    })
  }

  updateUser(updatedObj:Iuser):Observable<Iresponse<Iuser>>{
    let getIndex=this.users.findIndex(user=>user.id===updatedObj.id);
    this.users[getIndex]=updatedObj
    return of({
      success:true,
      msg:{
        msg:'User updated successfully',
        data:updatedObj
      }
    })
  }
}
