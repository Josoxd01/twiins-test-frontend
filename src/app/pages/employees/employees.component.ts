import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';

@Component({
  selector: 'twiins-employees',
  templateUrl: './employees.component.html'
})
export class EmployeesComponent implements OnInit {
  showSpinner = false;
  editingId: number | null = null;

  displayedColumns = ['full_name','email','job','entry_date','actions'];
  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  form = this.fb.group({
    full_name: ['', [Validators.required, Validators.maxLength(250)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    job: ['', [Validators.required, Validators.maxLength(150)]],
    entry_date: ['', [Validators.required]]
  });

  constructor(
    private fb: FormBuilder,
    private api: EmployeeService,
    private toast: ToastrService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    this.dataSource.filterPredicate = (d: any, f: string) =>
      (d.full_name + ' ' + d.email + ' ' + d.job + ' ' + d.entry_date).toLowerCase().indexOf((f || '').toLowerCase()) !== -1;
    this.load();
  }

  load() {
    this.showSpinner = true;
    this.api.list().subscribe({
      next: (res: any) => {
        this.dataSource.data = (res && res.data) ? res.data : [];
        this.showSpinner = false;
      },
      error: () => {
        this.showSpinner = false;
        this.toast.error('No se pudo cargar', 'Empleados');
      }
    });
  }


  submit() {
    if (this.form.invalid) {
      this.toast.error('Revise el formulario', 'Oops');
      this.form.markAllAsTouched();
      return;
    }
    this.showSpinner = true;
    const payload = this.form.value;

    if (this.editingId) {
      this.api.update(this.editingId, payload).subscribe({
        next: () => { this.toast.success('Empleado actualizado', 'OK'); this.cancel(); this.load(); },
        error: (err) => {
          this.showSpinner = false;
          const msg = (err && err.error && err.error.message) ? err.error.message : 'Error';
          this.toast.error(msg, 'Oops');
        }
      });
    } else {
      this.api.create(payload).subscribe({
        next: () => { this.showSpinner = false; this.toast.success('Empleado creado', 'OK'); this.form.reset(); this.load(); },
        error: (err) => {
          this.showSpinner = false;
          const msg = (err && err.error && err.error.message) ? err.error.message : 'Error';
          this.toast.error(msg, 'Oops');
        }
      });
    }
  }

  edit(row: any) {
    this.editingId = row.id;
    this.form.patchValue({
      full_name: row.full_name,
      email: row.email,
      job: row.job,
      entry_date: row.entry_date
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancel() { this.editingId = null; this.form.reset(); }

  remove(id: number) {
    if (!confirm('¿Eliminar empleado?')) return;
    this.api.delete(id).subscribe({
      next: () => { this.toast.success('Empleado eliminado', 'OK'); this.load(); },
      error: (err) => {
        const msg = (err && err.error && err.error.message) ? err.error.message : 'Error';
        this.toast.error(msg, 'Oops');
      }
    });
  }

  relatives(id: number) { this.router.navigate(['/employees', id, 'relatives']); }

  relativesColumns = ['name', 'relationship', 'birth_date'];
  relativesDataSource = new MatTableDataSource<any>([]);
  selectedEmployee: any = null;

  showRelatives(row: any) {
    this.selectedEmployee = row;
    this.relativesDataSource.data = (row && row.relatives) ? row.relatives : [];
  }
  // cerrar/ocultar la tabla de familiares

  closeRelatives() {
    this.selectedEmployee = null;
    this.relativesDataSource.data = [];
  }
}
