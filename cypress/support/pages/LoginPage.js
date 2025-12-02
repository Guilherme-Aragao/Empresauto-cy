class LoginPage {
  elements = {
    inputEmail: () => cy.get('#email'),
    inputSenha: () => cy.get('#password'),
    btnEntrar: () => cy.get('button[type="submit"]').contains('Entrar'),
    mensagemErro: () => cy.get('.p-toast-detail'),
  };

  visitar() {
    cy.visit('/login');
    cy.log('📄 Página de login carregada');
  }

  preencherEmail(email) {
    this.elements.inputEmail()
      .should('be.visible')
      .clear()
      .type(email);
    cy.log(`✉️ Email preenchido: ${email}`);
  }

  preencherSenha(senha) {
    this.elements.inputSenha()
      .should('be.visible')
      .clear()
      .type(senha, { log: false });
    cy.log('🔒 Senha preenchida');
  }

  clicarEntrar() {
    this.elements.btnEntrar()
      .should('be.visible')
      .click();
    cy.log('👆 Botão Entrar clicado');
  }

  fazerLogin(email, senha) {
    this.preencherEmail(email);
    this.preencherSenha(senha);
    this.clicarEntrar();
  }

  verificarLoginSucesso() {
    cy.url().should('not.include', '/login');
    cy.log('✅ Login realizado com sucesso');
  }

  verificarMensagemErro(mensagemEsperada = 'Credenciais de login inválidas') {
    this.elements.mensagemErro()
      .should('be.visible')
      .and('contain', mensagemEsperada);
    cy.log('❌ Mensagem de erro exibida');
  }
}

export default new LoginPage();