import { Component, inject, Inject, OnInit } from '@angular/core';
import { MaterialModule } from '../../shared/material.module';
import { FormBuilder, FormGroup, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../shared/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrl: './login.scss',
  imports: [MaterialModule, ReactiveFormsModule],
  standalone: true
})
export class Login implements OnInit {

  fb = inject(FormBuilder);

  loginForm: FormGroup = this.fb.group({});

  ngOnInit(): void {
    console.log('Login component initialized');
    this.loginForm = this.fb.group({
      vendorId: ['14472', Validators.required],
      email: ['ajinkya@p.com', [Validators.required, Validators.email]],
      password: ['Ajinkya@123', [Validators.required, Validators.minLength(6)]]
    });
  }

  constructor(private authService: AuthService, private router: Router) { }

  login(formData: NgForm) {

    this.authService.login(formData).subscribe({
      next: (res) => {

        if (res['success'] && res['success'] == true) {

          this.router.navigate(["/home"], { replaceUrl: true }).then(() => {
            localStorage.setItem('user', JSON.stringify(res.user));
            this.authService.authState.set(true);
          });
        }
      }
    })
  }
}
