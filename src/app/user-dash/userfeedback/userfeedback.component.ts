import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserServiceService } from '../../services/user-service.service';

@Component({
  selector: 'app-userfeedback',
  templateUrl: './userfeedback.component.html',
  styleUrls: ['./userfeedback.component.css']
})
export class UserfeedbackComponent {
  feedbackForm: FormGroup;

  constructor(private fb: FormBuilder, private service: UserServiceService) {
    this.feedbackForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      message: ['', [Validators.required, Validators.maxLength(256)]],
      email: ['', [Validators.required, Validators.email]],
      telephone: [''],
      city: [''],
      country: ['']
    });
  }

  submitFeedback() {
    if (this.feedbackForm.valid) {
      const feedbackData = this.feedbackForm.value;

      console.log("Sending feedback:", feedbackData);

      // ✅ API me save karo
      this.service.saveFeedback(feedbackData).subscribe(() => {
        alert("Feedback submitted successfully ✅");
      });

      // ✅ Email bhejo (backend ke through)
      this.service.sendFeedbackEmail(feedbackData).subscribe(() => {
        console.log("Email sent successfully");
      });
    }
  }
}
