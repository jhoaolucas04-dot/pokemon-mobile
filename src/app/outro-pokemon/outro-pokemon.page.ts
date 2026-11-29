import { Component } from '@angular/core';
import { Pokemon } from '../models/pokemon.model';
import { PokemonService } from '../services/pokemon.service';

@Component({
  selector: 'app-outro-pokemon',
  standalone: false,
  templateUrl: './outro-pokemon.page.html',
  styleUrls: ['../pokedex.scss']
})
export class OutroPokemonPage {
  pokemon: Pokemon | null = null;
  carregando = false;
  erro = '';

  constructor(private pokemonService: PokemonService) {}

  buscarOutroPokemon(): void {
    if (this.carregando) return;
    this.carregando = true;
    this.erro = '';
    this.pokemon = null;

    this.pokemonService.buscarPokemonAleatorio().subscribe({
      next: (dados) => {
        this.pokemon = dados;
        this.carregando = false;
      },
      error: (erro) => {
        console.error('Erro na PokéAPI:', erro);
        this.erro = 'Não foi possível buscar. Verifique sua conexão e tente novamente.';
        this.carregando = false;
      }
    });
  }

  get pesoEmKg(): number {
    return this.pokemon ? this.pokemon.weight / 10 : 0;
  }
}
