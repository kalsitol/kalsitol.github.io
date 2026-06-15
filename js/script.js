const texts = {
  pt: {
    langLabel: 'Idioma:',
    nav_experience: 'Experiências',
    nav_courses: 'Certificado de Cursos',
    nav_contact: 'Contato',
    hero_call: 'Veja meu contato ao final da página',
    contact_title: 'Contato',
    phoneLabel: 'Telefone:',
    emailLabel: 'Email:',
    formation_title: 'Formação Acadêmica',
    experience_title: 'Experiência Profissional',
    complementary_title: 'Formação Complementar',
    competencies_title: 'Competências',
    courses: 'Cursos / Certificados',
    certs: 'Certificados a obter — espaço para listar',
    age: '23 anos',
    title: 'Currículo - Kelvin Augusto dos Santos',
    formation_1: 'Tecnólogo em Análise e Desenvolvimento de Sistemas – UNIP (finalizado)',
    formation_2: 'Técnico em Eletroeletrônica – SENAI',
    formation_3: 'Ensino Médio completo',
    exp_1_title: 'Agente de Organização Escolar (AOE/PROATEC) – Rede Estadual',
    exp_1_time: '2023 – 2024',
    exp_1_bullet_1: 'Apoio à organização escolar, atendimento a pais e comunidade.',
    exp_1_bullet_2: 'Suporte em tecnologia (notebooks, Chromebooks, rede).',
    exp_1_bullet_3: 'Auxílio na disciplina e segurança dos alunos.',
    exp_2_title: 'Auxiliar de Estágio – Prefeitura (Tratamento de Água e Esgoto)',
    exp_2_time: '2020 – 2022',
    exp_2_bullet_1: 'Coleta e análise laboratorial de água (pH, cloro, flúor, bactérias).',
    exp_2_bullet_2: 'Apoio em relatórios utilizando pacote Office.',
    exp_2_bullet_3: 'Atendimento à população para controle da qualidade da água.',
    exp_3_title: 'Eletricista Júnior – Grupo ATM',
    exp_3_time: '2022',
    exp_3_bullet_1: 'Montagem de carregadores para carros e motos elétricas.',
    exp_3_bullet_2: 'Instalação e manutenção elétrica em bancadas e tomadas.',
    exp_3_bullet_3: 'Soldagem eletrônica e instalações externas.',
    exp_4_title: 'Técnico em Eletroeletrônica – SENAI Antonio Devisate',
    exp_4_time: '2018 – 2019',
    exp_4_bullet_1: 'Identificação de falhas em circuitos elétricos.',
    exp_4_bullet_2: 'Desenvolvimento de projetos no AutoCAD.',
    exp_4_bullet_3: 'Montagem de circuitos e planilhas no Excel.',
    exp_5_title: 'Operador de Caixa / Pesquisador / Fiscal de Caixa – Amigão Supermercados',
    exp_5_time: '2024 – atual',
    exp_5_bullet_1: 'Realização de pesquisa de mercado e comparação de preços com concorrentes para apoiar decisões comerciais.',
    exp_5_bullet_2: 'Utilização do sistema Flex no acompanhamento de atividades internas.',
    exp_5_bullet_3: 'Atuação no apoio ao caixa e demais setores, garantindo agilidade nas operações.',
    exp_5_bullet_4: 'Suporte técnico em computadores e impressoras, solucionando falhas e realizando ajustes.',
    exp_5_bullet_5: 'Responsável por destravar e dar suporte ao PDV em casos de falhas no sistema.',
    exp_5_bullet_6: 'Utilizo Word e Excel para elaboração de relatórios e organização de informações.',
    exp_5_bullet_7: 'Liderança e coordenação de equipe com aproximadamente 20 colaboradores na frente de caixa.',
    exp_5_bullet_8: 'Responsável pelo suporte operacional e tecnológico da frente de caixa.',
    exp_5_bullet_9: 'Abertura e acompanhamento de chamados emergenciais através do sistema DESK.',
    exp_5_bullet_10: 'Atendimento e resolução de demandas de clientes relacionadas a preços, notas fiscais, devoluções e suporte fiscal.',
    exp_5_bullet_11: 'Responsável pelo controle e movimentação de valores da loja, incluindo conferência financeira.',
    complementary_title: 'Formação Complementar',
    complementary_1: 'Competência Transversal: Tecnologia da Informação e Comunicação – SENAI',
    complementary_2: 'Competência Transversal: Consumo Consciente de Energia – SENAI',
    complementary_3: 'Competência Transversal: Finanças Pessoais – SENAI',
    complementary_4: 'Empreendedorismo – SENAI',
    complementary_5: 'Cursos Online – Alura / Gemini',
    cta_whatsapp: 'Enviar WhatsApp',
    cta_email: 'Enviar Email',
    complementary_title: 'Formação Complementar',
    competencies_title: 'Competências',
    skills_1: 'Informática: Pacote Office, AutoCAD, Excel, Internet',
    skills_2: 'Habilidades: Atendimento ao público, organização escolar, suporte técnico, liderança de equipe, gestão de atendimento ao cliente, resolução de conflitos, controle financeiro e conferência de caixa, suporte operacional e tecnológico, organização e agilidade operacional, emissão de notas fiscais e processos de devolução, trabalho sob pressão.',
    skills_3: 'Conhecimentos: Eletroeletrônica, manutenção de computadores, programação, SQL Server.'
  },
  en: {
    langLabel: 'Language:',
    nav_experience: 'Experience',
    nav_courses: 'Courses & Certificates',
    nav_contact: 'Contact',
    hero_call: 'See my contact at the bottom of the page',
    contact_title: 'Contact',
    phoneLabel: 'Phone:',
    emailLabel: 'Email:',
    formation_title: 'Academic Education',
    experience_title: 'Professional Experience',
    complementary_title: 'Additional Training',
    competencies_title: 'Skills',
    courses: 'Courses / Certificates',
    certs: 'Certificates to obtain — placeholder space',
    age: '23 years old',
    title: 'Resume - Kelvin Augusto dos Santos',
    formation_1: 'Technology Degree in Systems Analysis and Development – UNIP (completed)',
    formation_2: 'Electro-electronics Technician – SENAI',
    formation_3: 'Complete High School',
    exp_1_title: 'School Organization Agent (AOE/PROATEC) – State Network',
    exp_1_time: '2023 – 2024',
    exp_1_bullet_1: 'Support for school organization, assistance to parents and community.',
    exp_1_bullet_2: 'Technology support (notebooks, Chromebooks, network).',
    exp_1_bullet_3: 'Assistance in student discipline and safety.',
    exp_2_title: 'Intern Assistant – City Hall (Water and Sewage Treatment)',
    exp_2_time: '2020 – 2022',
    exp_2_bullet_1: 'Collection and laboratory analysis of water (pH, chlorine, fluoride, bacteria).',
    exp_2_bullet_2: 'Support in reports using Microsoft Office.',
    exp_2_bullet_3: 'Public service for water quality control.',
    exp_3_title: 'Junior Electrician – ATM Group',
    exp_3_time: '2022',
    exp_3_bullet_1: 'Assembly of chargers for electric cars and motorcycles.',
    exp_3_bullet_2: 'Installation and electrical maintenance on workstations and outlets.',
    exp_3_bullet_3: 'Electronic soldering and external installations.',
    exp_4_title: 'Electro-electronics Technician – SENAI Antonio Devisate',
    exp_4_time: '2018 – 2019',
    exp_4_bullet_1: 'Identification of faults in electrical circuits.',
    exp_4_bullet_2: 'Development of projects in AutoCAD.',
    exp_4_bullet_3: 'Assembly of circuits and spreadsheets in Excel.',
    exp_5_title: 'Cashier Operator / Researcher / Cash Auditor – Amigão Supermarkets',
    exp_5_time: '2024 – present',
    exp_5_bullet_1: 'Conducting market research and price comparison with competitors to support commercial decisions.',
    exp_5_bullet_2: 'Using the Flex system to monitor internal activities.',
    exp_5_bullet_3: 'Supporting cashier and other departments, ensuring operational agility.',
    exp_5_bullet_4: 'Technical support on computers and printers, troubleshooting and adjustments.',
    exp_5_bullet_5: 'Responsible for unlocking and supporting the POS system in case of failures.',
    exp_5_bullet_6: 'Using Word and Excel to prepare reports and organize information.',
    exp_5_bullet_7: 'Leadership and coordination of a team of approximately 20 employees at the checkout area.',
    exp_5_bullet_8: 'Responsible for operational and technological support in the checkout area.',
    exp_5_bullet_9: 'Opening and tracking emergency tickets through the DESK system.',
    exp_5_bullet_10: 'Customer service and resolution of issues related to price discrepancies, invoices, returns and fiscal support.',
    exp_5_bullet_11: 'Responsible for cash handling and store financial control, including reconciliation.',
    complementary_title: 'Additional Training',
    complementary_1: 'Transversal Competency: Information and Communication Technology – SENAI',
    complementary_2: 'Transversal Competency: Conscious Energy Consumption – SENAI',
    complementary_3: 'Transversal Competency: Personal Finance – SENAI',
    complementary_4: 'Entrepreneurship – SENAI',
    complementary_5: 'Online Courses – Alura / Gemini',
    cta_whatsapp: 'Send WhatsApp',
    cta_email: 'Send Email',
    skills_1: 'Computer skills: Microsoft Office, AutoCAD, Excel, Internet',
    skills_2: 'Abilities: Customer service, school organization, technical support, team leadership, customer service management, conflict resolution, financial control and cashier reconciliation, operational and technological support, organization and operational agility, invoice issuance and return procedures, work under pressure.',
    skills_3: 'Knowledge: Electro-electronics, computer maintenance, programming, SQL Server.'
  }
};

function setLanguage(lang){
  document.documentElement.lang = lang === 'pt' ? 'pt' : 'en';
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if(el) el.textContent = value;
  };

  setText('lang_label', texts[lang].langLabel);
  setText('contact_title', texts[lang].contact_title);
  setText('phone_label', texts[lang].phoneLabel);
  setText('email_label', texts[lang].emailLabel);
  setText('formation_title', texts[lang].formation_title);
  setText('experience_title', texts[lang].experience_title);
  setText('complementary_title', texts[lang].complementary_title);
  setText('competencies_title', texts[lang].competencies_title);
  setText('age', texts[lang].age);
  document.title = texts[lang].title;

  document.querySelectorAll('[data-text]').forEach(el => {
    const key = el.dataset.text;
    if(texts[lang] && Object.prototype.hasOwnProperty.call(texts[lang], key)) {
      el.textContent = texts[lang][key];
    }
  });

  const phoneSpan = document.getElementById('phone');
  const raw = '17 997811437';
  phoneSpan.textContent = (lang === 'en') ? '+55 ' + raw : raw;

  document.querySelectorAll('.lang-btn').forEach(b=>{
    b.classList.toggle('active', b.dataset.lang === lang);
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  document.querySelectorAll('.lang-btn').forEach(btn=>{
    btn.addEventListener('click', ()=> setLanguage(btn.dataset.lang));
  });
  // default Portuguese
  setLanguage('pt');
  // initialize matrix background
  try{ initMatrixBackground(); }catch(e){ /* ignore if canvas missing */ }
});

// Matrix-style binary rain background
function initMatrixBackground(){
  const canvas = document.getElementById('matrix-canvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;
  const fontSize = 14;
  const columns = Math.floor(W / fontSize);
  const drops = new Array(columns).fill(1).map(()=>Math.floor(Math.random()*H/fontSize));
  const chars = ['0','1'];

  function resize(){
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);

  function draw(){
    ctx.fillStyle = 'rgba(0,0,0,0.05)';
    ctx.fillRect(0,0,W,H);
    ctx.font = fontSize + 'px monospace';
    for(let i=0;i<columns;i++){
      const text = chars[Math.floor(Math.random()*chars.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;
      ctx.fillStyle = 'rgba(57, 255, 20, 0.9)';
      ctx.fillText(text, x, y);
      if(y > H && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
    requestAnimationFrame(draw);
  }
  // initial clear for a sharp start
  ctx.fillStyle = '#000'; ctx.fillRect(0,0,W,H);
  draw();
}
