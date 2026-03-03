describe('Upload de Documentos - Empresauto BackOffice', () => {
  
  beforeEach(() => {
    cy.log('🔧 Preparando ambiente de teste...');
    cy.loginComAdmin();
    cy.irParaDocumentos();
  });

  // ========================================
  // TESTES DE UPLOAD
  // ========================================

  it('CT020 - Deve fazer upload de documento CRLV completo', () => {
    cy.log('📋 TESTE: Upload de CRLV completo');
    
    // Abrir modal e fazer upload
    cy.get('.footer .add-btn').click({ force: true });
    cy.wait(1000);
    cy.get('input[type="file"]').first().attachFile('documentos/crlv-teste.pdf', { force: true });
    cy.wait(2000);
    
    // Preencher formulário
    cy.preencherFormularioDocumento({
      placa: 'LRV-2025',
      tipoDocumento: 'CRLV',
      diaEmissao: '15',
      mesEmissao: '1',
      anoEmissao: '2025',
      diaVencimento: '31',
      mesVencimento: '12',
      anoVencimento: '2025',
      estadoEmissao: 'São Paulo'
    });
    
    // Salvar
    cy.salvarDocumento();
    
    // Verificar se apareceu na lista (buscar pela placa)
    cy.wait(2000);
    cy.get('input#search').clear({ force: true }).type('LRV-2025');
    cy.wait(1500);
    cy.get('table tbody').should('contain', 'LRV-2025');
    cy.get('table tbody').should('contain', 'CRLV');
    
    cy.log('✅ Upload de CRLV realizado com sucesso!');
  });

  it('CT021 - Deve fazer upload de Nota Fiscal', () => {
    cy.log('📋 TESTE: Upload de Nota Fiscal');
    
    cy.get('.footer .add-btn').click({ force: true });
    cy.wait(1000);
    cy.get('input[type="file"]').first().attachFile('documentos/nota-fiscal-teste.pdf', { force: true });
    cy.wait(2000);
    
    cy.preencherFormularioDocumento({
      placa: 'MBZ-2025',
      tipoDocumento: 'Nota Fiscal',
      diaEmissao: '15',
      mesEmissao: '2',
      anoEmissao: '2025',
      diaVencimento: '15',
      mesVencimento: '8',
      anoVencimento: '2025',
      estadoEmissao: 'Rio de Janeiro'
    });
    
    cy.salvarDocumento();
    
    cy.wait(2000);
    cy.get('input#search').clear({ force: true }).type('MBZ-2025');
    cy.wait(1500);
    cy.get('table tbody').should('contain', 'MBZ-2025');
    cy.get('table tbody').should('contain', 'Nota Fiscal');
    
    cy.log('✅ Upload de Nota Fiscal realizado!');
  });

  it('CT022 - Deve cancelar upload de documento', () => {
    cy.log('📋 TESTE: Cancelar upload');
    
    cy.get('.footer .add-btn').click({ force: true });
    cy.wait(1000);
    cy.get('input[type="file"]').first().attachFile('documentos/crlv-teste.pdf', { force: true });
    cy.wait(2000);
    
    cy.preencherFormularioDocumento({
      placa: 'R34-2025',
      tipoDocumento: 'CRLV',
      diaEmissao: '10',
      mesEmissao: '3',
      anoEmissao: '2025',
      diaVencimento: '10',
      mesVencimento: '9',
      anoVencimento: '2025',
      estadoEmissao: 'Minas Gerais'
    });
    
    cy.cancelarDocumento();
    cy.log('✅ Upload cancelado com sucesso!');
  });

  it('CT024 - Deve fazer upload com dados gerados automaticamente', () => {
    cy.log('📋 TESTE: Upload com dados automáticos (Faker)');
    
    cy.gerarDadosDocumento().then((documento) => {
      cy.get('.footer .add-btn').click({ force: true });
      cy.wait(1000);
      cy.get('input[type="file"]').first().attachFile(documento.arquivo, { force: true });
      cy.wait(2000);
      
      cy.preencherFormularioDocumento({
        placa: 'RAM-2025',
        tipoDocumento: documento.tipoDocumento,
        diaEmissao: documento.diaEmissao,
        mesEmissao: documento.mesEmissao,
        anoEmissao: documento.anoEmissao,
        diaVencimento: documento.diaVencimento,
        mesVencimento: documento.mesVencimento,
        anoVencimento: documento.anoVencimento,
        estadoEmissao: documento.estadoEmissao
      });
      
      cy.salvarDocumento();
      
      cy.wait(2000);
      cy.get('input#search').clear({ force: true }).type('RAM-2025');
      cy.wait(1500);
      cy.get('table tbody').should('contain', 'RAM-2025');
      
      cy.log(`✅ Documento ${documento.tipoDocumento} enviado!`);
      cy.log(`📍 Estado: ${documento.estadoEmissao}`);
    });
  });

  // ========================================
  // AFTER - FORA DOS TESTES
  // ========================================
  
  after(() => {
    cy.log('📊 Testes de upload de documentos finalizados!');
    
    cy.log('\n=== RESUMO DOS TESTES ===');
    cy.log('✅ CT020 - CRLV completo');
    cy.log('✅ CT021 - Nota Fiscal');
    cy.log('✅ CT022 - Cancelamento');
    cy.log('✅ CT024 - Dados automáticos (Faker)');
  });
});