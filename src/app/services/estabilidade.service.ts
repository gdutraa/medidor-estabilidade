import { Injectable } from '@angular/core';
import { AcelerometroModel } from '../model/acelerometro.model';
import { ResultadoEstabilidadeModel } from '../model/resultado-estabilidade.model';

@Injectable({
  providedIn: 'root'
})
export class EstabilidadeService {

  limite: number = 1.0;

  calcular(amostras: AcelerometroModel[]): ResultadoEstabilidadeModel {
    let resultado = new ResultadoEstabilidadeModel();
    let n = amostras.length;

    if (n == 0) {
      return resultado;
    }

    let somaX = 0;
    let somaY = 0;
    let somaZ = 0;
    for (let i = 0; i < n; i++) {
      somaX += amostras[i].x;
      somaY += amostras[i].y;
      somaZ += amostras[i].z;
    }
    let mediaX = somaX / n;
    let mediaY = somaY / n;
    let mediaZ = somaZ / n;


    let somaQuadrados = 0;
    for (let i = 0; i < n; i++) {
      let dx = amostras[i].x - mediaX;
      let dy = amostras[i].y - mediaY;
      let dz = amostras[i].z - mediaZ;
      let distancia = Math.sqrt(dx * dx + dy * dy + dz * dz);
      somaQuadrados += distancia * distancia;
    }

    // 4) variação total (desvio)
    resultado.desvio = Math.sqrt(somaQuadrados / n);

    // 5) precisão: 100% sem variação, 0% quando o desvio chega ao limite
    let precisao = 100 - (resultado.desvio / this.limite) * 100;
    if (precisao > 95) {
      precisao = 100;
    }
    if (precisao < 0) {
      precisao = 0;
    }
    resultado.precisao = precisao;

    // 6) classificação
    if (precisao >= 90) {
      resultado.classificacao = 'Excelente';
    } else if (precisao >= 70) {
      resultado.classificacao = 'Boa';
    } else if (precisao >= 40) {
      resultado.classificacao = 'Regular';
    } else if (precisao >= 10) {
      resultado.classificacao = 'Instável';
    } else {
      resultado.classificacao = 'Muito instável';
    }

    return resultado;
  }
}