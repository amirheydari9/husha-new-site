import { Component, Input, OnInit } from '@angular/core';
// import { TheDocument } from 'src/app/hushaerp/feature/models/document.model';
import { GuidelinesService } from '../../../../feature/services/guidelines.service';
import { IResponse } from '../../../../feature/models/response.model';
import { ToastrService } from 'ngx-toastr';
// import { SweetAlert2Service } from 'src/app/hushaerp/feature/services/sweet-alert2.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import {TheDocument} from '../../../../feature/models/document.model';
import {SweetAlert2Service} from '../../../../feature/services/sweet-alert2.service';

@Component({
    selector: 'app-document',
    templateUrl: './document.component.html',
    styleUrls: ['./document.component.scss'],
    standalone: false
})
export class DocumentComponent implements OnInit {
  @Input() documents: TheDocument[] = [];
  @Input() guidelineId: number;
  formGroup: FormGroup;
  file;
  imageSrc = '';
  get title() {
    return this.formGroup.get('title');
  }
  get data() {
    return this.formGroup.get('data');
  }
  get priority() {
    return this.formGroup.get('priority');
  }
  get name() {
    return this.formGroup.get('name');
  }
  get link() {
    return this.formGroup.get('link');
  }
  constructor(private guidelinesService: GuidelinesService,
    private formBuilder: FormBuilder,
    private toastrService: ToastrService,
    private sweetAlert: SweetAlert2Service) {
    this.formGroup = this.formBuilder.group({
      data: [null, Validators.required],
      title: ['', [Validators.required, Validators.maxLength(200)]],
      priority: [0, [Validators.required]],
      name: ['', [Validators.required]],
      link: [null],
    });
  }
  ngOnInit(): void {
  }
  public delete(rowIndex: number): void {
    this.sweetAlert.customAlert({
      text: 'مورد حذف شود ؟',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'بله',
      cancelButtonText: 'خیر'
    }).then((result: any) => {
      if (result.value) {
        const id = this.documents[rowIndex].id;
        if (id) {
          this.removeDocumentFromGuideline(id);
        } else {
          this.documents = this.documents.filter((val, index) => index != rowIndex);
        }
      }
    });
  }
  public edit(rowIndex: number): void {
    const data = this.documents[rowIndex];
    Swal.fire({
      title: 'ویرایش فایل',
      html: `<input style="direction:rtl" type="text" value="${data.title}" id="doc-title" class="swal2-input" placeholder="عنوان">
      <input type="text" style="direction:rtl" value="${data.priority}" id="doc-priority" class="swal2-input" placeholder="ترتیب نمایش">`,
      confirmButtonText: 'ویرایش',
      focusConfirm: false,
      preConfirm: () => {
        const title = Swal.getPopup().querySelector('#doc-title') as HTMLInputElement
        const priority = Swal.getPopup().querySelector('#doc-priority') as HTMLInputElement
        if (!title.value || !priority.value) {
          Swal.showValidationMessage(`لطفا عنوان و ترتیب نمایش را وارد کنید`)
        }
        return { title: title.value, priority: priority.value }
      }
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }
      const id = this.documents[rowIndex].id;
      const document: TheDocument = new TheDocument();
      document.title = result.value.title;
      document.priority = +result.value.priority;
      if (id) {
        document.id = id;
        this.editGuidelineDocument(document)
      } else {
        const res = this.documents.map((val, index) => {
          if (index == rowIndex) {
            return document;
          }
          return val;
        });
        this.documents = res;
      }
    })
  }
  editGuidelineDocument(document: TheDocument) {
    this.guidelinesService.editGuidelineDocument(this.guidelineId, document).subscribe((resp: IResponse) => {
      if (resp.error) {
        this.toastrService.error('مشکلی رخ داده')
        return;
      }
      // this.documents = this.documents.filter((val) => val.id != id);
      const res = this.documents.map((val) => {
        if (val.id == document.id) {
          return resp.response;
        }
        return val;
      });
      this.documents = res;
    })
  }
  removeDocumentFromGuideline(id: number) {
    this.guidelinesService.removeDocumentFromGuideline(this.guidelineId, id).subscribe((resp: IResponse) => {
      if (resp.error) {
        this.toastrService.error('مشکلی رخ داده')
        return;
      }
      this.documents = this.documents.filter((val) => val.id != id);
    })
  }
  private removeAllDocumentFromGuideline() {
    this.guidelinesService.removeAllDocumentFromGuideline(this.guidelineId).subscribe((resp: IResponse) => {
      if (resp.error) {
        this.toastrService.error('مشکلی رخ داده')
        return;
      }
      this.documents = [];
    })
  }
  handleInputChange(e: any) {
    this.file = e.dataTransfer ? e.dataTransfer.files[0] : e.target.files[0];
    const pattern = /image-*/;
    const reader = new FileReader();
    if (!this.file.type.match(pattern)) {
      alert('invalid format');
      return;
    }
    reader.onload = this._handleReaderLoaded.bind(this);
    reader.readAsDataURL(this.file);
  }
  _handleReaderLoaded(e: any) {
    const reader = e.target;
    this.name.setValue(this.file.name);
    this.data.setValue(reader.result, { emitModelToViewChange: false });
  }
  public deleteAll(): void {
    this.sweetAlert.customAlert({
      text: 'مورد حذف شود ؟',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'بله',
      cancelButtonText: 'خیر'
    }).then((result: any) => {
      if (result.value) {
        this.removeAllDocumentFromGuideline();
      }
    });
  }
  public addToList(): void {
    if (this.formGroup.invalid) {
      this.formGroup.markAllAsTouched();
      return;
    }
    const document: TheDocument = this.formGroup.value;
    this.documents.push(document);
    this.file = null;
  }
}
