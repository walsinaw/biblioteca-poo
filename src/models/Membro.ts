import { Pessoa } from './Pessoa';

export class Membro extends Pessoa {
  private _matricula: string;

  constructor(nome: string, matricula: string, endereco: string, telefone: string, id?: string) {
    super(nome, endereco, telefone, id);
    this._matricula = matricula;
  }

  get matricula() { return this._matricula; }
  set matricula(v: string) { this._matricula = v; }

  apresentar(): string {
    return `Membro ${this.nome} (matrícula: ${this.matricula})`;
  }
}
