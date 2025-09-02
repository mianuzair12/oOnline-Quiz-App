import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserServiceService {

nav: boolean = false;
  isAdminPage: boolean = false;
  isUserPage:boolean =  false;
  username: string = '';
    private apiUrl = 'http://localhost:3000'; // yahan apna json-server ka URL daalo
   constructor(private http:HttpClient) {}
     // Register new user

     // Save login user
  addUserLogin(data: any) {
    return this.http.post(`${this.apiUrl}/UserLogin`, data);
  }

  // service.service.ts
addQuiz(data: any) {
  return this.http.post(`${this.apiUrl}/quizzes`, data);
}

getQuizzes() {
  return this.http.get(`${this.apiUrl}/quizzes`);
}
getQuizById(id: string) {
  return this.http.get(`${this.apiUrl}/quizzes/${id}`);
}
updateQuiz(id: string, data: any) {
  return this.http.put(`${this.apiUrl}/quizzes/${id}`, data);
}

deleteQuiz(id: string) {
  return this.http.delete(`${this.apiUrl}/quizzes/${id}`);
}

// Add user
addUser(data: any) {
  return this.http.post(`${this.apiUrl}/usersRegister`, data);
}

// Get all users
getUsers() {
  return this.http.get(`${this.apiUrl}/usersRegister`);
}

// User login (find by email + password)
loginUser(email: string, password: string) {
  return this.http.get(`${this.apiUrl}/UserLogin?email=${email}&password=${password}`);
}

getUserLogin() {
  return this.http.get(`${this.apiUrl}/UserLogin`);
}

saveResult(result: any) {
  return this.http.post(`http://localhost:3000/userResult`, result);
}

getResultsByQuiz(quizId: string) {
  return this.http.get<any[]>(`http://localhost:3000/userResult?quizId=${quizId}`);
}

getAllResults() {
  return this.http.get<any[]>(`http://localhost:3000/userResult`);
}

saveFeedback(data: any) {
  return this.http.post('http://localhost:3000/feedback', data);
}

sendFeedbackEmail(data: any) {
  // Agar tum Nodemailer backend use karte ho to API call hogi
  return this.http.post('http://localhost:3000/send-email', data);
}

  }
 
  


