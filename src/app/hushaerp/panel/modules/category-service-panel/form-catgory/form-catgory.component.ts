import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Category } from '../../../../feature/models/category';

@Component({
    selector: 'jhi-form-catgory',
    templateUrl: './form-catgory.component.html',
    styles: [],
    standalone: false
})
export class FormCatgoryComponent implements OnInit {
  GroupForm: FormGroup ;
  @Output() submitButton: EventEmitter<any>;
  @Input() dataServiceInput: Category;
  emitData: Category = new Category();
  constructor(private fb: FormBuilder) {
    this.submitButton = new EventEmitter<any>();
    this.dataServiceInput = new Category();
  }

  ngOnInit(): void {
    this.GroupForm = this.fb.group({
      title: ['', [Validators.required]],
      description: ['', [Validators.required]]
    });
    if (this.dataServiceInput) {
      this.getTitle().setValue(this.dataServiceInput.title);
      // this.getDescription().setValue(this.dataServiceInput.description);
    }
  }
  getTitle() {
    return this.GroupForm.get('title');
  }

  getDescription() {
    return this.GroupForm.get('description');
  }

  appendData() {
    this.emitData.id = this.dataServiceInput.id || null;
    this.emitData.title = this.getTitle().value;
  }
  submit() {

    this.appendData();
    this.submitButton.emit(this.emitData);
  }

}
