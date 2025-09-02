import { Component, OnInit } from '@angular/core';
import { ActivatedRoute,Router } from '@angular/router';
import { UserServiceService } from '../../services/user-service.service';

@Component({
  selector: 'app-mcqs-test',
  templateUrl: './mcqs-test.component.html',
  styleUrl: './mcqs-test.component.css'
})
export class McqsTestComponent {
  quiz: any;
  userAnswers: string[] = [];
  submitted = false;
  correctCount = 0;
 quizId!: string;
  constructor(private route: ActivatedRoute, private service: UserServiceService,
    private router:Router
  ) {}

  // ngOnInit(): void {
  //   const id = this.route.snapshot.paramMap.get('id');
  //   if (id) {
  //     this.service.getQuizById(id).subscribe((data: any) => {
  //       this.quiz = data;
  //       this.userAnswers = new Array(this.quiz.questions.length).fill('');
  //     });
  //   }
  // }
ngOnInit(): void {
  const id = this.route.snapshot.paramMap.get('id');
  if (id) {
    this.service.getQuizById(id).subscribe((data: any) => {
      this.quiz = data;
      // normalize: ensure every question has correctAnswer
      this.quiz.questions = this.quiz.questions.map((q: any) => ({
        ...q,
        correctAnswer: q.correctAnswer ?? q.answer
      }));
      this.userAnswers = new Array(this.quiz.questions.length).fill('');
    });
  }
}

  // submitQuiz() {
  //   this.correctCount = this.quiz.questions.filter(
  //     (q: any, i: number) => q.answer === this.userAnswers[i]
  //   ).length;
  //   this.submitted = true;
  // }
//   submitQuiz() {
//   this.correctCount = this.quiz.questions.filter((q: any, i: number) => {
//     // support both shapes: {correctAnswer} or {answer}
//     const correct = ((q.correctAnswer ?? q.answer) ?? '')
//       .toString().trim().toLowerCase();
//     const given = (this.userAnswers[i] ?? '')
//       .toString().trim().toLowerCase();
//     return correct !== '' && correct === given;
//   }).length;

//   this.submitted = true;
// }
submitQuiz() {
  this.correctCount = this.quiz.questions.filter(
    (q: any, i: number) =>
      (q.correctAnswer ?? q.answer)?.trim().toLowerCase() ===
      (this.userAnswers[i] ?? '').trim().toLowerCase()
  ).length;

  this.submitted = true;

  // ✅ save result in API
const result = {
  userId: localStorage.getItem('userId') ?? 'guest',
  quizId: this.quiz.id,   // 👈 important
  score: this.correctCount,
  total: this.quiz.questions.length,
  date: new Date().toISOString()
};

this.service.saveResult(result).subscribe(() => {
  console.log('Result saved successfully');
  console.log('Saving result:', result);

});

}
back() {
 this.router.navigate(['/user-dash/userranking', this.quiz.id]);

}

}
