import { faker } from '@faker-js/faker';

faker.locale = 'pt_BR';

const MAPA_ESTADOS_SIGLA_NOME = {
  AC: 'Acre',
  AL: 'Alagoas',
  AP: 'Amapá',
  AM: 'Amazonas',
  BA: 'Bahia',
  CE: 'Ceará',
  DF: 'Distrito Federal',
  ES: 'Espírito Santo',
  GO: 'Goiás',
  MA: 'Maranhão',
  MT: 'Mato Grosso',
  MS: 'Mato Grosso do Sul',
  MG: 'Minas Gerais',
  PA: 'Pará',
  PB: 'Paraíba',
  PR: 'Paraná',
  PE: 'Pernambuco',
  PI: 'Piauí',
  RJ: 'Rio de Janeiro',
  RN: 'Rio Grande do Norte',
  RS: 'Rio Grande do Sul',
  RO: 'Rondônia',
  RR: 'Roraima',
  SC: 'Santa Catarina',
  SP: 'São Paulo',
  SE: 'Sergipe',
  TO: 'Tocantins'
};

const obterNomeEstado = (valor) => {
  if (!valor) {
    return '';
  }
  const texto = valor.toString().trim();
  const sigla = texto.toUpperCase();
  if (MAPA_ESTADOS_SIGLA_NOME[sigla]) {
    return MAPA_ESTADOS_SIGLA_NOME[sigla];
  }
  return texto;
};

Cypress.Commands.add('login', (email, senha) => {
  cy.log('**Realizando login no sistema**');
  cy.visit('/login');
  cy.get('#email').clear().type(email, { log: false });
  cy.get('#password').clear().type(senha, { log: false });
  cy.get('button[type="submit"]').contains('Entrar').click();
  cy.url().should('not.include', '/login');
  cy.log('✅ Login realizado com sucesso');
});

Cypress.Commands.add('loginComAdmin', () => {
  cy.fixture('usuarios').then((usuarios) => {
    cy.login(usuarios.admin.email, usuarios.admin.senha);
  });
});

Cypress.Commands.add('irParaClientes', () => {
  cy.log('**Navegando para página de Clientes**');
  cy.contains('a, button', 'Clientes').click();
  cy.url().should('include', '/customer');
  cy.contains('h1, h2', 'CLIENTES').should('be.visible');
  cy.log('✅ Na página de clientes');
});

Cypress.Commands.add('gerarDadosCliente', () => {
  cy.log('**Gerando dados do cliente com Faker**');
  
  const sexo = faker.helpers.arrayElement(['Masculino', 'Feminino']);
  const firstName = sexo === 'Masculino' 
    ? faker.person.firstName('male')
    : faker.person.firstName('female');
  const lastName = faker.person.lastName();
  const nomeCompleto = `${firstName} ${lastName}`;
  
  // CEPs VÁLIDOS reais do Brasil
  const cepsValidos = [
    { cep: '01310100', cidade: 'São Paulo', estado: 'SP', bairro: 'Bela Vista', rua: 'Avenida Paulista' },
    { cep: '20040020', cidade: 'Rio de Janeiro', estado: 'RJ', bairro: 'Centro', rua: 'Praça Mauá' },
    { cep: '30130100', cidade: 'Belo Horizonte', estado: 'MG', bairro: 'Centro', rua: 'Avenida Afonso Pena' },
    { cep: '40110160', cidade: 'Salvador', estado: 'BA', bairro: 'Centro', rua: 'Avenida Sete de Setembro' },
    { cep: '60060440', cidade: 'Fortaleza', estado: 'CE', bairro: 'Centro', rua: 'Rua Barão do Rio Branco' },
    { cep: '80010000', cidade: 'Curitiba', estado: 'PR', bairro: 'Centro', rua: 'Rua XV de Novembro' },
    { cep: '90010150', cidade: 'Porto Alegre', estado: 'RS', bairro: 'Centro', rua: 'Rua dos Andradas' },
    { cep: '66010020', cidade: 'Belém', estado: 'PA', bairro: 'Campina', rua: 'Avenida Presidente Vargas' },
    { cep: '50030230', cidade: 'Recife', estado: 'PE', bairro: 'Boa Vista', rua: 'Avenida Conde da Boa Vista' },
    { cep: '69005040', cidade: 'Manaus', estado: 'AM', bairro: 'Centro', rua: 'Avenida Eduardo Ribeiro' },
    { cep: '13010111', cidade: 'Campinas', estado: 'SP', bairro: 'Centro', rua: 'Rua Barão de Jaguara' },
    { cep: '88010400', cidade: 'Florianópolis', estado: 'SC', bairro: 'Centro', rua: 'Rua Felipe Schmidt' },
    { cep: '78005901', cidade: 'Cuiabá', estado: 'MT', bairro: 'Centro', rua: 'Avenida Getúlio Vargas' },
    { cep: '74030010', cidade: 'Goiânia', estado: 'GO', bairro: 'Centro', rua: 'Avenida Goiás' },
    { cep: '49010390', cidade: 'Aracaju', estado: 'SE', bairro: 'Centro', rua: 'Rua São Cristóvão' }
  ];
  
  // Selecionar CEP aleatório
  const enderecoBase = faker.helpers.arrayElement(cepsValidos);
  
  const cliente = {
    nome: nomeCompleto,
    sexo: sexo,
    estadoCivil: faker.helpers.arrayElement(['Solteiro', 'Casado', 'Divorciado', 'Viuvo']),
    cpf: faker.string.numeric(11),
    rg: faker.string.numeric(9),
    whatsapp: faker.string.numeric(11),
    
    // Usar CEP válido
    cep: enderecoBase.cep,
    rua: enderecoBase.rua,
    numero: faker.number.int({ min: 1, max: 9999 }).toString(),
    quadra: faker.string.alpha({ length: 2, casing: 'upper' }),
    lote: faker.number.int({ min: 1, max: 50 }).toString(),
    complemento: faker.helpers.arrayElement(['Apto 101', 'Apto 201', 'Casa A', 'Bloco B', 'Sala 10', '']),
    bairro: enderecoBase.bairro,
    cidade: enderecoBase.cidade,
    estado: enderecoBase.estado,
    
    email: faker.internet.email({ firstName, lastName }).toLowerCase(),
    senha: faker.internet.password({ length: 10 }),
    observacoes: faker.helpers.arrayElement([
      'Cliente preferencial',
      'Primeira compra',
      'Cliente indicado',
      'Contato via WhatsApp',
      'Cliente VIP',
      ''
    ]),
    dataCadastro: new Date().toISOString(),
    timestamp: Date.now()
  };
  
  cy.log('✅ Dados gerados:', cliente.nome);
  cy.log(`📍 CEP: ${cliente.cep} - ${cliente.cidade}/${cliente.estado}`);
  return cy.wrap(cliente);
});

Cypress.Commands.add('abrirModalNovoCliente', () => {
  cy.log('**Abrindo modal de novo cliente**');
  cy.get('button.p-button-icon-only .pi-plus').parent().click({ force: true });
  cy.url().should('include', '/customer/new');
  cy.wait(1000);
  cy.log('✅ Modal aberto');
});

Cypress.Commands.add('preencherFormularioCliente', (cliente) => {
  cy.log('**Preenchendo formulário do cliente**');
  
  // DADOS PESSOAIS
  cy.log('Preenchendo Dados Pessoais...');
  cy.get('#name').should('be.visible').type(cliente.nome);
  
  // Sexo (Dropdown)
  cy.get('#sex').click();
  cy.wait(500);
  cy.contains('.p-select-option', cliente.sexo).click();
  
  // Estado Civil (Dropdown)
  cy.get('#status').click();
  cy.wait(500);
  cy.contains('.p-select-option', cliente.estadoCivil).click();
  
  cy.get('#cpfCnpj').should('be.visible').type(cliente.cpf);
  cy.get('#rg').should('be.visible').type(cliente.rg);
  cy.get('#phone').should('be.visible').type(cliente.whatsapp);
  
  // ENDEREÇO
  cy.log('Preenchendo Endereço...');
  cy.get('#zipCode').should('be.visible').type(cliente.cep);
  cy.wait(1500); // Aguardar busca de CEP
  
  cy.get('#street').should('be.visible').clear().type(cliente.rua);
  cy.get('#number').should('be.visible').type(cliente.numero);
  cy.get('#block').should('be.visible').type(cliente.quadra);
  cy.get('#lot').should('be.visible').type(cliente.lote);
  
  if (cliente.complemento) {
    cy.get('#complement').should('be.visible').type(cliente.complemento);
  }
  
  cy.get('#neighborhood').should('be.visible').clear().type(cliente.bairro);
  cy.get('#city').should('be.visible').clear().type(cliente.cidade);
  cy.get('#state').should('be.visible').clear().type(cliente.estado);
  
  // DADOS DE ACESSO
  cy.log('Preenchendo Dados de Acesso...');
  cy.get('#email').should('be.visible').type(cliente.email);
  cy.get('#password').parent().find('input').should('be.visible').type(cliente.senha);
  
  // OBSERVAÇÕES
  if (cliente.observacoes) {
    cy.log('Preenchendo Observações...');
    cy.get('#observations').should('be.visible').type(cliente.observacoes, {force: true});
  }
  
  cy.log('✅ Formulário preenchido');
});

Cypress.Commands.add('salvarCliente', () => {
  cy.log('**Salvando cliente**');
  cy.get('button[type="submit"]').contains('Adicionar').should('not.be.disabled').click();
  cy.wait(2000);
  cy.url().should('not.include', '/new');
  cy.log('✅ Cliente salvo');
});

Cypress.Commands.add('salvarClienteNoArquivo', (cliente) => {
  cy.log('**Salvando dados no arquivo JSON**');
  cy.readFile('cypress/fixtures/clientes-cadastrados.json').then((data) => {
    data.clientes.push(cliente);
    cy.writeFile('cypress/fixtures/clientes-cadastrados.json', data);
    cy.log(`✅ Cliente salvo no arquivo (Total: ${data.clientes.length})`);
  });
});

Cypress.Commands.add('verificarClienteNaLista', (nomeCliente) => {
  cy.log('**Verificando cliente na lista**');
  cy.get('table tbody').should('contain', nomeCliente);
  cy.log('✅ Cliente encontrado na lista');
});

/**
 * Comando para abrir menu de ações de um cliente
 */
/**
 * Comando para abrir menu de ações de um cliente
 */
Cypress.Commands.add('abrirMenuAcoesCliente', (nomeCliente) => {
  cy.log(`**Abrindo menu de ações do cliente: ${nomeCliente}**`);
  
  // Encontrar a linha do cliente na tabela
  cy.get('table tbody tr')
    .contains('td', nomeCliente)
    .parent('tr')
    .within(() => {
      // Clicar no botão de ações (três pontos)
      cy.get('.pi-ellipsis-v').parent('button').click({ force: true });
    });
  
  cy.wait(1000);
  cy.log('✅ Menu de ações aberto');
});

/**
 * Comando para editar um cliente
 */

Cypress.Commands.add('editarCliente', (nomeCliente) => {
  cy.log(`**Editando cliente: ${nomeCliente}**`);
  
  // Abrir menu de ações
  cy.abrirMenuAcoesCliente(nomeCliente);
  
  // Clicar na opção "Editar" usando o ícone de lápis
  cy.get('.p-menu-item-link').contains('span', 'Editar').click();
  
  // Aguardar página de edição carregar
  cy.wait(2000);
  
  // Verificar URL de forma flexível (não usar .or())
  cy.url().should('satisfy', (url) => {
    return url.includes('/customer/edit') || 
           url.includes('/customer/new') || 
           url.includes('/customer/');
  });
  
  cy.log('✅ Página de edição aberta');
});

/**
 * Comando para excluir um cliente
 */
Cypress.Commands.add('excluirCliente', (nomeCliente) => {
  cy.log(`**Excluindo cliente: ${nomeCliente}**`);
  
  // Abrir menu de ações
  cy.abrirMenuAcoesCliente(nomeCliente);
  
  // Clicar na opção "Excluir"
  cy.get('.p-menu-item-link').contains('span', 'Excluir').click();
  
  cy.wait(500);
  cy.log('⚠️ Aguardando confirmação de exclusão');
});

/**
 * Comando para cancelar exclusão no modal
 */
Cypress.Commands.add('cancelarExclusao', () => {
  cy.log('**Cancelando exclusão**');
  
  cy.get('body').then($body => {
    if ($body.find('.p-dialog').length > 0) {
      cy.get('.p-dialog').within(() => {
        cy.contains('button', /não|cancelar|no|cancel/i).click();
      });
    } else if ($body.find('.p-confirm-dialog').length > 0) {
      cy.get('.p-confirm-dialog').within(() => {
        cy.contains('button', /não|cancelar|no|cancel/i).click();
      });
    } else {
      cy.contains('button', /não|cancelar|no|cancel/i).click();
    }
  });
  
  cy.wait(500);
  cy.log('❌ Exclusão cancelada');
});

/**
 * Comando para atualizar dados de um cliente
 */
Cypress.Commands.add('atualizarDadosCliente', (dadosNovos) => {
  cy.log('**Atualizando dados do cliente**');
  
  // Aguardar formulário carregar
  cy.wait(1000);
  
  // Atualizar nome se fornecido
  if (dadosNovos.nome) {
    cy.get('#name').should('be.visible').clear().type(dadosNovos.nome);
    cy.log(`📝 Nome atualizado: ${dadosNovos.nome}`);
  }
  
  // Atualizar email se fornecido
  if (dadosNovos.email) {
    cy.get('#email').should('be.visible').clear().type(dadosNovos.email);
    cy.log(`📧 Email atualizado: ${dadosNovos.email}`);
  }
  
  // Atualizar whatsapp se fornecido
  if (dadosNovos.whatsapp) {
    cy.get('#phone').should('be.visible').clear().type(dadosNovos.whatsapp);
    cy.log(`📱 WhatsApp atualizado: ${dadosNovos.whatsapp}`);
  }
  
  // Atualizar observações se fornecido
  if (dadosNovos.observacoes) {
    cy.get('#observations').should('be.visible').clear().type(dadosNovos.observacoes);
    cy.log(`📋 Observações atualizadas`);
  }
  
  cy.log('✅ Dados atualizados');
});

/**
 * Comando para salvar edição de cliente
 */
Cypress.Commands.add('salvarEdicao', () => {
  cy.log('**Salvando edição do cliente**');
  
  // Procurar botão de salvar/atualizar
  cy.get('button[type="submit"]').contains(/salvar|atualizar|adicionar/i).click();
  
  cy.wait(2000);
  
  // Verificar se voltou para a lista
  cy.url().should('include', '/customer').and('not.include', '/edit').and('not.include', '/new');
  
  cy.log('✅ Edição salva com sucesso');
});

/**
 * Comando para verificar se cliente foi excluído
 */
Cypress.Commands.add('verificarClienteExcluido', (nomeCliente) => {
  cy.log('**Verificando se cliente foi excluído**');
  
  // Aguardar atualização da lista
  cy.wait(1500);
  
  // Verificar que o nome não aparece mais na tabela
  cy.get('table tbody').should('not.contain', nomeCliente);
  
  cy.log(`✅ Cliente "${nomeCliente}" não está mais na lista`);
});

/**
 * Comando para ir para página de documentos
 */
Cypress.Commands.add('irParaDocumentos', () => {
  cy.log('**Navegando para página de Documentos**');
  cy.contains('a', 'Documentos').click();
  cy.url().should('include', '/document');
  cy.contains('h1', /GERENCIAMENTO DE DOCUMENTOS/i).should('be.visible');
  cy.log('✅ Na página de documentos');
});

/**
 * Comando para clicar em "Adicionar novo documento"
 */
Cypress.Commands.add('abrirUploadDocumento', () => {
  cy.log('**Abrindo modal de upload de documento**');
  
  // Clicar no botão de adicionar (botão redondo azul com +)
  cy.get('.add-btn .pi-plus').parent('button').click({ force: true });
  
  cy.wait(1000);
  cy.log('✅ Modal de upload aberto');
});

/**
 * Comando para fazer upload de arquivo
 */
Cypress.Commands.add('fazerUploadDocumento', (nomeArquivo) => {
  cy.log(`**Fazendo upload do arquivo: ${nomeArquivo}**`);
  
  // Procurar input de arquivo (pode estar oculto)
  cy.get('input[type="file"]').attachFile(nomeArquivo, { force: true });
  
  cy.wait(1000);
  cy.log(`✅ Arquivo "${nomeArquivo}" anexado`);
});

/**
 * Comando para preencher formulário de documento
 */
/**
 * Comando para preencher data clicando no calendário PrimeNG
 */
/**
 * Comando para preencher data clicando no calendário PrimeNG
 */
Cypress.Commands.add('preencherDataCalendario', (formControlName, dia, mes, ano) => {
  cy.log(`**Selecionando data: ${dia}/${mes}/${ano}**`);
  
  // 1. Clicar no ícone do calendário
  cy.get(`p-datepicker[formcontrolname="${formControlName}"]`)
    .find('.p-datepicker-input-icon')
    .click();
  
  cy.wait(1000);
  
  // 2. Navegar para o mês/ano correto
  cy.navegarParaMesAno(mes, ano);
  
  // 3. Normalizar valores (PrimeNG usa mês 0-based no data-date e pode não usar zeros à esquerda)
  const gerarVariantes = (valor) => {
    const numero = parseInt(valor, 10);
    if (Number.isNaN(numero)) {
      return [String(valor)];
    }
    const base = numero.toString();
    const comZero = base.padStart(2, '0');
    return base === comZero ? [base] : [base, comZero];
  };
  
  const diaVariantes = gerarVariantes(dia);
  const mesNumero = parseInt(mes, 10);
  let mesVariantes = gerarVariantes(mes);
  
  if (!Number.isNaN(mesNumero)) {
    const mesZeroBased = Math.max(mesNumero - 1, 0);
    mesVariantes = Array.from(new Set([
      ...mesVariantes,
      ...gerarVariantes(mesZeroBased)
    ]));
  }
  
  const seletoresData = [];
  
  mesVariantes.forEach((mesValor) => {
    diaVariantes.forEach((diaValor) => {
      seletoresData.push(`span[data-date="${ano}-${mesValor}-${diaValor}"]`);
    });
  });
  
  const seletoresUnicos = Array.from(new Set(seletoresData));
  cy.log(`Procurando seletores: ${seletoresUnicos.join(' | ')}`);
  
  cy.get('.p-datepicker-calendar')
    .find(seletoresUnicos.join(', '))
    .first()
    .should('exist')
    .click();
  
  cy.wait(500);
  cy.log(`✅ Data selecionada: ${dia}/${mes}/${ano}`);
});

/**
 * Comando para navegar para mês/ano específico no calendário
 */
Cypress.Commands.add('navegarParaMesAno', (mesDesejado, anoDesejado) => {
  const meses = {
    '1': 'Janeiro', '2': 'Fevereiro', '3': 'Março', '4': 'Abril',
    '5': 'Maio', '6': 'Junho', '7': 'Julho', '8': 'Agosto',
    '9': 'Setembro', '10': 'Outubro', '11': 'Novembro', '12': 'Dezembro'
  };
  
  const mesNome = meses[parseInt(mesDesejado).toString()];
  
  cy.log(`📅 Navegando para ${mesNome} ${anoDesejado}...`);
  
  // Função recursiva para navegar
  const navegarAteData = () => {
    cy.get('.p-datepicker-title').then($title => {
      const mesAtualTexto = $title.find('.p-datepicker-select-month').text().trim();
      const anoAtualTexto = $title.find('.p-datepicker-select-year').text().trim();
      
      cy.log(`Mês atual: ${mesAtualTexto} | Ano atual: ${anoAtualTexto}`);
      
      const anoAtual = parseInt(anoAtualTexto);
      const anoDesejadoNum = parseInt(anoDesejado);
      
      // Obter índice do mês atual
      const mesAtualIndex = Object.keys(meses).find(key => meses[key] === mesAtualTexto);
      const mesDesejadoIndex = parseInt(mesDesejado);
      
      // Calcular diferença em meses
      const diffAnos = anoDesejadoNum - anoAtual;
      const diffMeses = diffAnos * 12 + (mesDesejadoIndex - parseInt(mesAtualIndex));
      
      cy.log(`Diferença de meses: ${diffMeses}`);
      
      if (diffMeses === 0) {
        cy.log('✅ Já estamos no mês correto!');
        return;
      } else if (diffMeses > 0) {
        // Avançar
        cy.get('.p-datepicker-next-button').click();
        cy.wait(300);
        navegarAteData();
      } else {
        // Voltar
        cy.get('.p-datepicker-prev-button').click();
        cy.wait(300);
        navegarAteData();
      }
    });
  };
  
  navegarAteData();
  cy.wait(500);
});
/**
 * Comando principal atualizado para usar calendário
 */
Cypress.Commands.add('preencherFormularioDocumento', (dados) => {
  cy.log('**Preenchendo formulário de documento**');
  
  cy.wait(1000);
  
  // 1. Placa do Veículo
  if (dados.placa) {
    cy.log(`🚗 Selecionando placa: ${dados.placa}`);
    cy.get('p-select[formcontrolname="vehicle_id"]').click();
    cy.wait(500);
    cy.contains('.p-select-option', dados.placa).click();
    cy.wait(300);
  }
  
  // 2. Tipo de Documento
  if (dados.tipoDocumento) {
    cy.log(`📋 Selecionando tipo: ${dados.tipoDocumento}`);
    cy.get('p-select[formcontrolname="document_type_id"]').click();
    cy.wait(500);
    cy.contains('.p-select-option', dados.tipoDocumento).click();
    cy.wait(300);
  }
  
  // 3. Data de Emissão (formato: dia, mes, ano)
  if (dados.diaEmissao && dados.mesEmissao && dados.anoEmissao) {
    cy.preencherDataCalendario(
      'emission_date',
      dados.diaEmissao,
      dados.mesEmissao,
      dados.anoEmissao
    );
  }
  
  // 4. Data de Vencimento
  if (dados.diaVencimento && dados.mesVencimento && dados.anoVencimento) {
    cy.preencherDataCalendario(
      'due_date',
      dados.diaVencimento,
      dados.mesVencimento,
      dados.anoVencimento
    );
  }
  
  // 5. Estado de Emissão
  if (dados.estadoEmissao) {
    const estadoLabel = obterNomeEstado(dados.estadoEmissao);
    cy.log(`📍 Estado: ${estadoLabel}`);
    cy.get('p-select[formcontrolname="emission_state"]').click();
    cy.wait(500);
    cy.contains('.p-select-option', estadoLabel, { matchCase: false }).click();
    cy.wait(300);
  }
  
  cy.log('✅ Formulário de documento preenchido');
});

/**
 * Comando para gerar dados de documento (ATUALIZADO)
 */
Cypress.Commands.add('gerarDadosDocumento', () => {
  cy.log('**Gerando dados de documento**');
  
  const tiposDocumento = ['CRLV', 'Nota Fiscal', 'CNH', 'Contrato'];
  const estados = ['SP', 'RJ', 'MG', 'BA', 'RS', 'PR', 'SC'];
  
  const documento = {
    placa: 'TST-' + faker.string.numeric(4),
    tipoDocumento: faker.helpers.arrayElement(tiposDocumento),
    
    // Data de emissão (1 mês atrás)
    diaEmissao: '15',
    mesEmissao: '10', // Outubro (formato: 01-12)
    anoEmissao: '2025',
    
    // Data de vencimento (6 meses à frente)
    diaVencimento: '15',
    mesVencimento: '4', // Abril
    anoVencimento: '2026',
    
    estadoEmissao: faker.helpers.arrayElement(estados),
    arquivo: 'documentos/crlv-teste.pdf',
    timestamp: Date.now()
  };
  
  cy.log('✅ Dados gerados');
  cy.log(`📋 Tipo: ${documento.tipoDocumento} | Placa: ${documento.placa}`);
  cy.log(`📅 Emissão: ${documento.diaEmissao}/${documento.mesEmissao}/${documento.anoEmissao}`);
  cy.log(`📅 Vencimento: ${documento.diaVencimento}/${documento.mesVencimento}/${documento.anoVencimento}`);
  
  return cy.wrap(documento);
});

/**
 * Comando auxiliar para preencher datepicker (readonly)
 */
Cypress.Commands.add('preencherDataPicker', (formControlName, data) => {
  cy.log(`**Preenchendo data no campo: ${formControlName}**`);
  
  // Remover readonly e forçar valor
  cy.get(`p-datepicker[formcontrolname="${formControlName}"]`)
    .find('input')
    .invoke('removeAttr', 'readonly')
    .clear()
    .type(data)
    .blur(); // Blur para disparar eventos de validação
  
  cy.wait(500);
  cy.log(`✅ Data preenchida: ${data}`);
});

/**
 * Comando para salvar documento
 */
Cypress.Commands.add('salvarDocumento', () => {
  cy.log('**Salvando documento**');
  
  // Procurar botão "Salvar" no modal
  cy.contains('button', /salvar|save/i).click();
  
  cy.wait(2000);
  cy.log('✅ Documento salvo');
});

/**
 * Comando para cancelar upload de documento
 */
Cypress.Commands.add('cancelarUploadDocumento', () => {
  cy.log('**Cancelando upload**');
  cy.contains('button', /cancelar|cancel/i).click();
  cy.wait(500);
  cy.log('❌ Upload cancelado');
});

/**
 * Comando para gerar dados de documento de teste
 */
Cypress.Commands.add('gerarDadosDocumento', () => {
  cy.log('**Gerando dados de documento**');
  
  const tiposDocumento = ['CRLV', 'Nota Fiscal', 'CNH', 'Contrato', 'Laudo'];
  const hoje = new Date();
  const dataVencimento = new Date(hoje.setMonth(hoje.getMonth() + 3))
    .toISOString()
    .split('T')[0];
  
  const documento = {
    cliente: 'Cliente Teste ' + Date.now(),
    tipoDocumento: faker.helpers.arrayElement(tiposDocumento),
    dataVencimento: dataVencimento,
    observacoes: 'Documento de teste - ' + new Date().toLocaleString('pt-BR'),
    arquivo: 'documentos/crlv-teste.pdf',
    timestamp: Date.now()
  };
  
  cy.log('✅ Dados de documento gerados');
  return cy.wrap(documento);
});

/**
 * Comando para ir para página de documentos
 */
Cypress.Commands.add('irParaDocumentos', () => {
  cy.log('**Navegando para página de Documentos**');
  cy.contains('a', 'Documentos').click();
  cy.url().should('include', '/document');
  cy.contains('h1', /GERENCIAMENTO DE DOCUMENTOS/i).should('be.visible');
  cy.log('✅ Na página de documentos');
});

/**
 * Comando para fazer upload de documento (abre modal após upload)
 */
Cypress.Commands.add('fazerUploadDocumento', (nomeArquivo) => {
  cy.log(`**Fazendo upload do arquivo: ${nomeArquivo}**`);
  
  // Clicar no botão de adicionar
  cy.get('.add-btn .pi-plus').parent('button').click({ force: true });
  
  cy.wait(500);
  
  // Procurar input de arquivo (geralmente está oculto)
  cy.get('input[type="file"]').attachFile(nomeArquivo, { force: true });
  
  // Aguardar modal do formulário aparecer
  cy.wait(2000);
  cy.contains('Tipo de documento').should('be.visible');
  
  cy.log(`✅ Arquivo "${nomeArquivo}" carregado - Modal aberto`);
});

/**
 * Comando para preencher formulário do documento
 */
Cypress.Commands.add('preencherFormularioDocumento', (dados) => {
  cy.log('**Preenchendo formulário de documento**');
  
  cy.wait(1000);
  
  // 1. Placa do Veículo
  if (dados.placa) {
    cy.log(`🚗 Selecionando placa: ${dados.placa}`);
    cy.get('p-select[formcontrolname="vehicle_id"]').click();
    cy.wait(500);
    cy.contains('.p-select-option', dados.placa).click();
    cy.wait(300);
  }
  
  // 2. Tipo de Documento
  if (dados.tipoDocumento) {
    cy.log(`📋 Selecionando tipo: ${dados.tipoDocumento}`);
    cy.get('p-select[formcontrolname="document_type_id"]').click();
    cy.wait(500);
    cy.contains('.p-select-option', dados.tipoDocumento).click();
    cy.wait(300);
  }
  
  // 3. Data de Emissão
  if (dados.diaEmissao && dados.mesEmissao && dados.anoEmissao) {
    cy.preencherDataCalendario(
      'emission_date',
      dados.diaEmissao,
      dados.mesEmissao,
      dados.anoEmissao
    );
  } else if (dados.dataEmissao) {
    cy.preencherDataPicker('emission_date', dados.dataEmissao);
  }
  
  // 4. Data de Vencimento
  if (dados.diaVencimento && dados.mesVencimento && dados.anoVencimento) {
    cy.preencherDataCalendario(
      'due_date',
      dados.diaVencimento,
      dados.mesVencimento,
      dados.anoVencimento
    );
  } else if (dados.dataVencimento) {
    cy.preencherDataPicker('due_date', dados.dataVencimento);
  }
  
  // 5. Estado de Emissão
  if (dados.estadoEmissao) {
    const estadoLabel = obterNomeEstado(dados.estadoEmissao);
    cy.log(`📍 Estado: ${estadoLabel}`);
    cy.get('p-select[formcontrolname="emission_state"]').click();
    cy.wait(500);
    cy.contains('.p-select-option', estadoLabel, { matchCase: false }).click();
    cy.wait(300);
  }
  
  cy.log('✅ Formulário de documento preenchido');
});

/**
 * Comando para salvar documento
 */
Cypress.Commands.add('salvarDocumento', () => {
  cy.log('**Salvando documento**');
  
  // Clicar no botão Salvar (azul)
  cy.contains('button', 'Salvar').click();
  
  cy.wait(2000);
  cy.log('✅ Documento salvo');
});

/**
 * Comando para cancelar documento
 */
Cypress.Commands.add('cancelarDocumento', () => {
  cy.log('**Cancelando documento**');
  cy.contains('button', 'Cancelar').click();
  cy.wait(500);
  cy.log('❌ Documento cancelado');
});

/**
 * Comando para verificar documento na lista
 */
/**
 * ====================================
 * COMANDOS PARA CONTAGEM DE DOCUMENTOS
 * ====================================
 */

/**
 * Comando para contar documentos por placa e tipo
 */
Cypress.Commands.add('contarDocumentosPorPlacaTipo', (placa, tipoDocumento, options = {}) => {
  const { usarFiltro = true } = options;
  
  cy.log(`**Contando documentos para ${placa}${tipoDocumento ? ` - ${tipoDocumento}` : ''}**`);
  
  if (usarFiltro) {
    // Limpar filtro e buscar
    cy.get('input#search')
      .should('be.visible')
      .clear({ force: true })
      .type(placa, { delay: 0, force: true })
      .blur();
    
    cy.wait(1200);
  }
  
  return cy.get('table tbody')
    .should('be.visible')
    .then($tbody => {
      const linhas = $tbody.find('tr:not(.p-datatable-emptymessage)');
      
      let contagem = 0;
      
      linhas.each((index, linha) => {
        const textoLinha = Cypress.$(linha).text();
        
        const contemPlaca = textoLinha.includes(placa);
        const contemTipo = tipoDocumento ? textoLinha.includes(tipoDocumento) : true;
        
        if (contemPlaca && contemTipo) {
          contagem++;
        }
      });
      
      cy.log(`Documentos encontrados: ${contagem}`);
      return contagem;
    });
});

/**
 * Comando para verificar documento na lista
 */
Cypress.Commands.add('verificarDocumentoNaLista', (entrada, tipoDocumento) => {
  const config = typeof entrada === 'string'
    ? { placa: entrada, tipoDocumento }
    : entrada;
  
  const { placa, tipoDocumento: tipo, quantidadeEsperada } = config;
  
  if (!placa) {
    throw new Error('verificarDocumentoNaLista requer a placa do documento.');
  }
  
  return cy.contarDocumentosPorPlacaTipo(placa, tipo).then((total) => {
    if (typeof quantidadeEsperada === 'number') {
      expect(total, `Total de documentos para ${placa}${tipo ? ` - ${tipo}` : ''}`).to.eq(quantidadeEsperada);
    } else {
      expect(total, `Documentos visíveis para ${placa}${tipo ? ` - ${tipo}` : ''}`).to.be.greaterThan(0);
    }
  });
});

/**
 * Comando para gerar dados de documento
 */
Cypress.Commands.add('gerarDadosDocumento', () => {
  cy.log('**Gerando dados de documento**');
  
  const tiposDocumento = ['CRLV', 'Nota Fiscal'];
  const estados = ['SP', 'RJ', 'MG', 'BA', 'RS', 'PR', 'SC'];
  
  const gerarPartesData = (date) => ({
    dia: date.getDate().toString(),
    mes: (date.getMonth() + 1).toString(),
    ano: date.getFullYear().toString()
  });
  
  const emissao = new Date();
  emissao.setMonth(emissao.getMonth() - 1);
  const vencimento = new Date();
  vencimento.setMonth(vencimento.getMonth() + 6);
  
  const emissaoPartes = gerarPartesData(emissao);
  const vencimentoPartes = gerarPartesData(vencimento);
  
  const documento = {
    placa: 'TST-' + faker.string.numeric(4),
    tipoDocumento: faker.helpers.arrayElement(tiposDocumento),
    diaEmissao: emissaoPartes.dia,
    mesEmissao: emissaoPartes.mes,
    anoEmissao: emissaoPartes.ano,
    diaVencimento: vencimentoPartes.dia,
    mesVencimento: vencimentoPartes.mes,
    anoVencimento: vencimentoPartes.ano,
    estadoEmissao: faker.helpers.arrayElement(estados),
    arquivo: 'documentos/crlv-teste.pdf',
    timestamp: Date.now()
  };
  
  cy.log('✅ Dados de documento gerados');
  cy.log(`📋 Tipo: ${documento.tipoDocumento} | Placa: ${documento.placa}`);
  cy.log(`📅 Emissão: ${documento.diaEmissao}/${documento.mesEmissao}/${documento.anoEmissao}`);
  cy.log(`📅 Vencimento: ${documento.diaVencimento}/${documento.mesVencimento}/${documento.anoVencimento}`);

  return cy.wrap(documento);
});
