import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Punto5Service } from '../../../services/punto5.service';

@Component({
  selector: 'app-punto5',
  imports: [CommonModule, FormsModule],
  templateUrl: './punto5.component.html',
  styleUrl: './punto5.component.css'
})
export class Punto5Component {

  canciones: any[] = [];
  busqueda: string ='';

  constructor(private punto5Service: Punto5Service) { }

  buscarMusica(){
    this.punto5Service.buscarMusica(this.busqueda).subscribe(
      (result:any)=>{
        this.canciones = result.results;
        console.log(result);
      },
      (error)=>{
        console.log(error);
      }
    );
  }
  

}
