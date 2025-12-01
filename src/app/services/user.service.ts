import { Injectable } from '@angular/core';
import { User } from '../interfaces/user';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private API_URL = 'https://jsonplaceholder.typicode.com/users';



  constructor(private http: HttpClient) { }
  getUsers() {
    return this.http.get<User[]>(this.API_URL);
  }
}
