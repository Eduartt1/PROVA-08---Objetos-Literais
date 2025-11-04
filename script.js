const aluno = {
    nome: "João",
    notas: [7, 8, 9],

    calcularMedia() {
        let soma = 0

        for (let i = 0; i < this.notas.length; i++) {
            soma += this.notas[i]
        }

        const media = soma / this.notas.length
        return media
    }
}

const { nome } = aluno
console.log("Nome do aluno:", nome)

console.log("Média do aluno:", aluno.calcularMedia())

const novasNotas = [...aluno.notas, 10]
console.log("Notas originais:", aluno.notas)
console.log("Notas com a nova adicionada:", novasNotas)

aluno.notas = [...aluno.notas, 10]
console.log("Notas atualizadas dentro do objeto:", aluno.notas)
console.log("Nova média:", aluno.calcularMedia())
