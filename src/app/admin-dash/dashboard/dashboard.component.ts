import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NavbarComponent } from '../../navbar/navbar.component';
import { ServiceService } from '../../services/service.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  quizzes: any[] = [];
  constructor(private router: Router,
    public serviceService: ServiceService) { }
  // ngOnInit() {
  //   this.serviceService.nav = true;
  //   // if (this.router.url == '/admin-dash/dashboard') {
  //   // }
  // }
   ngOnInit(): void {
       this.serviceService.nav = true;
   if (this.router.url == '/admin-dash/dashboard') {
   }
    this.loadQuizzes();
  }

  // loadQuizzes() {
  //   this.serviceService.getQuizzes().subscribe((data: any) => {
  //     this.quizzes = data;
  //   });
  // }
loadQuizzes() {
  this.serviceService.getQuizzes().subscribe((data: any) => {
    console.log('Quizzes from API:', data);  // 👈 ye check karo
    this.quizzes = data;
  });
}

  deleteQuiz(id: string) {
    if (confirm('Are you sure?')) {
      this.serviceService.deleteQuiz(id).subscribe(() => {
        this.loadQuizzes();
      });
    }
  }

  // editQuiz(quiz: any) {
  //   this.serviceService.getQuizzes().subscribe((data:any) => {
  //   this.router.navigate(['/create-quiz', quiz.id]);
  //   console.log(data)
  // }
  // )}
  // editQuiz(quiz: any) {
  // if (!quiz || !quiz.id) {
  //   console.error('Quiz object missing Id:', quiz);
  //   return;
  // }
  // this.router.navigate(['/Create-Quiz', quiz.id]);  // ✅ Correct

editQuiz(quiz: any) {
  if (!quiz || !quiz.id) {
    console.error('Quiz object missing Id:', quiz);
    return;
  }
  this.router.navigate(['/admin-dash/Create-Quiz', quiz.id]); 
} 

  // startQuiz(id: string) {
  //   this.router.navigate(['/start-quiz', id]); 
  // }
  signout() {
    this.router.navigate(['/home']);
  }
}
