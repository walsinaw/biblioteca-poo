import readlineSync from 'readline-sync';
import { BibliotecaService } from '../services/BibliotecaService';

const svc = new BibliotecaService();
const pause = () => readlineSync.question('\n(pressione Enter para voltar)');

function formatarLivro(l: any) {
  return {
    ID: l._id,
    Título: l._titulo,
    Autor: l._autor,
    ISBN: l._isbn,
    Ano: l._ano ?? "Não informado",
    Disponível: l._disponivel ? "Sim" : "Não"
  };
}

function formatarMembro(m: any) {
  return {
    ID: m._id,
    Nome: m._nome,
    Matrícula: m._matricula,
    Endereço: m._endereco,
    Telefone: m._telefone
  };
}

function formatarEmprestimo(e: any) {
  const devolvido = e._dataDevolucaoReal
    ? new Date(e._dataDevolucaoReal).toLocaleDateString()
    : "Não devolvido";

  return {
    ID: e._id,
    Livro: e._livroId,
    Membro: e._membroId,
    "Emprestado em": new Date(e._dataEmprestimo).toLocaleDateString(),
    "Devolver em": new Date(e._dataDevolucaoPrevista).toLocaleDateString(),
    "Devolvido em": devolvido
  };
}

// MENU LIVROS
function menuCadastroLivros() {
  while (true) {
    console.clear();
    console.log('==============================');
    console.log('        CADASTRO DE LIVROS    ');
    console.log('==============================');
    console.log('1) Adicionar novo livro');
    console.log('2) Listar todos os livros');
    console.log('3) Atualizar livro');
    console.log('4) Remover livro');
    console.log('5) Voltar');
    console.log('------------------------------');

    const op = readlineSync.question('Escolha uma opcao: ');

    try {
      if (op === '1') {
        const titulo = readlineSync.question('Titulo: ');
        const autor = readlineSync.question('Autor: ');
        const isbn = readlineSync.question('ISBN: ');
        const anoStr = readlineSync.question('Ano de publicacao (ou deixe vazio): ');
        const ano = anoStr.trim() === '' ? null : Number(anoStr);

        const livro = svc.cadastrarLivro(titulo, autor, isbn, ano);
        console.log('\n Livro cadastrado com sucesso!');
        console.table([formatarLivro(livro)]);
        pause();

      } else if (op === '2') {
        console.log('\n LISTA DE LIVROS:\n');
        const livros = svc.listarLivros().map(formatarLivro);
        console.table(livros);
        pause();

      } else if (op === '3') {
        const id = readlineSync.question('ID do livro: ');
        const patch: any = {};

        const titulo = readlineSync.question('Novo título (vazio para manter): ');
        const autor = readlineSync.question('Novo autor (vazio para manter): ');
        const isbn = readlineSync.question('Novo ISBN (vazio para manter): ');
        const anoStr = readlineSync.question('Novo ano (vazio para manter): ');

        if (titulo) patch.titulo = titulo;
        if (autor) patch.autor = autor;
        if (isbn) patch.isbn = isbn;
        if (anoStr.trim() !== '') {
          const n = Number(anoStr.trim());
        if (!isNaN(n)) patch.ano = n;
        }

        const atualizado = svc.atualizarLivro(id, patch);
        if (!atualizado) console.log('\n Livro não encontrado.');
        else {
          console.log('\n Livro atualizado:');
          console.table([formatarLivro(atualizado)]);
        }
        pause();

      } else if (op === '4') {
        const id = readlineSync.question('ID do livro: ');
        console.log(
          svc.removerLivro(id)
            ? '\n Livro removido com sucesso!'
            : '\n Livro não encontrado.'
        );
        pause();

      } else if (op === '5') return;
    } catch (e: any) {
      console.error('\n Erro:', e.message);
      pause();
    }
  }
}

// MENU MEMBROS
function menuCadastroMembros() {
  while (true) {
    console.clear();
    console.log('==============================');
    console.log('       CADASTRO DE MEMBROS    ');
    console.log('==============================');
    console.log('1) Adicionar membro');
    console.log('2) Listar membros');
    console.log('3) Atualizar membro');
    console.log('4) Remover membro');
    console.log('5) Voltar');
    console.log('------------------------------');

    const op = readlineSync.question('Escolha uma opcao: ');

    try {
      if (op === '1') {
        const nome = readlineSync.question('Nome: ');
        const endereco = readlineSync.question('Endereco: ');
        const telefone = readlineSync.question('Telefone: ');

        const membro = svc.cadastrarMembro(nome, endereco, telefone);

        console.log(`\n Matrícula gerada automaticamente: ${membro.matricula}`);
        console.log('\n✅ Membro cadastrado!');
        console.table([formatarMembro(membro)]);
        pause();

      } else if (op === '2') {
        console.log('\n LISTA DE MEMBROS:\n');
        const membros = svc.listarMembros().map(formatarMembro);
        console.table(membros);
        pause();

      } else if (op === '3') {
        const id = readlineSync.question('ID do membro: ');
        const patch: any = {};

        const nome = readlineSync.question('Novo nome (vazio para manter): ');
        const matricula = readlineSync.question('Nova matricula (vazio para manter): ');
        const endereco = readlineSync.question('Novo endereco (vazio para manter): ');
        const telefone = readlineSync.question('Novo telefone (vazio para manter): ');

        if (nome) patch.nome = nome;
        if (matricula) patch.matricula = matricula;
        if (endereco) patch.endereco = endereco;
        if (telefone) patch.telefone = telefone;

        const atualizado = svc.atualizarMembro(id, patch);
        if (!atualizado) console.log('\n Membro não encontrado.');
        else {
          console.log('\n Membro atualizado:');
          console.table([formatarMembro(atualizado)]);
        }
        pause();

      } else if (op === '4') {
        const id = readlineSync.question('ID do membro: ');
        console.log(
          svc.removerMembro(id)
            ? '\n Membro removido!'
            : '\n Membro não encontrado.'
        );
        pause();

      } else if (op === '5') return;
    } catch (e: any) {
      console.error('\n❌ Erro:', e.message);
      pause();
    }
  }
}

// MENU EMPRÉSTIMOS
function menuGerenciamentoEmprestimos() {
  while (true) {
    console.clear();
    console.log('==============================');
    console.log('    GERENCIAMENTO DE EMPRÉSTIMOS');
    console.log('==============================');
    console.log('1) Realizar emprestimo');
    console.log('2) Emprestimos ativos');
    console.log('3) Registrar devolucao');
    console.log('4) Historico de emprestimos');
    console.log('5) Voltar');
    console.log('------------------------------');

    const op = readlineSync.question('Escolha uma opcao: ');

    try {
      if (op === '1') {
        const livroId = readlineSync.question('ID do livro: ');
        const membroId = readlineSync.question('ID do membro: ');
        const dias = Number(readlineSync.question('Dias (padrao 7): ') || '7');

        const emp = svc.emprestar(livroId, membroId, dias);

        console.log('\n Emprestimo registrado!');
        console.table([formatarEmprestimo(emp)]);
        pause();

      } else if (op === '2') {
        console.log('\n EMPRÉSTIMOS ATIVOS:\n');
        const ativos = svc.emprestimosAtivos().map(formatarEmprestimo);
        console.table(ativos);
        pause();

      } else if (op === '3') {
        const id = readlineSync.question('ID do emprestimo: ');
        const devolvido = svc.devolver(id);
        console.log('\n📗 Livro devolvido!');
        console.table([formatarEmprestimo(devolvido)]);
        pause();

      } else if (op === '4') {
        console.log('\n HISTÓRICO DE EMPRÉSTIMOS:\n');
        const hist = svc.historicoEmprestimos().map(formatarEmprestimo);
        console.table(hist);
        pause();

      } else if (op === '5') return;

    } catch (e: any) {
      console.error('\n Erro:', e.message);
      pause();
    }
  }
}

// MENU PRINCIPAL
function menuPrincipal() {
  while (true) {
    console.clear();
    console.log('=====================================');
    console.log('        SISTEMA DE BIBLIOTECA');
    console.log('=====================================');
    console.log('1) Cadastro de Livros');
    console.log('2) Cadastro de Membros');
    console.log('3) Empréstimos');
    console.log('4) Sair');
    console.log('-------------------------------------');

    const op = readlineSync.question('Escolha uma opcao: ');

    if (op === '1') menuCadastroLivros();
    else if (op === '2') menuCadastroMembros();
    else if (op === '3') menuGerenciamentoEmprestimos();
    else if (op === '4') {
      console.log('\nAté mais!');
      process.exit(0);
    }
  }
}

menuPrincipal();
