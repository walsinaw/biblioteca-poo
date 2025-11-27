import { FileDB } from '../utils/FileDB';
import { Livro } from '../models/Livro';
import { Membro } from '../models/Membro';
import { Emprestimo } from '../models/Emprestimo';

export class BibliotecaService {
  private livrosDB = new FileDB<any>('data/livros.json');
  private membrosDB = new FileDB<any>('data/membros.json');
  private empDB = new FileDB<any>('data/emprestimos.json');

  // LIVROS
  listarLivros() {
    return this.livrosDB.readAll();
  }

  cadastrarLivro(titulo: string, autor: string, isbn: string, ano: number | null) {
    const livro = new Livro(titulo, autor, isbn, ano, true);
    const all = this.listarLivros();
    all.push(livro as any);
    this.livrosDB.writeAll(all);
    return livro;
  }

  atualizarLivro(
    id: string,
    patch: Partial<{ titulo: string; autor: string; isbn: string; ano: number; disponivel: boolean }>
  ) {
    const all = this.listarLivros();
    const i = all.findIndex(x => x._id === id);
    if (i < 0) return undefined;

    if (patch.titulo !== undefined) all[i]._titulo = patch.titulo;
    if (patch.autor !== undefined) all[i]._autor = patch.autor;
    if (patch.isbn !== undefined) all[i]._isbn = patch.isbn;
    if (patch.ano !== undefined) {
    if (patch.ano === null || !isNaN(patch.ano)) {
    all[i]._ano = patch.ano;
        }
    }
    if (patch.disponivel !== undefined) all[i]._disponivel = patch.disponivel;

    this.livrosDB.writeAll(all);
    return all[i];
  }

  removerLivro(id: string) {
    const all = this.listarLivros();
    const novo = all.filter(x => x._id !== id);
    const mudou = novo.length !== all.length;
    if (mudou) this.livrosDB.writeAll(novo);
    return mudou;
  }

  // MEMBROS
  listarMembros() {
    return this.membrosDB.readAll();
  }

  cadastrarMembro(nome: string, endereco: string, telefone: string) {
    const matriculaGerada = Math.floor(1000 + Math.random() * 9000).toString();
    const membro = new Membro(nome, matriculaGerada, endereco, telefone);

    const all = this.listarMembros();
    all.push(membro as any);
    this.membrosDB.writeAll(all);

    return membro;
  }

  atualizarMembro(
    id: string,
    patch: Partial<{ nome: string; matricula: string; endereco: string; telefone: string }>
  ) {
    const all = this.listarMembros();
    const i = all.findIndex(x => x._id === id);
    if (i < 0) return undefined;

    if (patch.nome !== undefined) all[i]._nome = patch.nome;
    if (patch.matricula !== undefined) all[i]._matricula = patch.matricula;
    if (patch.endereco !== undefined) all[i]._endereco = patch.endereco;
    if (patch.telefone !== undefined) all[i]._telefone = patch.telefone;

    this.membrosDB.writeAll(all);
    return all[i];
  }

  removerMembro(id: string) {
    const all = this.listarMembros();
    const novo = all.filter(x => x._id !== id);
    const mudou = novo.length !== all.length;
    if (mudou) this.membrosDB.writeAll(novo);
    return mudou;
  }

  // EMPRÉSTIMOS
  emprestar(livroId: string, membroId: string, dias = 7) {
    const livros = this.listarLivros();
    const livro = livros.find(x => x._id === livroId);

    if (!livro) throw new Error(' Livro não encontrado.');
    if (!livro._disponivel) throw new Error(' Livro indisponível.');

    const membros = this.listarMembros();
    const membro = membros.find(x => x._id === membroId);

    if (!membro) throw new Error(' Membro não encontrado.');

    const hoje = new Date();
    const prev = new Date();
    prev.setDate(hoje.getDate() + dias);

    const emp = new Emprestimo(livroId, membroId, hoje, prev);

    const allEmp = this.empDB.readAll();
    allEmp.push(emp as any);
    this.empDB.writeAll(allEmp);

    livro._disponivel = false;
    this.livrosDB.writeAll(livros);

    return emp;
  }

  devolver(emprestimoId: string) {
    const allEmp = this.empDB.readAll();
    const i = allEmp.findIndex(x => x._id === emprestimoId);

    if (i < 0) throw new Error(' Empréstimo não encontrado.');
    if (allEmp[i]._dataDevolucaoReal) throw new Error('Esse empréstimo já foi devolvido.');

    allEmp[i]._dataDevolucaoReal = new Date().toISOString();
    this.empDB.writeAll(allEmp);

    const livros = this.listarLivros();
    const livro = livros.find(x => x._id === allEmp[i]._livroId);

    if (livro) {
      livro._disponivel = true;
      this.livrosDB.writeAll(livros);
    }

    return allEmp[i];
  }

  emprestimosAtivos() {
    return this.empDB.readAll().filter(e => !e._dataDevolucaoReal);
  }

  historicoEmprestimos() {
    return this.empDB.readAll();
  }
}
