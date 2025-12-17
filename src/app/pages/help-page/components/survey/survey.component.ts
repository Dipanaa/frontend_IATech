import { Component, signal, computed, inject, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IAService } from '../../../../services/ia.service';

@Component({
  selector: 'app-multi-step-form',
  imports: [CommonModule, FormsModule,ReactiveFormsModule],
  templateUrl: './survey.component.html'
})
export class SurveyComponent {
  //Servicios
  iaService = inject(IAService);
  formBuilder = inject(FormBuilder);

  //Atributos
  rangeOptions = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  actualValScreen = signal<number>(0);
  actualValStress = signal<number>(0);
  loading = signal<boolean>(false);
  showRecomendations = signal<boolean>(false);

  fbResponse = this.formBuilder.group({
    "Nivel_Estres": [5],
    "Calidad_Sueno": [5],
    "Tiempo_Pantalla": [5]
  })


  // Signal para el paso actual (0, 1 o 2)
  currentStep = signal(0);
  totalSteps = 4;

  // Signal para los datos del formulario (ejemplo)
  formData = signal({
    name: '',
    email: '',
    address: '123 Main St, City, 12345'
  });

  // Cálculo reactivo del porcentaje de la barra de progreso
  progressWidth = computed(() => ((this.currentStep() + 1) / this.totalSteps) * 100);

  constructor() {
  // Sincroniza las señales con el formulario reactivamente
  effect(() => {
    this.fbResponse.patchValue({
      "Nivel_Estres": this.actualValStress(),
      "Tiempo_Pantalla": this.actualValScreen()
    }, { emitEvent: false }); // emitEvent: false evita bucles infinitos si escuchas cambios del form
  });
}


  next() {
    if (this.currentStep() < this.totalSteps - 1) {
      this.currentStep.update(s => s + 1);
    } else {
      if(this.loading()){
        return;
      }
      this.loading.set(true);

      this.iaService.predict(this.fbResponse.value).subscribe((data)=>{
        this.loading.set(false);
        this.showRecomendations.set(true);
        if(data){
          console.log(data);
          return;
        }
        console.log("La ia no esta disponible por estos momentos");

      })
    }
  }

  prev() {
    if (this.currentStep() > 0) {
      this.currentStep.update(s => s - 1);
    }
  }
}
