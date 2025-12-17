import { Component, signal } from '@angular/core';
import { BaseChartDirective, provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';

@Component({
  selector: 'app-main-page',
  imports: [BaseChartDirective],
  templateUrl: './main-page.component.html',
})
export class MainPageComponent {

  public lineChartType: ChartType = 'line';

  // Datos hardcodeados de la semana
  public salesData = signal<ChartData<'line'>>({
    labels: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
    datasets: [
      {
        data: [1200, 1900, 1500, 2500, 2200, 3000, 2800],
        label: 'Ventas Diarias ($)',
        backgroundColor: 'rgba(147, 51, 234, 0.2)', // Purple-600 con opacidad
        borderColor: '#9333ea', // Purple-600
        pointBackgroundColor: '#7c3aed',
        pointBorderColor: '#fff',
        fill: 'origin', // Relleno bajo la línea
        tension: 0.4 // Curvatura de la línea
      }
    ]
  });

  public lineChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true, position: 'top' },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: '#f3f4f6' }
      },
      x: {
        grid: { display: false }
      }
    }
  };
}



