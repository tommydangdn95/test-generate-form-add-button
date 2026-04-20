import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

interface IAttributeValue  {
  value: FormControl<string>;
}

interface IAttribute {
  name: FormControl<string>;
  values: FormArray<FormControl<IAttributeValue>>;
}


interface IFormCreate {
  productName: FormControl<string>;
  attributes: FormArray<FormGroup<IAttribute>>;
}

@Component({
  selector: 'app-form-create',
  imports: [
    CommonModule,
    ReactiveFormsModule,
  ],
  templateUrl: './form-create.component.html',
  styleUrl: './form-create.component.css',
  standalone: true
})
export class FormCreateComponent {
  private fb = inject(FormBuilder);
  showAddAttribute = false;

  form = this.fb.group<IFormCreate>({
    productName: new FormControl<string>('', {validators: [], nonNullable: true}),
    attributes: new FormArray<FormGroup<IAttribute>>([])
  })

  get attributes(): FormArray<FormGroup<IAttribute>> {
    return this.form.controls.attributes;
  }

  addValue() {

  }

  addAttribute(): void {
    const attributeGroup = new FormGroup<IAttribute>({
      name: new FormControl<string>('', { validators: [Validators.required], nonNullable: true }),
      values: new FormArray<FormControl<IAttributeValue>>([])
    })

    this.attributes.push(attributeGroup);
  }

  getValues(attrIndex: number): FormArray<FormControl<IAttributeValue>> {
    return this.attributes.at(attrIndex).controls.values;
  }

  onSubmit() {}

}
