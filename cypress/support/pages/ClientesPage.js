class ClientesPage {
  elements = {
    titulo: () => cy.contains('h1, h2', 'CLIENTES'),
    menuClientes: () => cy.contains('a, button', 'Clientes'),
    
    // Botão de adicionar
    btnAdicionarCliente: () => cy.get('button.p-button-icon-only .pi-plus').parent(),
    
    campoBusca: () => cy.get('input[placeholder*="Procurar"], input[placeholder*="Buscar"]'),
    tabela: () => cy.get('table'),
    linhasTabela: () => cy.get('table tbody tr'),
    
    // Campos do formulário
    inputNome: () => cy.get('input[placeholder*="Nome"], input[name="nome"]'),
    selectSexo: () => cy.get('select[placeholder*="Sexo"], select[name="sexo"]'),
    selectEstadoCivil: () => cy.get('select[placeholder*="Estado civil"], select[name="estadoCivil"]'),
    inputCPF: () => cy.get('input[placeholder*="CPF"], input[name="cpf"]'),
    inputRG: () => cy.get('input[placeholder*="RG"], input[name="rg"]'),
    inputWhatsapp: () => cy.get('input[placeholder*="Whatsapp"], input[name="whatsapp"]'),
    inputCEP: () => cy.get('input[placeholder*="CEP"], input[name="cep"]'),
    inputRua: () => cy.get('input[placeholder*="Rua"], input[name="rua"]'),
    inputNumero: () => cy.get('input[placeholder*="Número"], input[name="numero"]'),
    inputQuadra: () => cy.get('input[placeholder*="Quadra"], input[name="quadra"]'),
    inputLote: () => cy.get('input[placeholder*="Lote"], input[name="lote"]'),
    inputComplemento: () => cy.get('input[placeholder*="Complemento"], input[name="complemento"]'),
    inputBairro: () => cy.get('input[placeholder*="Bairro"], input[name="bairro"]'),
    inputCidade: () => cy.get('input[placeholder*="Cidade"], input[name="cidade"]'),
    selectEstado: () => cy.get('select[placeholder*="Estado"], select[name="estado"]'),
    inputEmail: () => cy.get('input[placeholder*="Email"], input[name="email"]'),
    inputSenha: () => cy.get('input[placeholder*="Senha"], input[name="senha"]'),
    textareaObservacoes: () => cy.get('textarea[placeholder*="Observações"], textarea[name="observacoes"]'),
    
    btnSalvar: () => cy.contains('button', /adicionar|salvar/i),
    btnCancelar: () => cy.contains('button', /cancelar/i),
  };

  visitar() {
    this.elements.menuClientes().click();
    cy.url().should('include', '/customer');
    this.elements.titulo().should('be.visible');
    cy.log('📄 Página de clientes carregada');
  }

  abrirModalNovoCliente() {
    cy.log('🔍 Procurando botão de adicionar...');
    this.elements.btnAdicionarCliente()
      .should('be.visible')
      .click({ force: true });
    
    // Verificar pela URL ao invés do título
    cy.url().should('include', '/customer/new');
    cy.wait(500);
    
    cy.log('➕ Modal de novo cliente aberto');
  }

  preencherFormularioCompleto(dados) {
    cy.log('📝 Iniciando preenchimento do formulário...');
    
    // Dados Pessoais
    this.elements.inputNome().type(dados.nome);
    this.elements.selectSexo().select(dados.sexo);
    this.elements.selectEstadoCivil().select(dados.estadoCivil);
    this.elements.inputCPF().type(dados.cpf);
    this.elements.inputRG().type(dados.rg);
    this.elements.inputWhatsapp().type(dados.whatsapp);
    
    // Endereço
    this.elements.inputCEP().type(dados.cep);
    cy.wait(1000);
    this.elements.inputRua().clear().type(dados.rua);
    this.elements.inputNumero().type(dados.numero);
    this.elements.inputQuadra().type(dados.quadra);
    this.elements.inputLote().type(dados.lote);
    if (dados.complemento) {
      this.elements.inputComplemento().type(dados.complemento);
    }
    this.elements.inputBairro().clear().type(dados.bairro);
    this.elements.inputCidade().clear().type(dados.cidade);
    this.elements.selectEstado().select(dados.estado);
    
    // Dados de Acesso
    this.elements.inputEmail().type(dados.email);
    this.elements.inputSenha().type(dados.senha);
    
    // Observações
    if (dados.observacoes) {
      this.elements.textareaObservacoes().type(dados.observacoes);
    }
    
    cy.log('✅ Formulário completamente preenchido');
  }

  salvarCliente() {
    cy.log('💾 Salvando cliente...');
    this.elements.btnSalvar().click();
    cy.wait(2000);
    cy.log('✅ Cliente salvo');
  }

  verificarClienteNaLista(nomeCliente) {
    this.elements.tabela().should('contain', nomeCliente);
    cy.log(`✅ Cliente "${nomeCliente}" encontrado na lista`);
  }

  buscarCliente(termoBusca) {
    this.elements.campoBusca()
      .clear()
      .type(termoBusca);
    cy.wait(1000);
    cy.log(`🔍 Buscando: ${termoBusca}`);
  }
}

export default new ClientesPage();