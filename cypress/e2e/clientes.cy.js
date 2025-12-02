describe('Cadastro de Clientes - Empresauto BackOffice', () => {
  
  beforeEach(() => {
    cy.log('🔧 Preparando ambiente de teste...');
    cy.loginComAdmin();
    cy.irParaClientes();
  });

  it('CT001 - Deve cadastrar um novo cliente com dados válidos', () => {
    cy.log('📋 TESTE: Cadastrar cliente com sucesso');
    
    cy.gerarDadosCliente().then((cliente) => {
      cy.abrirModalNovoCliente();
      cy.preencherFormularioCliente(cliente);
      cy.salvarCliente();
      cy.verificarClienteNaLista(cliente.nome);
      cy.salvarClienteNoArquivo(cliente);
      cy.log('✅ Cliente cadastrado com sucesso!');
      cy.log(`📧 Email: ${cliente.email}`);
      cy.log(`📱 WhatsApp: ${cliente.whatsapp}`);
    });
  });

  it('CT002 - Deve cadastrar múltiplos clientes em sequência', () => {
    cy.log('📋 TESTE: Cadastrar múltiplos clientes');
    
    const quantidadeClientes = 3;
    
    for (let i = 1; i <= quantidadeClientes; i++) {
      cy.log(`\n🔄 Cadastrando cliente ${i} de ${quantidadeClientes}...`);
      
      cy.gerarDadosCliente().then((cliente) => {
        cy.abrirModalNovoCliente();
        cy.preencherFormularioCliente(cliente);
        cy.salvarCliente();
        cy.salvarClienteNoArquivo(cliente);
        cy.log(`✅ Cliente ${i} cadastrado: ${cliente.nome}`);
      });
    }
    
    cy.log(`\n🎉 Total de ${quantidadeClientes} clientes cadastrados com sucesso!`);
  });

  it('CT003 - Deve cadastrar cliente do sexo feminino', () => {
    cy.log('📋 TESTE: Cadastrar cliente feminino com Faker');
    
    cy.gerarDadosCliente().then((cliente) => {
      // Apenas forçar o sexo, sem usar faker diretamente
      cliente.sexo = 'Feminino';
      
      cy.abrirModalNovoCliente();
      cy.preencherFormularioCliente(cliente);
      cy.salvarCliente();
      cy.salvarClienteNoArquivo(cliente);
      cy.log(`✅ Cliente feminina cadastrada: ${cliente.nome}`);
    });
  });

  it('CT004 - Deve cadastrar cliente casado', () => {
    cy.log('📋 TESTE: Cadastrar cliente casado com Faker');
    
    cy.gerarDadosCliente().then((cliente) => {
      cliente.estadoCivil = 'Casado';
      
      cy.abrirModalNovoCliente();
      cy.preencherFormularioCliente(cliente);
      cy.salvarCliente();
      cy.salvarClienteNoArquivo(cliente);
      cy.log(`✅ Cliente casado cadastrado: ${cliente.nome}`);
    });
  });

  it('CT005 - Deve buscar cliente cadastrado na lista', () => {
    cy.log('📋 TESTE: Buscar cliente com dados do Faker');
    
    cy.gerarDadosCliente().then((cliente) => {
      cy.abrirModalNovoCliente();
      cy.preencherFormularioCliente(cliente);
      cy.salvarCliente();
      cy.salvarClienteNoArquivo(cliente);
      
      // Buscar cliente na lista
      cy.get('input[placeholder*="Procurar"], input[placeholder*="Buscar"]')
        .clear()
        .type(cliente.nome);
      cy.wait(1000);
      
      cy.verificarClienteNaLista(cliente.nome);
      cy.log(`✅ Cliente encontrado: ${cliente.nome}`);
    });
  });

  it('CT006 - Deve cadastrar 5 clientes em massa com Faker', () => {
    cy.log('🏭 TESTE: Cadastro em massa com dados aleatórios');
    
    const quantidade = 5;
    
    for (let i = 1; i <= quantidade; i++) {
      cy.log(`\n📦 Processando cliente ${i}/${quantidade}...`);
      
      cy.gerarDadosCliente().then((cliente) => {
        cy.abrirModalNovoCliente();
        cy.preencherFormularioCliente(cliente);
        cy.salvarCliente();
        cy.salvarClienteNoArquivo(cliente);
        cy.log(`✅ Cliente ${i} processado: ${cliente.nome}`);
      });
    }
    
    cy.log(`\n🎊 ${quantidade} clientes cadastrados com Faker!`);
  });

  it('CT007 - Deve cadastrar clientes de diferentes cidades', () => {
    cy.log('📋 TESTE: Cadastrar clientes de cidades diferentes');
    
    // Cadastrar 5 clientes, cada um será de uma cidade aleatória
    for (let i = 1; i <= 5; i++) {
      cy.log(`\n🌎 Cadastrando cliente ${i}...`);
      
      cy.gerarDadosCliente().then((cliente) => {
        cy.abrirModalNovoCliente();
        cy.preencherFormularioCliente(cliente);
        cy.salvarCliente();
        cy.salvarClienteNoArquivo(cliente);
        cy.log(`✅ Cliente de ${cliente.cidade}/${cliente.estado} cadastrado: ${cliente.nome}`);
      });
    }
    
    cy.log('\n🗺️ Clientes de diferentes cidades cadastrados!');
  });

  after(() => {
    cy.log('📊 Gerando relatório de clientes cadastrados...');
    cy.readFile('cypress/fixtures/clientes-cadastrados.json').then((data) => {
      cy.log(`\n📈 RESUMO DOS TESTES:`);
      cy.log(`Total de clientes cadastrados: ${data.clientes.length}`);
      cy.log(`\n📋 Últimos 10 clientes:`);
      
      const ultimosClientes = data.clientes.slice(-10);
      ultimosClientes.forEach((cliente, index) => {
        cy.log(`${index + 1}. ${cliente.nome} - ${cliente.email} - ${cliente.cidade}/${cliente.estado}`);
      });
    });
  });
});