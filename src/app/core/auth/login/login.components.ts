import { Component, signal, WritableSignal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { AuthService } from '../../services/auth/auth.service';
import { Router } from '@angular/router';
import { signInData } from '../../../shared/models/isignin/isignin';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  loginForm!: FormGroup;
  type: WritableSignal<boolean> = signal<boolean>(false);
  isLoading: WritableSignal<boolean> = signal<boolean>(false);
  authSubscribe!: Subscription;
  errorMessage: WritableSignal<string> = signal<string>('');

  constructor(
    public readonly authService: AuthService,
    private readonly router: Router,
    private fb: FormBuilder,
  ) {}
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.intiatForm();
  }

  // generate form
  intiatForm() {
    // this.signupForm =
    //   new FormGroup(
    //     {
    //       name: new FormControl('', [
    //         Validators.required,
    //         Validators.minLength(3),
    //         Validators.maxLength(10),
    //       ]),
    //       email: new FormControl('', [Validators.email, Validators.required]),
    //       password: new FormControl('', [
    //         Validators.required,
    //         Validators.pattern('^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d]{5,}$'),
    //       ]),
    //       rePassword: new FormControl('', [Validators.required]),
    //       phone: new FormControl('', [
    //         Validators.required,
    //         Validators.pattern('^01[0125][0-9]{8}$'),
    //       ]),
    //     },
    //     { validators: this.confirmPassword },
    //   );

    // form builder

    this.loginForm = this.fb.group({
      email: ['', [Validators.email, Validators.required]],
      password: [
        '',
        [Validators.required, Validators.pattern('^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d]{5,}$')],
      ],
    });
  }

  login() {
    this.authSubscribe?.unsubscribe();
    this.errorMessage.set('');

    if (this.loginForm.valid) {
      this.isLoading.set(true);
      const data: Partial<signInData> = this.loginForm.value;
      this.authSubscribe = this.authService.logIn(data).subscribe({
        next: (res) => {
          this.isLoading.set(false);
          localStorage.setItem('userToken', res.token);

          this.router.navigate(['/home']);
        },
        error: (err) => {
          this.errorMessage.set(err.error.message);
          this.isLoading.set(false);
        },
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }
}
