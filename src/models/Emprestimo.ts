// models/Emprestimo.ts
export class Emprestimo {
  private _id: string;
  private _livroId: string;
  private _membroId: string;
  private _dataEmprestimo: string;
  private _dataDevolucaoPrevista: string;
  private _dataDevolucaoReal?: string;

  constructor(
    livroId: string,
    membroId: string,
    dataEmprestimo: Date,
    dataPrevista: Date,
    dataReal?: Date,
    id?: string
  ) {
    this._id = id ?? crypto.randomUUID();
    this._livroId = livroId;
    this._membroId = membroId;
    this._dataEmprestimo = dataEmprestimo.toISOString();
    this._dataDevolucaoPrevista = dataPrevista.toISOString();
    this._dataDevolucaoReal = dataReal?.toISOString();
  }

  get id() { return this._id; }
  get livroId() { return this._livroId; }
  get membroId() { return this._membroId; }
  get dataEmprestimo() { return this._dataEmprestimo; }
  get dataDevolucaoPrevista() { return this._dataDevolucaoPrevista; }
  get dataDevolucaoReal() { return this._dataDevolucaoReal; }

  set dataDevolucaoReal(v: string | undefined) {
    this._dataDevolucaoReal = v;
  }

  get ativo() {
    return !this._dataDevolucaoReal;
  }
}

declare const crypto: any;
