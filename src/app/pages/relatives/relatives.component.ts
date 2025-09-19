import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { ToastrService } from 'ngx-toastr';
import { RelativesService } from '../../services/relatives.service';
import { EmployeeService } from '../../services/employee.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'twiins-relatives',
  templateUrl: './relatives.component.html',
  styleUrls: ['./relatives.component.scss']
})
export class RelativesComponent implements OnInit {
  showSpinner = false;
  editingId: number = null;

  employees: any[] = [];
  employeesMap: { [id: number]: string } = {};

  displayedColumns = ['employee', 'name', 'relationship', 'birth_date', 'actions'];
  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  form = this.fb.group({
    employee_id: [null, [Validators.required]],
    name: ['', [Validators.required, Validators.maxLength(250)]],
    relationship: ['', [Validators.required, Validators.maxLength(150)]],
    birth_date: ['', [Validators.required]]
  });

  constructor(
    private fb: FormBuilder,
    private api: RelativesService,
    private employeesApi: EmployeeService,
    private toast: ToastrService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;

    this.employeesApi.list().subscribe({
      next: (res: any) => {
        var arr = res && res.data ? res.data : [];
        this.employees = arr;
        for (var i = 0; i < arr.length; i++) this.employeesMap[arr[i].id] = arr[i].full_name;

        var empId = parseInt(this.route.snapshot.paramMap.get('id') || '0', 10);
        if (empId) this.form.patchValue({ employee_id: empId });
      },
      error: () => {}
    });

    this.load();
  }

  employeeName(id: number) {
    return this.employeesMap[id] || id;
  }

  load() {
    this.showSpinner = true;
    this.api.list().subscribe({
      next: (res: any) => {
        this.dataSource.data = res && res.data ? res.data : [];
        this.showSpinner = false;
      },
      error: () => {
        this.showSpinner = false;
        this.toast.error('No se pudo cargar', 'Familiares');
      }
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast.error('Revise el formulario', 'Oops');
      return;
    }

    this.showSpinner = true;
    var payload: any = this.form.value;

    if (this.editingId) {
      this.api.update(this.editingId, payload).subscribe({
        next: () => { this.toast.success('Familiar actualizado', 'OK'); this.cancel(); this.load(); },
        error: (err) => { this.showSpinner = false; this.toast.error((err && err.error && err.error.message) || 'Error', 'Oops'); }
      });
    } else {
      this.api.create(payload).subscribe({
        next: () => { this.showSpinner = false; this.toast.success('Familiar creado', 'OK'); this.form.reset(); this.load(); },
        error: (err) => { this.showSpinner = false; this.toast.error((err && err.error && err.error.message) || 'Error', 'Oops'); }
      });
    }
  }

  edit(row: any) {
    this.editingId = row.id;
    this.form.patchValue({
      employee_id: row.employee_id,
      name: row.name,
      relationship: row.relationship,
      birth_date: row.birth_date
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancel() {
    this.editingId = null;
    this.form.reset();
  }

  remove(id: number) {
    if (!confirm('¿Eliminar familiar?')) return;
    this.api.delete(id).subscribe({
      next: () => { this.toast.success('Familiar eliminado', 'OK'); this.load(); },
      error: (err) => this.toast.error((err && err.error && err.error.message) || 'Error', 'Oops')
    });
  }
}
