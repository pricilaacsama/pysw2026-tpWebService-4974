import { Component } from '@angular/core';
import { Punto3Service } from '../../../services/punto3.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-punto3',
  imports: [CommonModule, FormsModule],
  templateUrl: './punto3.component.html',
  styleUrl: './punto3.component.css'
})
export class Punto3Component {
  monto: number = 0;
  origen: string = '';
  destino: string = '';
  conversionResultado: any = null;
  listaMoneda: [string, any][] = [];

constructor(private punto3Service:Punto3Service){}

obtenerListaMoneda(){
  this.punto3Service.getListMonedas().subscribe(
    (result:any)=>{
      console.log(result);
      this.listaMoneda = Object.entries(result.currencies || {});
    },
    (error:any)=>{
      console.log(error);
    }
  )

}

obtenerConversion(){
  this.punto3Service.getConversionMoneda(this.origen,this.destino,this.monto).subscribe(
    (result:any)=>{
      console.log(result);
      this.conversionResultado = result.result;
    },
    (error:any)=>{
      console.log(error);
    }
  )
}

}
