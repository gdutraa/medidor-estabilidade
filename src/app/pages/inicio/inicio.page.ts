import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonRange, IonButton } from '@ionic/angular';
import { Chart, registerables } from 'chart.js';
import { AcelerometroModel } from '../../model/acelerometro.model';
import { ResultadoEstabilidadeModel } from '../../model/resultado-estabilidade.model';
import { AcelerometroService } from '../../services/acelerometro.service';
import { EstabilidadeService } from '../../services/estabilidade.service';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonRange, IonButton, CommonModule, FormsModule]
})
export class InicioPage implements OnInit, OnDestroy {

  duracao: number = 10;
  medindo: boolean = false;
  tempoRestante: number = 0;
  dados: AcelerometroModel = new AcelerometroModel();
  resultado: ResultadoEstabilidadeModel | undefined;

  amostras: AcelerometroModel[] = [];   
  labels: string[] = [];                
  xData: number[] = [];
  yData: number[] = [];
  zData: number[] = [];

  meuGrafico: Chart | undefined;
  timer: any;

  constructor(private acelerometroService: AcelerometroService, private estabilidadeService: EstabilidadeService, private changeDetectorRef: ChangeDetectorRef) {
    Chart.register(...registerables);
  }

  ngOnInit() {
    this.criarGrafico();
  }

  ngOnDestroy() {
    this.parar();
  }

  async iniciar() {
    this.resultado = undefined;
    this.amostras = [];
    this.labels.length = 0;
    this.xData.length = 0;
    this.yData.length = 0;
    this.zData.length = 0;
    this.tempoRestante = this.duracao;
    this.medindo = true;

    // atualiza o gráfico
    await this.acelerometroService.iniciar(1, (dados) => {
      this.dados = dados;

      this.labels.push('');
      this.xData.push(dados.x);
      this.yData.push(dados.y);
      this.zData.push(dados.z);

      if (this.xData.length > 100) {
        this.labels.shift();
        this.xData.shift();
        this.yData.shift();
        this.zData.shift();
      }

      this.meuGrafico?.update('none');
      this.changeDetectorRef.detectChanges();
    });

    //salva a leitura
    this.timer = setInterval(() => {
      this.amostras.push({ x: this.dados.x, y: this.dados.y, z: this.dados.z });
      this.tempoRestante = this.tempoRestante - 0.5;

      if (this.tempoRestante <= 0) {
        this.parar();
        this.resultado = this.estabilidadeService.calcular(this.amostras);
      }
      this.changeDetectorRef.detectChanges();
    }, 500);
  }

  parar() {
    clearInterval(this.timer);
    this.acelerometroService.parar();
    this.medindo = false;
  }

  criarGrafico() {
    const ctx = document.getElementById('meuGrafico') as HTMLCanvasElement;

    this.meuGrafico = new Chart(ctx, {
      type: 'line',
      data: {
        labels: this.labels,
        datasets: [
          { label: 'X', data: this.xData, borderColor: 'rgb(255,0,0)', borderWidth: 1, pointRadius: 0 },
          { label: 'Y', data: this.yData, borderColor: 'rgb(0,170,0)', borderWidth: 1, pointRadius: 0 },
          { label: 'Z', data: this.zData, borderColor: 'rgb(0,0,255)', borderWidth: 1, pointRadius: 0 }
        ]
      },
      options: {
        animation: false,
        scales: {
          x: { display: false },
          y: { min: -12, max: 12 }
        }
      }
    });
  }
}