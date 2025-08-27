
// import { Component } from '@angular/core';
// import { Router } from '@angular/router';
// @Component({
//   selector: 'app-create-quiz',
//   templateUrl: './create-quiz.component.html',
//   styleUrls: ['./create-quiz.component.css']
// })
// export class CreateQuizComponent {
//   currentIndex = 0;
//   selectedOption: string | null = null;
//   constructor(private router: Router){}

//   questions = [
//     {
//       question: 'Question 1: What is Angular?',
//       options: ['A framework', 'A programming language', 'A database', 'An operating system'],
//       correctAnswer: 'A framework'
//     },
//     {
//       question: 'Question 2: How does Angular differ from AngularJS?',
//       options: ['Completely different', 'Angular is the newer version', 'AngularJS is the newer version'    ],
//       correctAnswer: 'Angular is the newer version'
//     },
//     {
//       question: 'Question 3: How does Latest Version of Angular?',
//       options: ['14', '15', '16','17'],
//       correctAnswer: '17'
//     },
//     {
//       question: 'Question 4: How  to created by Angular?',
//       options: ['Google', 'Facebook', 'Instagram','Snapchat'],
//       correctAnswer: 'Google'
//     },
//     {
//       question: 'Question 5:What is TypeScript a Part of Angular?',
//       options: ['No', 'Yes', 'All of the Above'],
//       correctAnswer: 'Yes'
//     },
//     {
//       question: 'Question 6:What is TypeScript a Part of Angular?',
//       options: ['No', 'Yes', 'All of the Above'],
//       correctAnswer: 'Yes'
//     },
  
//   ];

//   nextQuestion() {
//     if (this.selectedOption==null) {
//       alert('Please select your correct answer and then click to nect question')
//     } else {
//       if (this.currentIndex < this.questions.length - 1) {
//         this.currentIndex++;
//         this.selectedOption = null; 
//       }
      
//     }
//   }
  
//   signout() {
//     this.router.navigate(['/home']);
//   }
// }

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ServiceService } from '../../services/service.service';

@Component({
  selector: 'app-create-quiz',
  templateUrl: './create-quiz.component.html',
  styleUrls: ['./create-quiz.component.css']
})
export class CreateQuizComponent implements OnInit {
  quizId: string | null = null;
  quizTitle: string = '';
  questions: any[] = Array.from({ length: 10 }, () => ({
    question: '',
    options: ['', '', '', ''],
    correctAnswer: ''
  }));

  constructor(
    private route: ActivatedRoute,
    private service: ServiceService,
    private router: Router
  ) {}

ngOnInit(): void {
  this.quizId = this.route.snapshot.paramMap.get('id');
  if (this.quizId) {
    this.service.getQuizById(this.quizId).subscribe((quiz: any) => {
      this.quizTitle = quiz.title;
      this.questions = quiz.questions;
    });
  }
}



  // saveQuiz() {
  //   const quiz = {
  //     title: this.quizTitle,
  //     questions: this.questions
  //   };

  //   if (this.quizId) {
  //     // update existing quiz
  //     this.service.updateQuiz(this.quizId, quiz).subscribe(() => {
  //       alert('Quiz Updated Successfully!');
  //       this.router.navigate(['/dashboard']);
  //     });
  //   } else {
  //     // create new quiz
  //     this.service.addQuiz(quiz).subscribe(() => {
  //       alert('Quiz Created Successfully!');
  //       this.router.navigate(['/dashboard']);
  //     });
  //   }
  // }
  createQuiz() {
  const quiz = {
    title: this.quizTitle,
    questions: this.questions
  };

  if (this.quizId) {
    // update existing quiz
    this.service.updateQuiz(this.quizId, quiz).subscribe(() => {
      alert('Quiz Updated Successfully!');
      this.router.navigate(['/dashboard']);
    });
  } else {
    // create new quiz
    this.service.addQuiz(quiz).subscribe(() => {
      alert('Quiz Created Successfully!');
      this.router.navigate(['/dashboard']);
    });
  }
}

}
