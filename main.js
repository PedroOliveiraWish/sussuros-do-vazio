import cors from 'cors';
import express from 'express';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const frases = [
    "A vida é um eco de uma canção que nunca ouvimos por completo.",
    "Somos feitos de poeira e silêncio.",
    "O tempo não cura, apenas esconde as feridas.",
    "Existir é carregar um peso que não tem nome.",
    "A felicidade é uma pausa breve entre dois suspiros.",
    "Procuramos um sentido em um mundo que nos ignora.",
    "Cada dia é apenas a repetição do vazio de ontem.",
    "Somos barcos à deriva em um oceano de esquecimento.",
    "A beleza do mundo é a prova da nossa insignificância.",
    "O eco das nossas vozes se perde antes de ser ouvido.",
    "A solidão é o único lar que a existência nos oferece.",
    "O que somos é apenas a sombra do que gostaríamos de ser.",
    "O futuro é uma promessa vazia que o passado não cumpriu.",
    "A esperança é uma mentira que nos contamos para continuar.",
    "A existência é um livro com páginas em branco no final.",
    "A alegria é um breve lampejo em uma noite eterna.",
    "Nossas memórias são fantasmas em uma casa abandonada.",
    "O amor é a única coisa que nos faz esquecer a morte.",
    "Somos pontes para lugar nenhum.",
    "A vida é um sonho que nunca se torna realidade.",
    "O céu estrelado é o abismo que nos olha de volta.",
    "O tempo é um ladrão que nos rouba a vida, mas deixa a dor.",
    "Somos o adeus que nunca foi dito.",
    "A beleza é uma ferida que o tempo não cicatriza.",
    "A eternidade é o eco de um grito que ninguém ouviu.",
    "Existir é ter saudades de algo que nunca viveu.",
    "Somos versos de um poema que foi rasgado.",
    "O silêncio é a língua que o mundo fala.",
    "A vida é uma melodia desafinada tocada no escuro.",
    "A verdade é um fardo que a alma não aguenta carregar.",
    "A existência é o tempo que passamos esperando pelo fim.",
    "Somos as ruínas de um castelo que nunca existiu.",
    "O amor é um eclipse que esconde o sol por um momento.",
    "A vida é uma peça de teatro que ninguém vai assistir.",
    "Somos o último raio de sol em um dia cinzento.",
    "A saudade é a dor de um futuro que nunca chegou.",
    "A existência é uma pergunta sem resposta.",
    "Somos fantasmas que vagam por corredores vazios.",
    "A vida é um espelho quebrado que reflete a nossa dor.",
    "O tempo é uma miragem que nos faz correr até a exaustão.",
    "Somos as lágrimas de uma despedida que nunca aconteceu.",
    "A felicidade é um perfume que se evapora rapidamente.",
    "A existência é a solidão do universo em um único ser.",
    "Somos a promessa de uma manhã que nunca amanheceu.",
    "A vida é o silêncio depois da canção.",
    "A memória é a cicatriz de um tempo que já se foi.",
    "A existência é um eco de uma voz que foi silenciada.",
    "Somos a ausência de algo que nunca existiu.",
    "A vida é um quadro inacabado que o tempo apagou.",
    "O tempo é um deserto onde as nossas pegadas desaparecem.",
    "Somos o vestígio de um sonho que não se realizou.",
    "A dor é a única prova de que vivemos.",
    "A existência é um fardo leve demais para ser sentido.",
    "Somos o eco de um grito na imensidão.",
    "A vida é uma vela que se apaga antes de iluminar.",
    "O amor é a única certeza em um mundo de dúvidas.",
    "A saudade é o fantasma de um futuro que não existe.",
    "A existência é uma página em branco em um livro de dor.",
    "Somos a sombra de uma estrela que já morreu.",
    "A vida é a espera de um trem que nunca vai chegar.",
    "O tempo é um rio que leva tudo para a escuridão.",
    "Somos o sussurro de uma palavra que ninguém ouviu.",
    "A existência é uma viagem a um lugar que não tem mapa.",
    "A solidão é o único abrigo que o mundo nos dá.",
    "A vida é uma melodia que se perde no silêncio.",
    "Somos as cinzas de uma fogueira que nunca aqueceu.",
    "O tempo é o espelho que nos mostra o que não somos mais.",
    "A felicidade é a lembrança de um dia que nunca existiu.",
    "A existência é o adeus que damos a cada dia.",
    "Somos a ruína de um castelo que o vento derrubou.",
    "A vida é uma tela em branco que nunca pintamos.",
    "A dor é a única coisa que nos faz sentir vivos.",
    "A existência é um livro que lemos sem entender.",
    "Somos a poeira de um mundo que já não existe.",
    "A vida é a sombra de um sonho que não se realizou.",
    "A solidão é o eco de um adeus que nunca foi dito.",
    "A existência é a promessa de um amanhã que nunca chega.",
    "Somos o silêncio de uma canção que nunca foi tocada.",
    "A vida é o eco de um grito que o tempo esqueceu.",
    "A dor é a única melodia que a alma conhece.",
    "A existência é um jardim onde as flores murcham antes de florescer.",
    "Somos a memória de um amor que nunca existiu.",
    "A vida é uma história que ninguém se importa em ouvir.",
    "O tempo é a única coisa que nos faz sentir vivos, e também nos mata.",
    "A felicidade é um brilho que desaparece na escuridão.",
    "A existência é o peso de uma saudade sem nome.",
    "Somos a ausência de um abraço que nunca recebemos.",
    "A vida é o suspiro de um fantasma que não se lembra de quem foi.",
    "A dor é o eco de um amor que nunca existiu.",
    "A existência é a solidão de um ser que procura um lar que não existe.",
    "Somos o grito de um mundo que nos ignora.",
    "A vida é a sombra de um sonho que o tempo apagou.",
    "A felicidade é uma miragem que nos faz correr até o fim.",
    "A existência é um eco de uma canção que se perdeu na noite.",
    "Somos a lágrima de uma despedida que nunca aconteceu.",
    "A vida é um espelho quebrado que reflete a nossa dor.",
    "O tempo é um deserto onde as nossas pegadas desaparecem.",
    "Somos o último raio de sol em um dia cinzento.",
    "A saudade é a dor de um futuro que nunca chegou.",
    "A existência é uma pergunta sem resposta."
]

app.get('/api/frases', (req, res) => {
    try {
        const fraseAleatoria = frases[Math.floor(Math.random() * frases.length)];
        res.status(200).json({message: 'ok', frase: fraseAleatoria });
    } catch (error) {
        res.status(500).json({message: 'error', error: error.message });
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});