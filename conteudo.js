// ARQUIVO PARA EDITAR: nome, contatos, preços e políticas.
// Mexa só no que está entre aspas e nos números. Mantenha vírgulas e colchetes.
window.CONTEUDO = {
  nome: "laisholic",             // nome do site
  subtitulo: "Cartomancia",
  arroba: "@laisholic",
  whatsapp: "5543991448862",       // número com DDI e DDD, só dígitos
  instagram: "",                 // link completo do perfil, se quiser mostrar
  tiktok: "",                    // link completo do perfil, se quiser mostrar
  minuta: false,                 // true = mostra um aviso de "minuta" nas políticas

  capitulos: [
    { id: "perguntas", titulo: "Perguntas", itens: [["1 Pergunta",20],["2 Perguntas",30],["3 Perguntas",40],["4 Perguntas",50],["5 Perguntas",60]] },
    { id: "conselhos", titulo: "Conselhos Rápidos", itens: [["Conselho do Dia",20],["Conselho da Semana",30],["O Que Esperar Desse Mês",40]] },
    { id: "amor", titulo: "Amor", itens: [["Caminhos Amorosos",60],["Ficar ou Partir",60],["Meu Próximo Amor",60],["Templo de Afrodite Tradicional",60],["Depois do Fim",60],["Vale a Pena Insistir",60],["Método sobre Ex",60],["Porque Não Flui",60],["Templo de Afrodite Plus",100]] },
    { id: "financeiro", titulo: "Financeiro & Carreira", itens: [["Caminhos Financeiros",60],["Meu Negócio Vai Prosperar",60],["Sair das Dívidas",60]] },
    { id: "autoconhecimento", titulo: "Autoconhecimento", itens: [["Primeira Consulta",60],["Autoconhecimento",70],["Método Aberto",130]] },
    { id: "espiritual", titulo: "Espiritual & Energia", itens: [["Consulta Pré-Feitiço",50],["Interpretação de Sonhos",60],["Quem Me Protege",60],["Lei da Suposição",60],["Conselho da Espiritualidade",70],["Mediunidade",70],["Análise de Magia",70],["Templo do Diabo",100],["Vidas Passadas",100]] },
    { id: "sazonais", titulo: "Previsões Sazonais", itens: [["Tiragem Fim de Ano",60],["Tiragem Ano Novo",100],["Tiragem de Aniversário",100]] },
    { id: "pets", titulo: "Pets e Banhos", itens: [["Recomendação de Banho",30],["Tiragem Pets",60]] },
    { id: "taxas", titulo: "Taxas", itens: [["Taxa de Emergência",10]] }
  ],

  // Políticas de atendimento. Cada item: ["Título", ["parágrafo 1", "parágrafo 2", ...]]
  politicas: [
    ["Como funciona", [
      "Atendimento 100% online, mediante agendamento prévio e confirmação de pagamento.",
      "Após escolher o método, os conselhos ou as perguntas avulsas, o consulente envia o contexto objetivo e as dúvidas correspondentes ao serviço contratado.",
      "A entrega é online, no formato e prazo estipulados conforme a fila e a disponibilidade."]],
    ["Pagamento antecipado", [
      "O pagamento é feito antes da tiragem, sem exceção, para agendamentos e tiragens imediatas.",
      "O horário ou a vaga na fila só é reservado após a confirmação do pagamento."]],
    ["Prazo e urgência", [
      "O prazo de entrega é de 24h para quem opta pela fila.",
      "Consulte a fila antes, caso precise de atendimento imediato, ou solicite urgência.",
      "A Taxa de Emergência é de R$ 10, adicional opcional, para prioridade ou antecipação na fila, fora da ordem normal, conforme a disponibilidade da agenda no dia.",
      "A taxa não altera o valor base do serviço e não substitui a confirmação do pagamento."]],
    ["Reagendamento, atraso e reembolso", [
      "Pedidos de reagendamento devem ser feitos com antecedência mínima de 1h antes do início do atendimento online.",
      "O reagendamento serve para realinhar ou remanejar outro consulente e está sujeito à disponibilidade da agenda.",
      "São aceitos 15min de atraso.",
      "Em caso de ausência ou falta de retorno sem aviso prévio no horário combinado, o atendimento poderá ser remarcado conforme a regra de tolerância, sem reembolso automático.",
      "Após o início ou a entrega da leitura, não há reembolso."]],
    ["Limites éticos", [
      "As leituras são de caráter oracular, simbólico, espiritual e de aconselhamento.",
      "Menores de 18 anos só são atendidos mediante autorização expressa dos pais ou responsáveis legais.",
      "Nenhuma leitura substitui acompanhamento ou parecer médico, psicológico, psiquiátrico, jurídico, contábil ou financeiro formal.",
      "Não há garantia de resultados absolutos, previsões infalíveis ou manipulação do livre-arbítrio de terceiros.",
      "Há direito de recusar ou encerrar atendimentos com linguagem ofensiva, desrespeitosa, ameaças ou exigências fora da ética do trabalho."]],
    ["Sigilo, LGPD e CDC", [
      "Informações, relatos e dúvidas são tratados com sigilo e confidencialidade.",
      "Os dados fornecidos no agendamento e no atendimento, incluindo nome, contato e informações do serviço, e dados de menores quando autorizados por responsáveis, são usados exclusivamente para realização, comunicação e organização do serviço.",
      "O tratamento segue a LGPD, Lei n° 13.709/2018.",
      "O consulente pode solicitar atualização ou exclusão pelo canal oficial, ressalvadas obrigações legais ou registros necessários.",
      "O atendimento segue os princípios de transparência e clareza do CDC, Lei n° 8.078/1990."]],
    ["Aviso legal", [
      "Os serviços são realizados de forma online, com finalidade espiritual, oracular e de autoconhecimento e orientação.",
      "Nenhuma leitura substitui parecer médico, terapêutico, legal ou financeiro profissional.",
      "As decisões tomadas a partir das orientações são de inteira responsabilidade de cada consulente, ou do responsável legal, quando aplicável."]]
  ]
};
