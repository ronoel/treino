// Programas de treino. Página pública: sem nomes, sem dados de saúde, sem local.
// Campos: id = chave da carga (peso) · maq = chave do aparelho e das notas (mesmo aparelho em treinos diferentes compartilha número e notas)
// img = prefixo em img/ (dois quadros _0/_1) · semPeso / semAparelho escondem os campos.

const DICAS = {
  legpress: "Costas e quadril colados no encosto; desce até o joelho ~90° sem o quadril sair do banco; joelho na direção do pé; não trava o joelho em cima; empurra rápido soltando o ar e volta devagar (2 s).",
  supino: "Escápulas \"no bolso de trás\"; desce controlado 2 s; empurra rápido soltando o ar.",
  supinoHalter: "Escápulas \"no bolso de trás\"; desce controlado 2 s; empurra rápido soltando o ar. Halteres: senta com eles nas coxas e deita junto, não levante do chão deitado.",
  remada: "Peito alto, puxa rápido com o cotovelo, junta as escápulas no fim; não balança o tronco; volta devagar (2 s).",
  ombro: "Sem arquear a lombar; sobe até a linha da orelha, desce devagar.",
  rosca: "Cotovelos colados no corpo, sem balançar o tronco; desce até esticar o braço, devagar.",
  pelvica: "Queixo para dentro, empurra pelo calcanhar, aperta o glúteo 1 s em cima sem arquear a lombar.",
  pallof: "De lado para o cabo, empurra a alça à frente do peito e segura 2 s sem deixar o tronco girar.",
  equilibrio: "Olhar num ponto fixo; quando ficar fácil, virar a cabeça devagar, depois olhos fechados — sempre com a mão perto de um apoio.",
  andar: "Fique perto de uma parede ou barra. Passos lentos, olhar à frente; quando ficar fácil, vire a cabeça para os lados enquanto anda.",
  afundo: "Passo longo, tronco reto, joelho de trás desce em direção ao chão.",
  stiff: "Joelho levemente dobrado, quadril vai para trás, halteres raspando na coxa, coluna neutra; desce até sentir atrás da coxa, não até o chão.",
  fazendeiro: "Ombros para trás e para baixo, passos curtos, olhar à frente; larga os halteres no chão agachando, nunca arremessa.",
};

// Bloco JUNTO — igual para os dois (cada um com a sua carga).
const J = {
  A: [
    { id: "legpress", maq: "legpress", nome: "Leg press (45° ou horizontal)", series: "3 × 10–12", desc: "~90 s", sub: "Agachamento no Smith (até a cadeira)", img: "Leg_Press", dica: DICAS.legpress },
    { id: "supino-maq", maq: "supino-maq", nome: "Supino máquina (chest press)", series: "3 × 10–12", desc: "~90 s", sub: "Supino com halteres no banco", img: "Leverage_Chest_Press", dica: DICAS.supino },
    { id: "remada-maq", maq: "remada-maq", nome: "Remada sentada máquina, pegada neutra", series: "3 × 10–12", desc: "~90 s", sub: "Remada baixa no cabo (triângulo)", img: "Seated_Cable_Rows", dica: DICAS.remada },
    { id: "flexora", maq: "flexora", nome: "Cadeira flexora", series: "3 × 12", desc: "~90 s (revezando)", sub: "Mesa flexora", img: "Seated_Leg_Curl" },
    { id: "equilibrio-a", maq: "equilibrio", nome: "Equilíbrio: andar pé-ante-pé em linha reta", series: "3 × 6 passos ida e volta", desc: "—", sub: "Ficar num pé só, 30 s cada perna", dica: DICAS.andar, semPeso: true, semAparelho: true },
  ],
  B: [
    { id: "puxada-neutra", maq: "puxada", nome: "Puxada frente, pegada neutra (triângulo)", series: "3 × 10–12", desc: "~90 s", sub: "Puxada pegada aberta", img: "V-Bar_Pulldown", dica: DICAS.remada },
    { id: "extensora", maq: "extensora", nome: "Cadeira extensora", series: "3 × 12", desc: "~90 s (revezando)", sub: "Leg press pés baixos", img: "Leg_Extensions" },
    { id: "pelvica", maq: "pelvica", nome: "Elevação pélvica (máquina ou banco)", series: "3 × 10–12", desc: "~90 s", sub: "Ponte no chão com anilha no quadril", img: "Barbell_Hip_Thrust", dica: DICAS.pelvica },
    { id: "pallof", maq: "pallof", nome: "Pallof press no cabo (abdômen)", series: "3 × 10 cada lado", desc: "~90 s (revezando)", sub: "Prancha com apoio no banco 3 × 30 s", img: "Pallof_Press", dica: DICAS.pallof },
    { id: "equilibrio-b", maq: "equilibrio", nome: "Equilíbrio: andar para trás e de lado", series: "3 × 6 passos cada direção", desc: "—", sub: "Ficar num pé só virando a cabeça, 30 s cada perna", dica: DICAS.andar, semPeso: true, semAparelho: true },
  ],
  C: [
    { id: "legpress-pesado", maq: "legpress", nome: "Leg press — dia pesado", series: "3 × 8–10", desc: "~2 min", sub: "Hack ou Smith", img: "Leg_Press", dica: DICAS.legpress },
    { id: "remada-cabo", maq: "remada-cabo", nome: "Remada baixa no cabo (triângulo)", series: "3 × 10–12", desc: "~90 s", sub: "Remada máquina", img: "Seated_Cable_Rows", dica: DICAS.remada },
    { id: "voador-inv", maq: "voador-inv", nome: "Crucifixo inverso na máquina (voador invertido)", series: "2 × 12–15", desc: "~90 s (revezando)", sub: "Face pull no cabo, leve", img: "Reverse_Machine_Flyes" },
    { id: "equilibrio", maq: "equilibrio", nome: "Equilíbrio: ficar num pé só", series: "3 × 30 s cada perna", desc: "—", sub: "Andar em linha reta pé-ante-pé", dica: DICAS.equilibrio, nota: "Progride: virar a cabeça → olhos fechados.", semPeso: true, semAparelho: true },
  ],
};

const PROGRAMAS = {
  k7q: {
    nome: "Ficha K7",
    esforco: "Séries com esforço 7–8 de 10 (sobram 2 repetições). A última série do dia pode ir a 9.",
    aviso: [
      "Ao sair de aparelhos em que fica deitado ou sentado, levante devagar. Beba água.",
      "Termine sempre com 3 min bem leves (bicicleta ou caminhada) antes de parar.",
      "Não prenda a respiração: solte o ar ao empurrar/puxar.",
      "Tontura, sensação de desmaio, dor no peito, coração disparado, falta de ar fora do normal ou dor de cabeça forte → pare, sente e avise a equipe da academia.",
      "Dor nova numa articulação que muda o movimento → pule esse exercício hoje e anote.",
    ],
    progressao: [
      "Primeira vez no aparelho: comece leve e suba série a série até o peso em que faz as repetições com 2–3 ainda sobrando. Esse é o seu peso — anote.",
      "Enquanto não fizer o máximo da faixa (ex.: 12) em todas as séries → mesmo peso, tente +1 repetição.",
      "Fez o máximo em todas as séries com boa técnica → na próxima vez suba: braços/máquinas +1 a 2,5 kg · pernas +5 kg · leg press +5 a 10 kg.",
      "Semana 4 de cada bloco = semana leve: mesmos pesos, 2 séries em vez de 3.",
      "Em todos os exercícios: suba rápido e com controle, desça devagar (2 s). Isso treina potência, que ajuda no equilíbrio e a levantar com facilidade. Não precisa ir até a falha.",
    ],
    treinos: {
      A: { titulo: "Pernas + Empurrar", lista: [...J.A,
        { id: "abdutora", maq: "abdutora", so: true, nome: "Cadeira abdutora (abrir as pernas)", series: "3 × 15", desc: "60 s", sub: "Elástico nos joelhos, de lado", img: "Thigh_Abductor" },
        { id: "step", maq: "step", so: true, nome: "Subida no step baixo, segurando um apoio", series: "2 × 10 cada perna", desc: "60 s", sub: "Levantar da cadeira sem as mãos 2 × 10", img: "Dumbbell_Step_Ups" },
        { id: "desenvolvimento", maq: "desenvolvimento", so: true, nome: "Desenvolvimento máquina (ombros)", series: "3 × 10–12", desc: "60 s", sub: "Desenvolvimento com halteres no banco", img: "Leverage_Shoulder_Press", dica: DICAS.ombro },
        { id: "panturrilha", maq: "panturrilha", so: true, nome: "Panturrilha em pé (máquina)", series: "2 × 15", desc: "60 s", sub: "Panturrilha no leg press", img: "Standing_Calf_Raises" },
        { id: "final-a", maq: "bicicleta", fim: true, nome: "Bicicleta 10 min, esforço 5–6", series: "10 min", desc: "—", sub: "Esteira caminhada", nota: "Esforço 5–6: consigo falar frases, mas não cantar. Depois, 3 min bem leve.", semPeso: true },
      ]},
      B: { titulo: "Costas + Glúteos + Abdômen", lista: [...J.B,
        { id: "adutora", maq: "adutora", so: true, nome: "Cadeira adutora (fechar as pernas)", series: "2 × 15", desc: "60 s", sub: "—", img: "Thigh_Adductor" },
        { id: "rosca", maq: "rosca", so: true, nome: "Rosca direta com halteres", series: "2 × 10–12", desc: "60 s", sub: "Rosca no cabo", img: "Dumbbell_Bicep_Curl", dica: DICAS.rosca },
        { id: "hiperextensao", maq: "hiperextensao", so: true, nome: "Hiperextensão no banco 45° (lombar)", series: "2 × 12", desc: "60 s", sub: "\"Bom dia\" com bastão", img: "Hyperextensions_Back_Extensions" },
        { id: "final-b", maq: "esteira", fim: true, nome: "Esteira caminhada inclinada 10 min", series: "10 min", desc: "—", sub: "Elíptico", nota: "Inclinação 4–8 %, esforço 5–6. Depois, 3 min bem leve.", semPeso: true },
      ]},
      C: { titulo: "Corpo todo, mais pesado + Equilíbrio", lista: [...J.C,
        { id: "triceps", maq: "triceps", so: true, nome: "Tríceps na polia (corda ou barra)", series: "2 × 12", desc: "60 s", sub: "Tríceps máquina", img: "Triceps_Pushdown" },
        { id: "supino-maq", maq: "supino-maq", so: true, nome: "Supino máquina (chest press)", series: "2 × 10–12", desc: "90 s", sub: "Supino com halteres no banco", img: "Leverage_Chest_Press", dica: DICAS.supino },
        { id: "gluteo-uni", maq: "gluteo-uni", so: true, nome: "Elevação pélvica unilateral ou glúteo na máquina", series: "2 × 10 cada lado", desc: "60 s", sub: "—", img: "Single_Leg_Glute_Bridge", dica: DICAS.pelvica },
        { id: "prancha", maq: "prancha", so: true, nome: "Prancha com apoio no banco", series: "3 × 20–40 s", desc: "60 s", sub: "Abdominal na máquina, leve", img: "Plank", semPeso: true, semAparelho: true },
        { id: "final-c", maq: "bicicleta", fim: true, nome: "Bicicleta: 5 × (1 min mais forte / 1 min leve)", series: "10 min", desc: "—", sub: "Esteira, mesmos tempos", nota: "Forte = esforço 7. Depois, 3 min bem leve.", semPeso: true },
      ]},
    },
  },
  m3x: {
    nome: "Ficha M3",
    esforco: "Meça pelo esforço de 0 a 10, não pelo pulso. Séries com esforço 8 (sobram 1–2 repetições); no desafio, esforço 9 (sobra 1).",
    aviso: [
      "Solte o ar no esforço.",
      "Sinais de alerta — pare e procure atendimento: dor ou aperto no peito · coração disparado/irregular que não passa · sensação de desmaio · falta de ar fora do normal.",
      "Pancada na cabeça → avaliação médica no mesmo dia, mesmo se sentindo bem.",
      "Dor nova numa articulação que muda o movimento → troque esse exercício hoje e anote.",
    ],
    progressao: [
      "Primeira vez no aparelho: comece leve e suba série a série até o peso em que faz as repetições com ~2 sobrando. Esse é o seu peso — anote.",
      "Enquanto não fizer o máximo da faixa (ex.: 12) em todas as séries → mesmo peso, busque +1 repetição.",
      "Fez o máximo em todas as séries com boa técnica → na próxima vez suba: braços/máquinas +2,5 a 5 kg · pernas/leg press +5 a 10 kg. \"Tá fácil\" → suba mais.",
      "Semana 4 de cada bloco = semana leve: mesmos pesos, 2 séries em vez de 3, sem desafio, menos tiros.",
      "Em todos os exercícios: suba rápido e com controle, desça devagar (2 s). Isso treina potência, que ajuda no equilíbrio e a levantar com facilidade.",
    ],
    treinos: {
      A: { titulo: "Pernas + Empurrar", lista: [...J.A,
        { id: "afundo", maq: "afundo", so: true, nome: "Afundo (passada) com halteres", series: "3 × 8–10 cada perna", desc: "60 s", sub: "Afundo no Smith · subida no banco com halteres", img: "Dumbbell_Lunges", dica: DICAS.afundo, semAparelho: true },
        { id: "desenvolvimento", maq: "desenvolvimento", so: true, nome: "Desenvolvimento máquina (ombros)", series: "3 × 8–10", desc: "90 s", sub: "Desenvolvimento com halteres no banco", img: "Leverage_Shoulder_Press", dica: DICAS.ombro },
        { id: "panturrilha", maq: "panturrilha", so: true, nome: "Panturrilha em pé (máquina ou leg press)", series: "2 × 15", desc: "60 s", sub: "—", img: "Standing_Calf_Raises" },
        { id: "final-a", maq: "bicicleta", fim: true, nome: "Bicicleta intervalada: 5 × (1 min forte / 1 min leve)", series: "~10–12 min", desc: "—", sub: "Esteira inclinada, mesmos tempos", nota: "Forte = esforço 8. +1 tiro a cada 2 semanas, até 6.", semPeso: true },
      ]},
      B: { titulo: "Costas + Posterior + Carregar", lista: [...J.B,
        { id: "stiff", maq: "stiff", so: true, nome: "Levantamento terra romeno (stiff) com halteres", series: "3 × 8–10", desc: "90 s", sub: "Mesa flexora + hiperextensão no banco 45°", img: "Stiff-Legged_Dumbbell_Deadlift", dica: DICAS.stiff, semAparelho: true },
        { id: "rosca", maq: "rosca", so: true, nome: "Rosca direta com halteres", series: "2 × 10–12", desc: "60 s", sub: "Rosca no cabo", img: "Dumbbell_Bicep_Curl", dica: DICAS.rosca },
        { id: "fazendeiro", maq: "fazendeiro", so: true, nome: "Caminhada do fazendeiro (halter pesado em cada mão)", series: "4 × 30 m", desc: "60 s", sub: "Segurar halteres parado 4 × 30 s", img: "Farmers_Walk", dica: DICAS.fazendeiro, semAparelho: true },
        { id: "final-b", maq: "esteira", fim: true, nome: "Bicicleta em tiros: 6 × (1 min forte / 1 min leve)", series: "~12 min", desc: "—", sub: "Esteira só com inclinação (sem correr) ou elíptico", nota: "Forte = mais carga na bicicleta, esforço 8. Na esteira: suba a inclinação, não a velocidade.", semPeso: true },
      ]},
      C: { titulo: "Corpo todo, mais pesado + Equilíbrio", lista: [...J.C,
        { id: "supino-reto", maq: "supino-reto", so: true, nome: "Supino reto com halteres", series: "3 × 6–8", desc: "2 min", sub: "Supino máquina · barra só com alguém olhando ou travas de segurança", img: "Dumbbell_Bench_Press", dica: DICAS.supinoHalter },
        { id: "puxada-aberta", maq: "puxada", so: true, nome: "Puxada frente pegada aberta", series: "3 × 8–10", desc: "90 s", sub: "Remada unilateral com halter", img: "Wide-Grip_Lat_Pulldown", dica: DICAS.remada },
        { id: "triceps", maq: "triceps", so: true, nome: "Tríceps na polia (corda)", series: "2 × 12", desc: "60 s", sub: "Tríceps máquina", img: "Triceps_Pushdown_-_Rope_Attachment" },
        { id: "desafio", maq: "legpress", fim: true, nome: "🏆 Desafio do dia: leg press, 1 série até sobrar 1 repetição", series: "1 série", desc: "—", sub: "—", img: "Leg_Press", nota: "Com a carga de trabalho de hoje, técnica limpa: pare quando sentir que só sairia mais 1 (esforço 9). Anote as repetições nas notas: é o recorde a bater na próxima semana C.", dica: DICAS.legpress },
      ]},
    },
  },
};

const AQUECIMENTO = "5 min de bicicleta ou esteira, leve → moderado. Depois 1 série de 10 leve do primeiro exercício.";
