describe('Edição e Exclusão de Clientes - Empresauto BackOffice', () => {
  
  beforeEach(() => {
    cy.log('🔧 Preparando ambiente de teste...');
    cy.loginComAdmin();
    cy.irParaClientes();
  });

  // ========================================
  // TESTES DE EDIÇÃO
  // ========================================
  
  it('CT008 - Deve editar o nome de um cliente existente', () => {
    cy.log('📋 TESTE: Editar nome do cliente');
    
    // 1. Cadastrar cliente primeiro
    cy.gerarDadosCliente().then((cliente) => {
      const nomeOriginal = cliente.nome;
      
      cy.abrirModalNovoCliente();
      cy.preencherFormularioCliente(cliente);
      cy.salvarCliente();
      cy.salvarClienteNoArquivo(cliente);
      cy.log(`✅ Cliente cadastrado: ${nomeOriginal}`);
      
      // 2. Editar o cliente
      cy.editarCliente(nomeOriginal);
      
      // 3. Atualizar dados
      const novoNome = `${nomeOriginal} - EDITADO`;
      cy.atualizarDadosCliente({ nome: novoNome });
      
      // 4. Salvar edição
      cy.salvarEdicao();
      
      // 5. Verificar se foi editado
      cy.verificarClienteNaLista(novoNome);
      cy.log(`✅ Cliente editado com sucesso: ${novoNome}`);
    });
  });

  it('CT009 - Deve editar email e observações de um cliente', () => {
    cy.log('📋 TESTE: Editar email e observações');
    
    cy.gerarDadosCliente().then((cliente) => {
      // Cadastrar
      cy.abrirModalNovoCliente();
      cy.preencherFormularioCliente(cliente);
      cy.salvarCliente();
      cy.salvarClienteNoArquivo(cliente);
      
      // Editar
      cy.editarCliente(cliente.nome);
      
      const novoEmail = `editado.${cliente.email}`;
      const novasObservacoes = 'Cliente editado - Teste de automação';
      
      cy.atualizarDadosCliente({
        email: novoEmail,
        observacoes: novasObservacoes
      });
      
      cy.salvarEdicao();
      
      cy.log(`✅ Email atualizado para: ${novoEmail}`);
      cy.log(`✅ Observações atualizadas`);
    });
  });

  it('CT010 - Deve editar WhatsApp do cliente', () => {
    cy.log('📋 TESTE: Editar WhatsApp');
    
    cy.gerarDadosCliente().then((cliente) => {
      // Cadastrar
      cy.abrirModalNovoCliente();
      cy.preencherFormularioCliente(cliente);
      cy.salvarCliente();
      cy.salvarClienteNoArquivo(cliente);
      
      // Editar
      cy.editarCliente(cliente.nome);
      
      const novoWhatsApp = '11999999999';
      cy.atualizarDadosCliente({ whatsapp: novoWhatsApp });
      
      cy.salvarEdicao();
      
      cy.log(`✅ WhatsApp atualizado para: ${novoWhatsApp}`);
    });
  });

  // ========================================
  // TESTES DE EXCLUSÃO
  // ========================================

  it('CT011 - Deve excluir um cliente com confirmação', () => {
    cy.log('📋 TESTE: Excluir cliente com confirmação');
    
    cy.gerarDadosCliente().then((cliente) => {
      // Cadastrar
      cy.abrirModalNovoCliente();
      cy.preencherFormularioCliente(cliente);
      cy.salvarCliente();
      cy.salvarClienteNoArquivo(cliente);
      cy.log(`✅ Cliente cadastrado: ${cliente.nome}`);
      
      // Excluir
      cy.excluirCliente(cliente.nome);
      
      // Verificar se foi excluído
      cy.verificarClienteExcluido(cliente.nome);
      cy.log(`✅ Cliente excluído: ${cliente.nome}`);
    });
  });

  it('CT012 - Deve excluir múltiplos clientes', () => {
    cy.log('📋 TESTE: Excluir múltiplos clientes');
    
    const quantidade = 3;
    const clientesCadastrados = [];
    
    // Cadastrar vários clientes
    for (let i = 1; i <= quantidade; i++) {
      cy.gerarDadosCliente().then((cliente) => {
        clientesCadastrados.push(cliente.nome);
        
        cy.abrirModalNovoCliente();
        cy.preencherFormularioCliente(cliente);
        cy.salvarCliente();
        cy.salvarClienteNoArquivo(cliente);
        cy.log(`✅ Cliente ${i} cadastrado`);
      });
    }
    
    // Excluir todos
    cy.then(() => {
      clientesCadastrados.forEach((nome, index) => {
        cy.log(`🗑️ Excluindo cliente ${index + 1}: ${nome}`);
        cy.excluirCliente(nome);
        cy.verificarClienteExcluido(nome);
      });
      
      cy.log(`✅ ${quantidade} clientes excluídos com sucesso!`);
    });
  });

  // ========================================
  // TESTE COMPLETO (CRUD)
  // ========================================

  it('CT013 - Deve fazer CRUD completo de cliente', () => {
    cy.log('📋 TESTE: CRUD completo (Create, Read, Update, Delete)');
    
    cy.gerarDadosCliente().then((cliente) => {
      const nomeOriginal = cliente.nome;
      
      // CREATE
      cy.log('📝 1. CREATE - Cadastrando cliente...');
      cy.abrirModalNovoCliente();
      cy.preencherFormularioCliente(cliente);
      cy.salvarCliente();
      cy.salvarClienteNoArquivo(cliente);
      cy.log(`✅ Cliente criado: ${nomeOriginal}`);
      
      // READ
      cy.log('📖 2. READ - Verificando cliente na lista...');
      cy.verificarClienteNaLista(nomeOriginal);
      cy.log('✅ Cliente encontrado na lista');
      
      // UPDATE
      cy.log('✏️ 3. UPDATE - Editando cliente...');
      cy.editarCliente(nomeOriginal);
      const novoNome = `${nomeOriginal} - ATUALIZADO`;
      const novoEmail = `atualizado.${cliente.email}`;
      cy.atualizarDadosCliente({ 
        nome: novoNome,
        email: novoEmail,
        observacoes: 'Cliente atualizado via teste CRUD'
      });
      cy.salvarEdicao();
      cy.verificarClienteNaLista(novoNome);
      cy.log(`✅ Cliente atualizado: ${novoNome}`);
      
      // DELETE
      cy.log('🗑️ 4. DELETE - Excluindo cliente...');
      cy.excluirCliente(novoNome);
      cy.verificarClienteExcluido(novoNome);
      cy.log('✅ Cliente excluído');
      
      cy.log('🎉 CRUD completo executado com sucesso!');
    });
  });

  after(() => {
    cy.log('📊 Testes de edição e exclusão finalizados!');
  });
});