import { Component, signal, WritableSignal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../../services/auth/auth.service';
import { SignupData } from '../../../shared/models/signup/isignup';
import { Router } from '@angular/router';
import { Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
})
export class SignupComponent {
  signupForm!: FormGroup;
  type: WritableSignal<boolean> = signal<boolean>(false);
  type2: WritableSignal<boolean> = signal<boolean>(false);
  isLoading: WritableSignal<boolean> = signal<boolean>(false);
  errorMessage: WritableSignal<string> = signal<string>('');
  authSubscribe!: Subscription;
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
  confirmPassword(group: AbstractControl) {
    const password = group.get('password')?.value;
    const rePassword = group.get('rePassword')?.value;
    if (password === rePassword) {
      return null;
    } else {
      return { mismatch: true };
    }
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

    this.signupForm = this.fb.group(
      {
        name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(10)]],
        email: ['', [Validators.email, Validators.required]],
        password: [
          '',
          [Validators.required, Validators.pattern('^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d]{5,}$')],
        ],
        rePassword: ['', [Validators.required]],
        phone: ['', [Validators.required, Validators.pattern('^01[0125][0-9]{8}$')]],
      },
      { validators: this.confirmPassword },
    );
  }

  signup() {
    this.authSubscribe?.unsubscribe();
    this.errorMessage.set('');
    if (this.signupForm.valid) {
      this.isLoading.set(true);
      const data: Partial<SignupData> = this.signupForm.value;
      this.authSubscribe = this.authService.signUp(data).subscribe({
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
      this.signupForm.markAllAsTouched();
    }
  }
}
