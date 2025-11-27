export abstract class Pessoa {
  private _id: string;
  private _nome: string;
  private _endereco: string;
  private _telefone: string;

  constructor(nome: string, endereco: string, telefone: string, id?: string) {
    this._id = id ?? crypto.randomUUID();
    this._nome = nome;
    this._endereco = endereco;
    this._telefone = telefone;
  }

  get id() { return this._id; }

  get nome() { return this._nome; }
  set nome(v: string) { this._nome = v; }

  get endereco() { return this._endereco; }
  set endereco(v: string) { this._endereco = v; }

  get telefone() { return this._telefone; }
  set telefone(v: string) { this._telefone = v; }

  abstract apresentar(): string;
}

declare const crypto: any;
