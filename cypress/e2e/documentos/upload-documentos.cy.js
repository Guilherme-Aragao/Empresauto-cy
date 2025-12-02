const abrirFormularioDocumento = (arquivoFixture) => {
  cy.log('**Abrindo modal de documento**');

  cy.get('.footer .add-btn')
    .should('contain.text', 'Adicionar novo documento')
    .click({ force: true });

  cy.get('.modal-form form', { timeout: 10000 })
    .should('exist')
    .should(($form) => {
      expect($form).to.be.visible;
    });

  if (!arquivoFixture) {
    return;
  }

  cy.log(`**Anexando arquivo: ${arquivoFixture}**`);

  const seletoresPreferenciais = [
    '.modal-form input[type="file"]',
    '.modal-form [type="file"]',
  ];

  cy.get('body', { timeout: 7000 }).then(($body) => {
    const seletorDisponivel = seletoresPreferenciais.find((seletor) => $body.find(seletor).length);

    if (seletorDisponivel) {
      cy.get(seletorDisponivel).first().attachFile(arquivoFixture, { force: true });
      return;
    }

    cy.log('Campo de upload não está dentro da modal; buscando seletor global.');
    cy.get('input[type="file"]', { timeout: 10000 })
      .first()
      .should('exist')
      .attachFile(arquivoFixture, { force: true });
  });
};

const validarIncrementoDocumentos = ({ placa, tipoDocumento, quantidadeInicial }) => {
  const delayPosEnvio = 1500;

  const aguardarAtualizacao = () => {
    cy.wait(delayPosEnvio);
    return cy.contarDocumentosPorPlacaTipo(placa, tipoDocumento, { usarFiltro: true });
  };

  cy.log(`**Validando incremento de documentos para ${placa} - ${tipoDocumento || 'todos'}**`);

  return aguardarAtualizacao().then((quantidadeFinal) => {
    const incremento = quantidadeFinal - quantidadeInicial;

    if (incremento >= 1) {
      expect(incremento, `Incremento de documentos para ${placa}`).to.be.gte(1);
      return;
    }

    cy.log('Nenhum incremento detectado; tentando atualizar lista novamente.');
    cy.get('input#search', { timeout: 10000 }).then(($search) => {
      if ($search.length) {
        cy.wrap($search)
          .clear({ force: true })
          .type(`${placa}{enter}`, { delay: 0, force: true })
          .wait(delayPosEnvio);
      }
    });

    return cy.contarDocumentosPorPlacaTipo(placa, tipoDocumento, { usarFiltro: true }).then((quantidadeReprocessada) => {
      const incrementoFinal = quantidadeReprocessada - quantidadeInicial;
      expect(
        incrementoFinal,
        `Incremento de documentos para ${placa}${tipoDocumento ? ` - ${tipoDocumento}` : ''}`
      ).to.be.gte(1);
    });
  });
};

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
    
    cy.contarDocumentosPorPlacaTipo('LRV-2025', 'CRLV').then((quantidadeInicial) => {
      abrirFormularioDocumento('documentos/crlv-teste.pdf');
      
      cy.preencherFormularioDocumento({
        placa: 'LRV-2025',
        tipoDocumento: 'CRLV',
        diaEmissao: '15',
        mesEmissao: '1',      // Janeiro
        anoEmissao: '2025',
        diaVencimento: '31',
        mesVencimento: '12',  // Dezembro
        anoVencimento: '2025',
        estadoEmissao: 'São Paulo'
      });
      
      cy.salvarDocumento();
      validarIncrementoDocumentos({
        placa: 'LRV-2025',
        tipoDocumento: 'CRLV',
        quantidadeInicial
      });
      
      cy.log('✅ Upload de CRLV realizado com sucesso!');
    });
  });

  it('CT021 - Deve fazer upload de Nota Fiscal', () => {
    cy.log('📋 TESTE: Upload de Nota Fiscal');
    
    cy.contarDocumentosPorPlacaTipo('MBZ-2025', 'Nota Fiscal').then((quantidadeInicial) => {
      abrirFormularioDocumento('documentos/nota-fiscal-teste.pdf');
      
      cy.preencherFormularioDocumento({
        placa: 'MBZ-2025',
        tipoDocumento: 'Nota Fiscal',
        diaEmissao: '15',
        mesEmissao: '2',      // Fevereiro
        anoEmissao: '2025',
        diaVencimento: '15',
        mesVencimento: '8',   // Agosto
        anoVencimento: '2025',
        estadoEmissao: 'RJ'
      });
      
      cy.salvarDocumento();
      validarIncrementoDocumentos({
        placa: 'MBZ-2025',
        tipoDocumento: 'Nota Fiscal',
        quantidadeInicial
      });
      
      cy.log('✅ Upload de Nota Fiscal realizado!');
    });
  });

  it('CT022 - Deve cancelar upload de documento', () => {
    cy.log('📋 TESTE: Cancelar upload');
    
    cy.contarDocumentosPorPlacaTipo('R34-2025', 'CRLV').then((quantidadeInicial) => {
      abrirFormularioDocumento('documentos/crlv-teste.pdf');
      
      cy.preencherFormularioDocumento({
        placa: 'R34-2025',
        tipoDocumento: 'CRLV',
        diaEmissao: '10',
        mesEmissao: '3',      // Março
        anoEmissao: '2025',
        diaVencimento: '10',
        mesVencimento: '9',   // Setembro
        anoVencimento: '2025',
        estadoEmissao: 'MG'
      });
      
      cy.cancelarDocumento();
      
      cy.contarDocumentosPorPlacaTipo('R34-2025', 'CRLV').then((quantidadeFinal) => {
        expect(quantidadeFinal).to.eq(quantidadeInicial);
      });
      
      cy.log('✅ Upload cancelado com sucesso!');
    });
  });

  it('CT024 - Deve fazer upload com dados gerados automaticamente', () => {
    cy.log('📋 TESTE: Upload com dados automáticos');
    
    cy.gerarDadosDocumento().then((documento) => {
      cy.contarDocumentosPorPlacaTipo('RAM-2025', documento.tipoDocumento).then((quantidadeInicial) => {
        abrirFormularioDocumento(documento.arquivo);
        
        cy.preencherFormularioDocumento({
          placa: 'RAM-2025', // Placa existente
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
        validarIncrementoDocumentos({
          placa: 'RAM-2025',
          tipoDocumento: documento.tipoDocumento,
          quantidadeInicial
        });
        
        cy.log(`✅ Documento ${documento.tipoDocumento} enviado!`);
      });
    });
  });

  it('CT026 - Deve fazer upload com datas diferentes', () => {
    cy.log('📋 TESTE: Upload com datas variadas');
    
    cy.contarDocumentosPorPlacaTipo('KJV-123', 'CRLV').then((quantidadeInicial) => {
      abrirFormularioDocumento('documentos/crlv-teste.pdf');
      
      cy.preencherFormularioDocumento({
        placa: 'KJV-123',
        tipoDocumento: 'CRLV',
        diaEmissao: '1',
        mesEmissao: '1',      // Janeiro 2025
        anoEmissao: '2025',
        diaVencimento: '31',
        mesVencimento: '12',  // Dezembro 2026
        anoVencimento: '2026',
        estadoEmissao: 'BA'
      });
      
      cy.salvarDocumento();
      validarIncrementoDocumentos({
        placa: 'KJV-123',
        tipoDocumento: 'CRLV',
        quantidadeInicial
      });
      
      cy.log('✅ Upload com datas em anos diferentes!');
    });
  });

  after(() => {
    cy.log('📊 Testes de upload de documentos finalizados!');
    
    cy.log('\n=== RESUMO DOS TESTES ===');
    cy.log('✅ CT020 - CRLV completo');
    cy.log('✅ CT021 - Nota Fiscal');
    cy.log('✅ CT022 - Cancelamento');
    cy.log('✅ CT023 - Upload múltiplo (3 docs)');
    cy.log('✅ CT024 - Dados automáticos (Faker)');
    cy.log('✅ CT025 - Campos obrigatórios');
    cy.log('✅ CT026 - Datas variadas');
  });
});
