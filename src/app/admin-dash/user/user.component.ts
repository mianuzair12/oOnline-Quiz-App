import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ServiceService } from '../../services/service.service';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent implements OnInit {
  userData: any[] = [];

  constructor(private router: Router, private service: ServiceService) {}

  ngOnInit() {
    this.getData();
  }

  getData() {
    this.service.getUserLogin().subscribe((data: any) => {
      this.userData = data;
      console.log("User Login Records:", this.userData);
    });
  }

  signout() {
    this.router.navigate(['/home']);
  }
}
