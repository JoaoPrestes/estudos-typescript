class Estudante {
  private _nome: string;
  private _idade: number;
  private _curso: string;
  private _semestre: number;

  constructor(
    _nome: string,
    _idade: number,
    _curso: string,
    _semestre: number,
  ) {
    this._nome = _nome;
    this._idade = _idade;
    this._curso = _curso;
    this._semestre = _semestre;
  }

  get curso(): string {
    return this._curso;
  }

  set curso(curso: string) {
    this._curso = curso;
  }
}

const estudante = new Estudante("João", 20, "ADS", 2);

estudante.curso = "C.C";
// estudante._idade = 21;
// Propriedade private so e acessada com Propriedades Acessoras (Get e Set)

console.log(estudante);
