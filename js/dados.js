/* =========================================================
   DADOS REAIS
   Tirados do site da Diocese de Divinópolis (outubro de 2026):
   https://diocesedivinopolis.org.br/missas/
   ========================================================= */

// Confissões, adorações e eventos ficam escondidos até termos os horários.
// Para mostrar de novo, troque false por true.
const MOSTRAR_EXTRAS = false;

// Em que região fica cada bairro (botão "Por região" da tela Igrejas).
// Calculado pela posição no Google Maps em relação à Matriz São Sebastião.
// Se um bairro estiver na região errada, é só mudar o nome de lugar.
const REGIOES = {
  "Centro": ["Centro", "Frei Paulo", "Laranjeiras"],
  "Região Norte": ["Amaral", "Concesso Elias", "Itapuã", "Novo Horizonte", "Planalto", "São Sebastião", "Veredas da Serra"],
  "Região Sul": ["Antônio Venâncio", "Marisa"],
  "Região Leste": ["Morada do Sol", "Santa Cruz", "Santa Luzia", "Santo Antônio", "São Geraldo", "São José"],
  "Região Oeste": ["Araguaia", "Fausto Pinto da Fonseca", "Romeu Duarte", "Vila Ozanan"],
  "Zona rural e mais afastadas": ["Água Espraiada", "Areias", "Boa Vista de Minas", "Estação do Cercado", "Gamas", "Henriques", "Moreiras", "Zona rural", "Barretos", "Barretinho", "Fazenda Paraná", "Ripas"],
};

// Formulário para as pessoas avisarem de um erro. Cole o link entre as aspas.
// Enquanto estiver vazio, o botão "Avisar um erro" não aparece.
const LINK_FORMULARIO = "https://docs.google.com/forms/d/e/1FAIpQLScIfvSEgSxZiznC-ECfRXi8dp2OakXLs--SV9-U0IgowOxOhw/viewform";

// Bairros que o Google Maps encontra. Nas igrejas sem ponto confirmado, o botão abre o bairro.
const BAIRROS_NO_MAPA = ["Santa Luzia", "São José", "Morada do Sol", "Antônio Venâncio", "Itapuã", "Moreiras"];

// dia: 0 = domingo, 1 = segunda ... 6 = sábado
// semanas: em quais semanas do mês tem (ex.: [1] = só na 1ª sexta do mês)
// diaDoMes: horário que acontece num dia fixo do mês (ex.: todo dia 19)
const igrejas = [
  {"id": 1, "nome": "Matriz São Sebastião", "paroquia": "São Sebastião", "endereco": "Praça José Batista de Freitas, 41", "bairro": "Centro", "telefone": "(37) 3226-1236", "mapa": "https://www.google.com/maps/search/?api=1&query=Par%C3%B3quia+S%C3%A3o+Sebasti%C3%A3o%2C+Pra%C3%A7a+Jos%C3%A9+Batista+de+Freitas%2C+41%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.8758, -44.98528]},
  {"id": 2, "nome": "Hospital São José", "paroquia": "São Sebastião", "endereco": "Rua Zacarias Guimarães, 500", "bairro": "Laranjeiras", "telefone": "(37) 3226-1236", "mapa": "https://www.google.com/maps/search/?api=1&query=Hospital+S%C3%A3o+Jos%C3%A9%2C+Rua+Zacarias+Guimar%C3%A3es%2C+500%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.8813113, -44.9782752]},
  {"id": 3, "nome": "Comunidade Terapêutica Cruz e Glória", "paroquia": "São Sebastião", "endereco": "", "bairro": "Zona rural", "telefone": "(37) 3226-1236", "mapa": "https://www.google.com/maps/search/?api=1&query=Comunidade+Terapêutica+Cruz+e+Glória+Zona+rural+Nova+Serrana+MG", "situacao": "aberta"},
  {"id": 4, "nome": "Nossa Senhora Aparecida", "paroquia": "São Sebastião", "endereco": "", "bairro": "Laranjeiras", "telefone": "(37) 3226-1236", "mapa": "https://www.google.com/maps/search/?api=1&query=Igreja+Nossa+Senhora+Aparecida%2C+Laranjeiras%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.8780528, -44.9782456]},
  {"id": 5, "nome": "São Pedro e São Paulo", "paroquia": "São Sebastião", "endereco": "Rua Nilton C. Araújo, 124", "bairro": "Araguaia", "telefone": "(37) 3226-1236", "mapa": "https://www.google.com/maps/search/?api=1&query=Capela+de+S%C3%A3o+Pedro+e+S%C3%A3o+Paulo%2C+Rua+Nilton+C.+Ara%C3%BAjo%2C+124%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.8824614, -44.9914102]},
  {"id": 6, "nome": "São Cristóvão", "paroquia": "São Sebastião", "endereco": "", "bairro": "Marisa", "telefone": "(37) 3226-1236", "mapa": "https://www.google.com/maps/search/?api=1&query=Capela+S%C3%A3o+Crist%C3%B3v%C3%A3o%2C+Marisa%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.8839807, -44.985282]},
  {"id": 7, "nome": "São Crispim e São Crispiniano (e São José Operário)", "paroquia": "São Sebastião", "endereco": "", "bairro": "São Geraldo", "telefone": "(37) 3226-1236", "mapa": "https://www.google.com/maps/search/?api=1&query=São+Crispim+e+São+Crispiniano+(e+São+José+Operário)+Bairro+São+Geraldo+Nova+Serrana+MG", "situacao": "aberta"},
  {"id": 8, "nome": "Santa Luzia", "paroquia": "São Sebastião", "endereco": "", "bairro": "Santa Luzia", "telefone": "(37) 3226-1236", "mapa": "https://www.google.com/maps/search/?api=1&query=Santa+Luzia+Bairro+Santa+Luzia+Nova+Serrana+MG", "situacao": "aberta"},
  {"id": 9, "nome": "Nossa Senhora das Graças", "paroquia": "São Sebastião", "endereco": "Rua Engenho, 170", "bairro": "Santa Cruz", "telefone": "(37) 3226-1236", "mapa": "https://www.google.com/maps/search/?api=1&query=Igreja+Nossa+Senhora+das+Gra%C3%A7as%2C+Rua+Engenho%2C+170%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.8876642, -44.9726424]},
  {"id": 10, "nome": "São José", "paroquia": "São Sebastião", "endereco": "", "bairro": "São José", "telefone": "(37) 3226-1236", "mapa": "https://www.google.com/maps/search/?api=1&query=São+José+Bairro+São+José+Nova+Serrana+MG", "situacao": "aberta"},
  {"id": 11, "nome": "São Galvão", "paroquia": "São Sebastião", "endereco": "", "bairro": "Morada do Sol", "telefone": "(37) 3226-1236", "mapa": "https://www.google.com/maps/search/?api=1&query=São+Galvão+Bairro+Morada+do+Sol+Nova+Serrana+MG", "situacao": "aberta"},
  {"id": 12, "nome": "Santa Luzia", "paroquia": "São Sebastião", "endereco": "", "bairro": "Barretos", "telefone": "(37) 3226-1236", "mapa": "https://www.google.com/maps/search/?api=1&query=Comunidade+santa+Luzia+de+Barretos%2C+Barretos%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.9174638, -44.9637434]},
  {"id": 13, "nome": "Nossa Senhora do Rosário", "paroquia": "São Sebastião", "endereco": "", "bairro": "Capão", "telefone": "(37) 3226-1236", "mapa": "https://www.google.com/maps/search/?api=1&query=Nossa+Senhora+do+Rosário+Capão+Nova+Serrana+MG", "situacao": "aberta"},
  {"id": 14, "nome": "Imaculada Conceição", "paroquia": "São Sebastião", "endereco": "Rua José Faustino", "bairro": "Ripas", "recado": "Missa um domingo por mês. Ligue para a paróquia para saber qual.", "telefone": "(37) 3226-1236", "mapa": "https://www.google.com/maps/search/?api=1&query=Rua+Jos%C3%A9+Faustino%2C+Ripas%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.9154704, -44.9177287]},
  {"id": 15, "nome": "Nossa Senhora de Fátima", "paroquia": "São Sebastião", "endereco": "", "bairro": "Nova Serrana", "telefone": "(37) 3226-1236", "mapa": "https://www.google.com/maps/search/?api=1&query=Nossa+Senhora+de+Fátima+Nova+Serrana+Nova+Serrana+MG", "situacao": "aberta", "incompleta": "Informação incompleta: ainda não sabemos o bairro nem o endereço."},
  {"id": 16, "nome": "São Francisco de Assis", "paroquia": "São Sebastião", "endereco": "", "bairro": "Fazenda Paraná", "telefone": "(37) 3226-1236", "mapa": "https://www.google.com/maps/search/?api=1&query=São+Francisco+de+Assis+Fazenda+Paraná+(zona+rural)+Nova+Serrana+MG", "situacao": "aberta"},
  {"id": 17, "nome": "Santa Rita de Cássia", "paroquia": "São Sebastião", "endereco": "", "bairro": "Barretinho", "telefone": "(37) 3226-1236", "mapa": "https://www.google.com/maps/search/?api=1&query=Santa+Rita+de+Cássia+Barretinho+(zona+rural)+Nova+Serrana+MG", "situacao": "aberta"},
  {"id": 18, "nome": "Matriz São Geraldo Magela", "paroquia": "São Geraldo Magela", "endereco": "Rua Francisco de Paula Batista de Freitas, 686", "bairro": "Romeu Duarte", "telefone": "(37) 3226-2401", "mapa": "https://www.google.com/maps/search/?api=1&query=Par%C3%B3quia+S%C3%A3o+Geraldo+Magela%2C+Rua+Francisco+de+Paula+Batista+de+Freitas%2C+686%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.870082, -45.004846]},
  {"id": 19, "nome": "Nossa Senhora da Guia", "paroquia": "São Geraldo Magela", "endereco": "", "bairro": "Henriques", "telefone": "(37) 3226-2401", "mapa": "https://www.google.com/maps/search/?api=1&query=Henriques+Nova+Serrana+MG", "situacao": "aberta"},
  {"id": 20, "nome": "Santa Rita de Cássia", "paroquia": "São Geraldo Magela", "endereco": "", "bairro": "Areias", "telefone": "(37) 3226-2401", "mapa": "https://www.google.com/maps/search/?api=1&query=Pra%C3%A7a+Santa+Rita+de+C%C3%A1ssia%2C+Areias%2C+Areias%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.7923329, -45.0218193]},
  {"id": 21, "nome": "Santa Terezinha", "paroquia": "São Geraldo Magela", "endereco": "", "bairro": "Frei Paulo", "telefone": "(37) 3226-2401", "mapa": "https://www.google.com/maps/search/?api=1&query=Capela+Santa+Teresinha%2C+Frei+Paulo%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.8755668, -44.993819]},
  {"id": 22, "nome": "Santo Expedito", "paroquia": "São Geraldo Magela", "endereco": "", "bairro": "São Sebastião", "telefone": "(37) 3226-2401", "mapa": "https://www.google.com/maps/search/?api=1&query=Capela+Santo+Expedito%2C+S%C3%A3o+Sebasti%C3%A3o%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.8691006, -44.9922143]},
  {"id": 23, "nome": "São Bento", "paroquia": "São Geraldo Magela", "endereco": "", "bairro": "Fausto Pinto da Fonseca", "telefone": "(37) 3226-2401", "mapa": "https://www.google.com/maps/search/?api=1&query=Comunidade+S%C3%A3o+Bento%2C+Fausto+Pinto+da+Fonseca%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.8807645, -45.0013817]},
  {"id": 24, "nome": "São Judas Tadeu", "paroquia": "São Geraldo Magela", "endereco": "", "bairro": "Novo Horizonte", "telefone": "(37) 3226-2401", "mapa": "https://www.google.com/maps/search/?api=1&query=Comunidade+S%C3%A3o+Judas+Tadeu%2C+Novo+Horizonte%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.8608664, -44.9966414]},
  {"id": 25, "nome": "Sagrado Coração de Jesus", "paroquia": "São Geraldo Magela", "endereco": "", "bairro": "Novais", "telefone": "(37) 3226-2401", "mapa": "https://www.google.com/maps/search/?api=1&query=Sagrado+Coração+de+Jesus+Novais+Nova+Serrana+MG", "situacao": "aberta"},
  {"id": 26, "nome": "Nossa Senhora do Rosário de Fátima", "paroquia": "São Geraldo Magela", "endereco": "Alameda das Cravinas, 1170", "bairro": "Veredas da Serra", "telefone": "(37) 3226-2401", "mapa": "https://www.google.com/maps/search/?api=1&query=Comunidade+Nossa+Senhora+de+F%C3%A1tima%2C+Alameda+das+Cravinas%2C+1170%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.8590339, -45.0029652]},
  {"id": 27, "nome": "Sagrado Coração de Jesus", "paroquia": "São Geraldo Magela", "endereco": "", "bairro": "Vila Ozanan", "telefone": "(37) 3226-2401", "mapa": "https://www.google.com/maps/search/?api=1&query=Capela+Sagrado+Cora%C3%A7%C3%A3o+de+Jesus%2C+Vila+Ozanan%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.8738595, -44.9917447]},
  {"id": 28, "nome": "Matriz São João Bosco", "paroquia": "São João Bosco", "endereco": "Rua Fernando de Noronha, 731", "bairro": "Planalto", "telefone": "(37) 3225-3512", "mapa": "https://www.google.com/maps/search/?api=1&query=Par%C3%B3quia+S%C3%A3o+Jo%C3%A3o+Bosco%2C+Rua+Fernando+de+Noronha%2C+731%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.86689, -44.97606]},
  {"id": 29, "nome": "Santa Maria Eufrásia", "paroquia": "São João Bosco", "endereco": "", "bairro": "Concesso Elias", "telefone": "(37) 3225-3512", "mapa": "https://www.google.com/maps/search/?api=1&query=Capela+Santa+Maria+Eufr%C3%A1sia+Pelletier%2C+Concesso+Elias%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.8592334, -44.9864065]},
  {"id": 30, "nome": "Nossa Senhora Auxiliadora", "paroquia": "São João Bosco", "endereco": "", "bairro": "Amaral", "telefone": "(37) 3225-3512", "mapa": "https://www.google.com/maps/search/?api=1&query=Comunidade+Nossa+Senhora+Auxiliadora%2C+Amaral%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.8664153, -44.9882944]},
  {"id": 31, "nome": "Nossa Senhora Aparecida", "paroquia": "São João Bosco", "endereco": "Praça Nossa Senhora Aparecida", "bairro": "Gamas", "telefone": "(37) 3225-3512", "mapa": "https://www.google.com/maps/search/?api=1&query=Pra%C3%A7a+Nossa+Senhora+Aparecida%2C+Gamas%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.8796581, -44.9128618]},
  {"id": 32, "nome": "Santo Antônio", "paroquia": "São João Bosco", "endereco": "", "bairro": "Santo Antônio", "telefone": "(37) 3225-3512", "mapa": "https://www.google.com/maps/search/?api=1&query=Capela+Santo+Ant%C3%B4nio%2C+Santo+Ant%C3%B4nio%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.8691327, -44.9664272]},
  {"id": 33, "nome": "São João Batista", "paroquia": "São João Bosco", "endereco": "", "bairro": "Água Espraiada", "telefone": "(37) 3225-3512", "mapa": "https://www.google.com/maps/search/?api=1&query=Capela+S%C3%A3o+Jo%C3%A3o+Batista%2C+%C3%81gua+Espraiada%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.8499576, -44.920495]},
  {"id": 34, "nome": "Nossa Senhora de Lourdes", "paroquia": "São João Bosco", "endereco": "", "bairro": "Estação do Cercado", "telefone": "(37) 3225-3512", "mapa": "https://www.google.com/maps/search/?api=1&query=Igreja+Nossa+Senhora+de+Lourdes%2C+Esta%C3%A7%C3%A3o+do+Cercado%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.8598972, -44.8927867]},
  {"id": 35, "nome": "São Francisco de Assis", "paroquia": "São João Bosco", "endereco": "", "bairro": "Antônio Venâncio", "telefone": "(37) 3225-3512", "mapa": "https://www.google.com/maps/search/?api=1&query=São+Francisco+de+Assis+Bairro+Antônio+Venâncio+Nova+Serrana+MG", "situacao": "aberta"},
  {"id": 36, "nome": "Mãe Rainha", "paroquia": "São João Bosco", "endereco": "", "bairro": "Itapuã", "telefone": "(37) 3225-3512", "mapa": "https://www.google.com/maps/search/?api=1&query=Mãe+Rainha+Bairro+Itapuã+Nova+Serrana+MG", "situacao": "aberta"},
  {"id": 37, "nome": "São José", "paroquia": "São João Bosco", "endereco": "", "bairro": "Moreiras", "telefone": "(37) 3225-3512", "mapa": "https://www.google.com/maps/search/?api=1&query=São+José+Moreiras+Nova+Serrana+MG", "situacao": "aberta"},
  {"id": 38, "nome": "Nossa Senhora do Carmo", "paroquia": "São João Bosco", "endereco": "", "bairro": "Boa Vista de Minas", "telefone": "(37) 3225-3512", "mapa": "https://www.google.com/maps/search/?api=1&query=Capela+Nossa+Senhora+do+Carmo%2C+Boa+Vista+de+Minas%2C+Nova+Serrana+MG", "situacao": "aberta", "ponto": [-19.8244611, -44.9588619]},
];

const horarios = [
  {"igreja": 1, "tipo": "Missa", "dia": 5, "semanas": [1], "hora": "06:00"},
  {"igreja": 2, "tipo": "Missa", "dia": 5, "semanas": [1], "hora": "15:00"},
  {"igreja": 1, "tipo": "Missa", "dia": 2, "hora": "19:00"},
  {"igreja": 1, "tipo": "Missa", "dia": 3, "hora": "19:00"},
  {"igreja": 1, "tipo": "Missa", "dia": 4, "hora": "19:00"},
  {"igreja": 1, "tipo": "Missa", "dia": 5, "hora": "19:00"},
  {"igreja": 1, "tipo": "Missa", "dia": 6, "hora": "18:00"},
  {"igreja": 1, "tipo": "Missa", "dia": 6, "semanas": [2], "hora": "14:00", "obs": "Missa dos enfermos"},
  {"igreja": 1, "tipo": "Missa", "dia": 0, "hora": "07:00"},
  {"igreja": 1, "tipo": "Missa", "dia": 0, "hora": "09:30"},
  {"igreja": 1, "tipo": "Missa", "dia": 0, "hora": "19:00"},
  {"igreja": 3, "tipo": "Missa", "dia": 0, "semanas": [1], "hora": "10:30"},
  {"igreja": 4, "tipo": "Missa", "dia": 0, "hora": "19:00"},
  {"igreja": 5, "tipo": "Missa", "dia": 2, "semanas": [3], "hora": "19:00"},
  {"igreja": 6, "tipo": "Missa", "dia": 0, "hora": "17:00", "obs": "Pode ser missa ou celebração da Palavra"},
  {"igreja": 7, "tipo": "Missa", "dia": 6, "hora": "18:00", "obs": "Pode ser missa ou celebração da Palavra"},
  {"igreja": 7, "tipo": "Missa", "dia": 0, "hora": "08:00", "obs": "Pode ser missa ou celebração da Palavra"},
  {"igreja": 8, "tipo": "Missa", "dia": 6, "hora": "19:00", "obs": "Pode ser missa ou celebração da Palavra"},
  {"igreja": 9, "tipo": "Missa", "dia": 5, "semanas": [1], "hora": "19:00"},
  {"igreja": 9, "tipo": "Missa", "dia": 0, "hora": "17:00", "obs": "Pode ser missa ou celebração da Palavra"},
  {"igreja": 10, "tipo": "Missa", "dia": 0, "semanas": [2], "hora": "17:00"},
  {"igreja": 11, "tipo": "Missa", "dia": 5, "semanas": [1], "hora": "19:30"},
  {"igreja": 12, "tipo": "Missa", "dia": 4, "semanas": [2], "hora": "19:30"},
  {"igreja": 13, "tipo": "Missa", "dia": 0, "semanas": [1], "hora": "08:30"},
  // Ripas: uma vez por mês, sem data fixa. Aparece só na tela de Missas, em todo domingo, com aviso.
  {"igreja": 14, "tipo": "Missa", "dia": 0, "hora": "09:30", "dataIncerta": true},
  {"igreja": 15, "tipo": "Missa", "dia": 0, "hora": "09:00", "obs": "Pode ser missa ou celebração da Palavra"},
  {"igreja": 16, "tipo": "Missa", "dia": 5, "semanas": [2], "hora": "19:30"},
  {"igreja": 17, "tipo": "Missa", "dia": 4, "semanas": [2], "hora": "19:30"},
  {"igreja": 18, "tipo": "Missa", "dia": 5, "semanas": [1], "hora": "19:00"},
  {"igreja": 18, "tipo": "Missa", "dia": 6, "hora": "19:00"},
  {"igreja": 18, "tipo": "Missa", "dia": 0, "hora": "09:30"},
  {"igreja": 18, "tipo": "Missa", "dia": 0, "hora": "19:00"},
  {"igreja": 19, "tipo": "Missa", "dia": 6, "semanas": [3, 5], "hora": "17:00"},
  {"igreja": 20, "tipo": "Missa", "dia": 6, "semanas": [1, 3], "hora": "18:30"},
  {"igreja": 21, "tipo": "Missa", "dia": 5, "hora": "19:00"},
  {"igreja": 21, "tipo": "Missa", "dia": 0, "hora": "17:30"},
  {"igreja": 22, "tipo": "Missa", "dia": 0, "semanas": [1, 3], "hora": "08:00"},
  {"igreja": 22, "tipo": "Missa", "diaDoMes": 19, "hora": "20:00"},
  {"igreja": 23, "tipo": "Missa", "dia": 4, "semanas": [1, 3], "hora": "19:30"},
  {"igreja": 24, "tipo": "Missa", "dia": 6, "semanas": [2, 4], "hora": "20:00"},
  {"igreja": 24, "tipo": "Missa", "diaDoMes": 28, "hora": "20:00"},
  {"igreja": 25, "tipo": "Missa", "dia": 6, "semanas": [2, 4], "hora": "18:30"},
  {"igreja": 26, "tipo": "Missa", "dia": 6, "semanas": [1, 3], "hora": "20:00"},
  {"igreja": 26, "tipo": "Missa", "diaDoMes": 13, "hora": "20:00"},
  {"igreja": 27, "tipo": "Missa", "dia": 0, "semanas": [2, 4], "hora": "08:00"},
  {"igreja": 27, "tipo": "Missa", "dia": 5, "semanas": [1], "hora": "20:00"},
  {"igreja": 28, "tipo": "Missa", "dia": 4, "hora": "19:30"},
  {"igreja": 28, "tipo": "Missa", "dia": 5, "semanas": [1], "hora": "19:30"},
  {"igreja": 28, "tipo": "Missa", "dia": 6, "hora": "19:30"},
  {"igreja": 28, "tipo": "Missa", "dia": 0, "hora": "06:30"},
  {"igreja": 28, "tipo": "Missa", "dia": 0, "hora": "08:00"},
  {"igreja": 28, "tipo": "Missa", "dia": 0, "hora": "19:30"},
  {"igreja": 29, "tipo": "Missa", "dia": 0, "hora": "08:00"},
  {"igreja": 29, "tipo": "Missa", "dia": 0, "hora": "18:00"},
  {"igreja": 29, "tipo": "Missa", "dia": 5, "semanas": [1], "hora": "19:30"},
  {"igreja": 30, "tipo": "Missa", "dia": 0, "hora": "08:00"},
  {"igreja": 30, "tipo": "Missa", "dia": 5, "semanas": [1], "hora": "19:30"},
  {"igreja": 31, "tipo": "Missa", "dia": 0, "hora": "18:00"},
  {"igreja": 31, "tipo": "Missa", "dia": 5, "semanas": [1], "hora": "19:30"},
  {"igreja": 32, "tipo": "Missa", "dia": 6, "hora": "18:00"},
  {"igreja": 32, "tipo": "Missa", "dia": 5, "semanas": [1], "hora": "19:30"},
  {"igreja": 33, "tipo": "Missa", "dia": 5, "semanas": [3], "hora": "19:30"},
  {"igreja": 34, "tipo": "Missa", "dia": 6, "semanas": [4], "hora": "16:30"},
  {"igreja": 35, "tipo": "Missa", "dia": 2, "hora": "19:30"},
  {"igreja": 36, "tipo": "Missa", "dia": 3, "hora": "19:30"},
  {"igreja": 37, "tipo": "Missa", "dia": 0, "hora": "09:30"},
  {"igreja": 37, "tipo": "Missa", "dia": 5, "semanas": [1], "hora": "19:30"},
  {"igreja": 38, "tipo": "Missa", "dia": 6, "hora": "18:00"},
  {"igreja": 38, "tipo": "Missa", "dia": 0, "hora": "09:30"},
  {"igreja": 38, "tipo": "Missa", "dia": 5, "semanas": [1], "hora": "19:30"},
];

// Confissões e adorações: ainda sem horário fixo publicado pelas paróquias.

// Avisos (missa cancelada, horário especial, missa extra, confirmada).
// Use "data": "AAAA-MM-DD" para valer só naquele dia (ex.: feriado).
// Depois que a data passa, o aviso some sozinho do site.
// Sem "data", o aviso vale toda semana no "dia" indicado.
const avisos = [
  // Ano Novo 2027, Matriz São Sebastião (confirmado pela paróquia no WhatsApp)
  {"igreja": 1, "tipo": "Missa", "data": "2027-01-01", "hora": "09:30", "aviso": "extra", "texto": "Missa de Ano Novo (Santa Maria, Mãe de Deus)."},
  {"igreja": 1, "tipo": "Missa", "data": "2027-01-01", "hora": "19:00", "aviso": "confirmada", "texto": "Missa de Ano Novo, confirmada pela paróquia."},
];

function diasAPartirDeHoje(n) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return d;
}
// Eventos: festas, novenas etc. Sem eventos, o botão "Eventos" some.
const eventos = [];
