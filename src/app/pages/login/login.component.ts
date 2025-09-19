import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'twiins-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  showSpinner = false;
  error: string | null = null;

  newForm = this.fb.group({
    emailForm: ['', [Validators.required, Validators.email]],
    passwordForm: ['', [Validators.required]]
  });

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private toastrService: ToastrService,

    ) {}

  login(e: Event) {
    debugger
    e.preventDefault();
    if (this.newForm.invalid) {
      this.newForm.markAllAsTouched();
      return;
    }
    this.showSpinner = true;
    this.error = null;

    const payload = {
      email: this.newForm.value.emailForm as string,
      password: this.newForm.value.passwordForm as string
    };

    this.auth.login(payload).subscribe({
      next: () => {
        this.showSuccess('Listo','Ingreso Correcto')
        this.router.navigate(['/employees']);
      },
      error: (err) => {
        this.showError('Oops',err.error.response)
      }
    });
  }

  openDialogEnterpriseRegister() {}

  showError(error, mensaje: string) {
        this.toastrService.error(error, mensaje, {
            timeOut: 2000,
            positionClass: 'toast-bottom-center'
        });
    }

    showSuccess(success, mensaje: string) {
        this.toastrService.success(success, mensaje, {
            timeOut: 2000,
            positionClass: 'toast-bottom-center'
        });
    }

    showInfo(success, mensaje) {
        this.toastrService.info(success, mensaje, {
            timeOut: 2000,
            positionClass: 'toast-bottom-center'
        });
    }

}
