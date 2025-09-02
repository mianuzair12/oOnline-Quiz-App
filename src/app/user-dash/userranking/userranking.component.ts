// import { Component } from '@angular/core';
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-userranking',
//   templateUrl: './userranking.component.html',
//   styleUrl: './userranking.component.css'
// })
// export class UserrankingComponent {
//   constructor(private router: Router) { }
//   signout(){
//     this.router.navigate(['/home']);
//   }
// }
import { Component, OnInit } from '@angular/core';
import { UserServiceService } from '../../services/user-service.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-userranking',
  templateUrl: './userranking.component.html',
  styleUrls: ['./userranking.component.css']  // plural "styleUrls"
})
export class UserrankingComponent implements OnInit {
  results: any[] = [];

  constructor(
    private service: UserServiceService,
    private route: ActivatedRoute,
    private router: Router   // 👈 yahan Router inject karna hoga
  ) {}
ngOnInit(): void {
  const quizId = this.route.snapshot.paramMap.get('id');
  if (quizId) {
this.service.getAllResults().subscribe((data: any[]) => {
  this.results = data.sort((a, b) => b.score - a.score);
});


  }
}



  signout() {
    this.router.navigate(['/home']); // 👈 ab kaam karega
  }
}


