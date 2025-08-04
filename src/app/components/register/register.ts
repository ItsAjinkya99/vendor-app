import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';
import { MaterialModule } from '../../shared/material.module';


@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, MaterialModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register implements OnInit {
  registerForm: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.registerForm = this.fb.group({
      firstname: ['', Validators.required],
      lastname: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit(): void {

  }

  register(formData: NgForm) {
    // const data: object = {};
    console.log(formData);
    this.authService.register(formData).subscribe((res) => {
      console.log(res);
      if (res.vendorId) {

        this.router.navigate(['/login'], { replaceUrl: true });

      }
    }, (err) => {
      console.log(err)
    })
  }
}
