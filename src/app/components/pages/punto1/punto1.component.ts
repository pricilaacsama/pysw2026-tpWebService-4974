import { Component } from '@angular/core';
import { Punto1Service } from '../../../services/punto1.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-punto1',
  imports: [CommonModule],
  templateUrl: './punto1.component.html',
  styleUrl: './punto1.component.css'
})
export class Punto1Component {

  movies: any[] = [];
  loading: boolean = false;

  constructor(private punto1Service: Punto1Service) { }

  cargarMovies(){
    this.loading = true;
    
    this.punto1Service.getMovies().subscribe({
      next: (data) => {
        this.movies = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }



}
