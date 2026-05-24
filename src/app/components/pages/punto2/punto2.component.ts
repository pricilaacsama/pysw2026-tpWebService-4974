import { Component } from '@angular/core';
import { Punto2Service } from '../../../services/punto2.service';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-punto2',
  imports: [CommonModule],
  templateUrl: './punto2.component.html',
  styleUrl: './punto2.component.css'
})
export class Punto2Component {

  listaMarcas:any[]=[];
  listaModelos:any[]=[];
  marcaId:string='';


  constructor(private punto2Service: Punto2Service){}

  obtenerMarcas(){
    this.punto2Service.getCarMakes().subscribe(
      (result:any)=>{
        console.log(result);
        this.listaMarcas=result;
      },
      (error:any)=>{
        console.log(error);
      }
    )
  }

  obtenerModelos(marcaId:string){
    this.punto2Service.getCarModels(marcaId).subscribe(
      (result:any)=>{
        console.log(result);
        this.listaModelos=result;
      },
      (error:any)=>{
        console.log(error);
      }
    )
  }


}
