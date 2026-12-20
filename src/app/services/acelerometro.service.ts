import { Injectable } from '@angular/core';
import { Motion } from '@capacitor/motion';
import { PluginListenerHandle } from '@capacitor/core';
import { AcelerometroModel } from '../model/acelerometro.model';

@Injectable({
  providedIn: 'root'
})
export class AcelerometroService {
  listener: PluginListenerHandle | undefined;

  constructor() { }

  async iniciar(gravidade: number, callback: (dados: AcelerometroModel) => void) {
    this.listener = await Motion.addListener('accel', (event) => {
      let dados = new AcelerometroModel();

      if (gravidade == 0) {
        dados.x = event.acceleration.x || 0;
        dados.y = event.acceleration.y || 0;
        dados.z = event.acceleration.z || 0;
      } else {
        dados.x = event.accelerationIncludingGravity.x || 0;
        dados.y = event.accelerationIncludingGravity.y || 0;
        dados.z = event.accelerationIncludingGravity.z || 0;
      }

      callback(dados);
    });
  }

  async parar() {
    if (this.listener) {
      await this.listener.remove();
      this.listener = undefined;
    }
  }
}

