import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Subscription } from 'rxjs';
import { ModalService } from '../service/modal.service';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, CommonModule, ReactiveFormsModule],
  templateUrl: './layout.component.html'
})
export class LayoutComponent {

  scrollVisible: boolean = false;
  isVisible = false;
  isBackdropVisible = false;

  private modalSubscription!: Subscription;
  private backdropSubscription!: Subscription;

  // 🔹 FORMS
  loginForm!: FormGroup;
  signupForm!: FormGroup;

  // 🔹 PASSWORD RULE
  passwordPattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  // 🔹 EYE TOGGLE STATES
  showLoginPassword = false;
  showSignupPassword = false;
  showSignupConfirmPassword = false;

  constructor(
    private modalService: ModalService,
    private fb: FormBuilder
  ) {}

  ngOnInit() {
    this.initForms();

    // MODAL STATE
    this.modalSubscription = this.modalService.modalState$.subscribe(
      state => this.isVisible = state
    );
    this.backdropSubscription = this.modalService.backdropState$.subscribe(
      state => this.isBackdropVisible = state
    );
  }

  initForms() {
    // LOGIN FORM
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [
        Validators.required,
        Validators.pattern(this.passwordPattern)
      ]]
    });

    // SIGNUP FORM
    this.signupForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [
        Validators.required,
        Validators.pattern(this.passwordPattern)
      ]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatch });
  }

  // 🔹 TOGGLE EYE ICONS
  toggleLoginPassword() {
    this.showLoginPassword = !this.showLoginPassword;
  }

  toggleSignupPassword() {
    this.showSignupPassword = !this.showSignupPassword;
  }

  toggleSignupConfirmPassword() {
    this.showSignupConfirmPassword = !this.showSignupConfirmPassword;
  }

  // 🔹 PASSWORD MATCH VALIDATOR
  passwordMatch(form: FormGroup) {
    const pass = form.get('password')?.value;
    const confirm = form.get('confirmPassword')?.value;
    return pass === confirm ? null : { notMatch: true };
  }

  // 🔹 FORM SUBMIT
  submitLogin() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    console.log('LOGIN DATA', this.loginForm.value);
  }

  submitSignup() {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }
    console.log('SIGNUP DATA', this.signupForm.value);
    this.closeModal();
  }

  // 🔹 MODAL
  closeModal() {
    this.modalService.closeModal();
  }

  ngOnDestroy() {
    this.modalSubscription?.unsubscribe();
    this.backdropSubscription?.unsubscribe();
  }

  // 🔹 SCROLL
  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.scrollVisible = window.scrollY > 100;
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  switchTab(tab: 'login' | 'signup') {
  if(tab === 'login') {
    // activate login tab
    const loginTab = document.querySelector('button[data-bs-target="#fc1"]') as HTMLElement;
    loginTab?.click();
  } else {
    // activate signup tab
    const signupTab = document.querySelector('button[data-bs-target="#fc2"]') as HTMLElement;
    signupTab?.click();
  }
}

}
