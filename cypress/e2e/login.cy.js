describe('Empresauto - Login Flow', () => {
  const baseUrl = 'https://portal-empresauto.netlify.app';

  beforeEach(() => {
    cy.visit(`${baseUrl}/login`);
  });

  it('Deve fazer login com sucesso', () => {
    cy.get('#email').type('4code@admin.dev');

    cy.get('#password').type('admin');

    cy.get('button[type="submit"]').contains('Entrar').click();
    
    cy.url().should('not.include', '/login');
  });

  it('Deve fazer login com credenciais inválidas', () => {
    cy.get('#email').type('4code@admin.dev');

    cy.get('#password').type('admin123');

    cy.get('button[type="submit"]').contains('Entrar').click();

    cy.get('.p-toast-detail').should('contain', 'Credenciais de login inválidas');  
  });

});
