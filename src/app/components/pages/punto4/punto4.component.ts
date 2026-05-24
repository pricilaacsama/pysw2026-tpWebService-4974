import { Component } from '@angular/core';
import { Punto4Service } from '../../../services/punto4.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-punto4',
  imports: [CommonModule, FormsModule],
  templateUrl: './punto4.component.html',
  styleUrl: './punto4.component.css'
})
export class Punto4Component {

  texto: string ='';
  voz: string ='alloy';
  audioUrl: string ='';

  constructor(private punto4Service: Punto4Service) { }

  generarAudio(){
    if(!this.texto.trim()) return;

    this.audioUrl = '';

    this.punto4Service.generarAudio(this.texto, this.voz).subscribe(
      (result: Blob) => {
        console.log(result);
        this.audioUrl = URL.createObjectURL(result);
      },
      (error)=>{
        console.log(error);
      }
    );
    
  }

}
