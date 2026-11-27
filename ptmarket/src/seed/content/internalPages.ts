import type { Page } from '@/payload-types'
import type { SeededAssets } from '../assets'
import { bulletList, h2, h3, lexicalDoc, p, pRuns, quote } from '../lexical'

type PageInput = Omit<Page, 'id' | 'createdAt' | 'updatedAt'>

export function buildInternalPages(assets: SeededAssets): PageInput[] {
  return [
    {
      title: 'Soluções para Autarquias e Associações Comerciais',
      slug: 'autarquias',
      seo: {
        metaTitle: 'Marketplaces Municipais e Bairros Comerciais Digitais | ptmarket.pt',
        metaDescription:
          'Site próprio da autarquia ou apoio direto para Câmaras Municipais, Juntas de Freguesia e Associações Comerciais. Ajuste Direto CCP e comissão 0%.',
        ogImage: assets.ogImageId,
      },
      layout: [
        {
          blockType: 'hero',
          anchorId: 'topo-autarquias',
          eyebrow: 'Para Câmaras Municipais, Juntas de Freguesia e Associações',
          title: 'Modernize o comércio local do seu território sem riscos financeiros nem plataformas lentas',
          subtitle:
            'Num único plano municipal, ative o apoio com distintivo oficial em lojaportugal.pt e usufrua da opção de site próprio da autarquia (com 3 modelos visuais e pronto para telemóvel como uma app) incluída sem custo adicional (0 €). Pagamento direto para a conta do lojista, Cartão da Cidade QR e conformidade com o Artigo 113.º do CCP.',
          primaryCta: {
            label: 'Pedir Proposta CCP',
            href: '/#contactos',
            openInNewTab: false,
          },
          secondaryCta: {
            label: 'Testar Município Demo',
            href: 'https://demo.ptmarket.pt',
            openInNewTab: true,
          },
          trustPills: [
            { text: 'Zero fundos na conta da Câmara ou Junta' },
            { text: 'Apoio na transição de plataformas anteriores' },
            { text: 'Relatórios rigorosos sem duplicações' },
          ],
          showcaseBadge: 'Contratação Pública · CCP',
          showcaseTitle: 'Enquadramento Trienal de 19.900 € + IVA',
          showcaseSubtitle:
            '14.500 € no Ano 1 + 2.700 € no Ano 2 + 2.700 € no Ano 3 — em total respeito pelo limite trienal de Ajuste Direto (Art. 113.º CCP).',
          showcaseStats: [
            { value: '19.900 €', label: 'Teto trienal c/ Site Próprio' },
            { value: '3–4 sem', label: 'Tempo de arranque' },
            { value: '0%', label: 'Comissão p/ lojas locais' },
          ],
        },
        {
          blockType: 'benefitsGrid',
          anchorId: 'vantagens-autarquias',
          eyebrow: 'Porquê o ptmarket.pt no Setor Público',
          title: 'Construído para responder a Presidentes, Vereadores e Auditores',
          subtitle:
            'Eliminamos a fragilidade de plataformas anteriores lentas e os custos proibitivos das grandes operadoras.',
          columns: '3',
          variant: 'tinted',
          items: [
            {
              icon: 'landmark',
              badge: 'Art. 113.º CCP',
              title: 'Ajuste Direto ou Consulta Prévia',
              description:
                'Pacote base estruturado para respeitar o limite trienal de 20.000 € (+ IVA) ou escalável para Consulta Prévia até 75.000 € com App Nativa iOS & Android.',
            },
            {
              icon: 'zap',
              badge: 'Transição de Portais',
              title: 'Recuperação de Bairros Comerciais Digitais',
              description:
                'Muitos projetos financiados anteriormente sofrem com lentidão e falta de manutenção. Prestamos apoio na transição dos catálogos dos comerciantes para cumprir metas perante auditores.',
            },
            {
              icon: 'layers',
              badge: 'Apoio Conjunto',
              title: 'Sinergia Câmara + Junta + Associação',
              description:
                'Diferentes entidades do mesmo concelho podem apoiar lojas com vigências independentes. Os relatórios evitam duplicações e a comissão mantém-se em 0%.',
            },
            {
              icon: 'qrCode',
              badge: 'Fidelização Física',
              title: 'Cartão da Cidade (Telemóvel + QR Code)',
              description:
                'Os munícipes acumulam benefícios nas compras digitais e presenciais através de leitura rápida de QR Code no balcão da loja tradicional.',
            },
            {
              icon: 'creditCard',
              badge: 'Tesouraria Zero',
              title: 'Pagamento Direto para a Conta do Lojista',
              description:
                'Cada pagamento MB WAY ou Multibanco é encaminhado na origem (Eupago/Stripe) e depositado diretamente no IBAN de cada vendedor.',
            },
            {
              icon: 'globe',
              badge: 'Interreg POCTEP',
              title: 'Preparado para Eurocidades PT + ES',
              description:
                'Solução bilingue preparada para regimes de IVA português e espanhol em zonas raianas e mercados transfronteiriços.',
            },
          ],
        },
        {
          blockType: 'ctaBanner',
          eyebrow: 'Demonstração ao Vivo de 15 Minutos',
          title: 'Vamos simular uma compra em várias lojas com a sua equipa?',
          description:
            'Sem apresentações extensas: mostramos no telemóvel o portal demo.ptmarket.pt, a emissão de faturas certificadas e o painel único de gestão.',
          theme: 'navy',
          primaryCta: {
            label: 'Agendar Reunião',
            href: '/#contactos',
            openInNewTab: false,
          },
          secondaryCta: {
            label: 'Ver Preçário Completo',
            href: '/#precos',
            openInNewTab: false,
          },
        },
      ],
    },
    {
      title: 'Soluções para Lojistas e Produtores Locais',
      slug: 'lojistas',
      seo: {
        metaTitle: 'Para Lojistas — Venda em Todo o País com 0% ou Escalões Claros | ptmarket.pt',
        metaDescription:
          'Digitalize a sua loja em minutos: montra nacional lojaportugal.pt, pagamentos MB WAY diretos ao IBAN e faturação certificada Moloni/InvoiceXpress.',
        ogImage: assets.ogImageId,
      },
      layout: [
        {
          blockType: 'hero',
          anchorId: 'topo-lojistas',
          eyebrow: 'Para Comerciantes, Mercearias, Oficinas e Produtores',
          title: 'Venda para o seu bairro e para todo o país sem pagar mensalidades abusivas',
          subtitle:
            'Um único painel de gestão para atualizar o seu catálogo uma só vez. Receba pagamentos MB WAY e Multibanco diretamente no seu IBAN e automatize as faturas na Autoridade Tributária.',
          primaryCta: {
            label: 'Criar Loja em lojaportugal.pt',
            href: 'https://lojaportugal.pt/criar-loja',
            openInNewTab: true,
          },
          secondaryCta: {
            label: 'Explorar Loja Demo',
            href: 'https://demo.ptmarket.pt',
            openInNewTab: true,
          },
          trustPills: [
            { text: '0% de comissão se patrocinado pela Câmara ou Junta' },
            { text: 'Suporte a IVA 6%, 13%, 23% e isenção Art. 53.º CIVA' },
            { text: 'Levantamento em loja, estafeta local ou envio nacional' },
          ],
          showcaseBadge: 'Gestão Simples · Painel Único',
          showcaseTitle: 'Controlo Total para o Comerciante',
          showcaseSubtitle:
            'Planos justos com cálculo claro — sem saltos bruscos de escalão nem fidelizações opacas.',
          showcaseStats: [
            { value: '0 €/mês', label: 'No Plano Comissão' },
            { value: '5 €/mês', label: 'Subscrição inicial 0%' },
            { value: 'IBAN', label: 'Depósito direto ao lojista' },
          ],
        },
        {
          blockType: 'commissionHighlight',
          anchorId: 'vantagem-patrocinio-lojistas',
          eyebrow: 'Vantagem Local',
          title: 'Se o seu município ou junta aderir, a sua comissão cai automaticamente de 8% para 0%',
          subtitle:
            'Enquanto loja independente escolhe entre não pagar mensalidade fixa ou subscrever um escalão económico desde 5 €/mês. Assim que uma entidade do seu território patrocina a sua loja, a taxa de plataforma passa a zero.',
          oldRate: '8%',
          newRate: '0%',
          rateCaption: 'Zero comissão no portal municipal e em lojaportugal.pt com patrocínio ativo',
          highlights: [
            {
              icon: 'store',
              title: 'Stock Único Multi-Canal',
              description:
                'Carregue um artigo apenas uma vez: ele fica disponível na montra nacional e no portal do seu concelho.',
            },
            {
              icon: 'fileCheck',
              title: 'Moloni e InvoiceXpress',
              description:
                'Emita faturas e guias certificadas pela AT automaticamente após cada encomenda paga.',
            },
            {
              icon: 'truck',
              title: 'Envios à Sua Medida',
              description:
                'Defina se entrega apenas no concelho, se permite levantamento ao balcão ou se envia para todo o território nacional.',
            },
          ],
          comparisonRows: [
            {
              feature: 'Adesão inicial',
              independentValue: '0 €',
              sponsoredValue: '0 €',
            },
            {
              feature: 'Comissão até 1.000 €/mês',
              independentValue: '8% (ou 5 €/mês p/ 0%)',
              sponsoredValue: '0% (apoio ativo)',
            },
            {
              feature: 'Distintivo no perfil da loja',
              independentValue: 'Loja Verificada',
              sponsoredValue: 'Distintivo Oficial da Entidade',
            },
          ],
          cta: {
            label: 'Criar Loja em lojaportugal.pt',
            href: 'https://lojaportugal.pt/criar-loja',
          },
        },
        {
          blockType: 'ctaBanner',
          eyebrow: 'Pronto a Começar?',
          title: 'Crie a conta da sua loja e comece a vender em todo o país',
          description:
            'Registe o seu estabelecimento diretamente em lojaportugal.pt ou fale connosco se tiver dúvidas sobre patrocínios da sua Câmara ou Junta.',
          theme: 'emerald',
          primaryCta: {
            label: 'Criar Conta de Lojista',
            href: 'https://lojaportugal.pt/criar-loja',
            openInNewTab: true,
          },
          secondaryCta: {
            label: 'Falar com a Equipa',
            href: '/#contactos',
            openInNewTab: false,
          },
        },
      ],
    },
    {
      title: 'Política de Privacidade (RGPD)',
      slug: 'politica-de-privacidade',
      seo: {
        metaTitle: 'Política de Privacidade (RGPD) | ptmarket.pt',
        metaDescription:
          'Informação sobre o tratamento de dados pessoais, direitos dos titulares e conformidade RGPD da Segjar Soluções, Lda na plataforma ptmarket.pt.',
      },
      layout: [
        {
          blockType: 'richText',
          anchorId: 'rgpd',
          eyebrow: 'Conformidade Legal Portugal e União Europeia',
          title: 'Política de Privacidade e Proteção de Dados Pessoais (RGPD)',
          maxWidth: 'narrow',
          content: lexicalDoc([
            pRuns([
              { text: 'Última atualização: ', bold: true },
              { text: '26 de novembro de 2026' },
            ]),
            p(
              'A presente Política de Privacidade explica de forma transparente como a Segjar Soluções, Lda recolhe, utiliza, conserva e protege os dados pessoais tratados através do website institucional ptmarket.pt, em estrito cumprimento do Regulamento (UE) 2016/679 (Regulamento Geral sobre a Proteção de Dados — RGPD) e da Lei n.º 58/2019, de 8 de agosto.',
            ),
            h2('1. Responsável pelo Tratamento'),
            bulletList([
              [{ text: 'Entidade: ', bold: true }, { text: 'Segjar Soluções, Lda' }],
              [{ text: 'NIPC: ', bold: true }, { text: '506925544' }],
              [
                { text: 'Sede: ', bold: true },
                { text: 'Av. da República, 1336, s/loja 7, 4430-192 Vila Nova de Gaia, Portugal' },
              ],
              [
                { text: 'Email de Contacto para Privacidade: ', bold: true },
                { text: 'privacidade@segjarsolucoes.pt / comercial@ptmarket.pt' },
              ],
            ]),
            h2('2. Dados Pessoais Recolhidos e Finalidades'),
            p(
              'Recolhemos apenas os dados estritamente necessários para responder a pedidos de demonstração, propostas comerciais para autarquias e associações, ou adesão de comerciantes:',
            ),
            bulletList([
              'Identificação e contacto profissional: nome, entidade/concelho, email, número de telemóvel e perfil institucional.',
              'Conteúdo da mensagem submetida voluntariamente no formulário de contacto.',
              'Registos técnicos de segurança: resumo criptográfico (hash) do endereço IP para prevenção de abusos automáticos (rate limiting), sem armazenamento permanente de perfis de navegação.',
            ]),
            h2('3. Fundamento de Licitude'),
            p(
              'O tratamento dos dados baseia-se no consentimento expresso do titular (art. 6.º, n.º 1, alínea a) do RGPD), nas diligências pré-contratuais a pedido do titular ou entidade representada (alínea b)) e no interesse legítimo de segurança aplicacional e prevenção de spam (alínea f)).',
            ),
            h2('4. Conservação e Alojamento na União Europeia'),
            p(
              'Todos os dados são armazenados em servidores localizados no Espaço Económico Europeu (EEE), protegidos por controlos de acesso restrito e cópias de segurança encriptadas. Os pedidos de contacto comerciais são conservados pelo período máximo de 24 meses após a última interação, salvo obrigação legal ou contratual distinta.',
            ),
            h2('5. Subcontratantes e Comunicações a Terceiros'),
            p(
              'Não vendemos, cedemos nem comercializamos dados pessoais. Os dados podem apenas ser tratados por fornecedores estritamente necessários à operação técnica (infraestrutura de alojamento europeia e servidor de correio eletrónico transacional), vinculados por acordos de tratamento de dados ao abrigo do artigo 28.º do RGPD.',
            ),
            h2('6. Direitos dos Titulares dos Dados'),
            p(
              'Nos termos do RGPD, o titular tem o direito de solicitar à Segjar Soluções, Lda o acesso, retificação, apagamento, limitação do tratamento, oposição ou portabilidade dos seus dados, bem como retirar o consentimento a qualquer momento através do email comercial@ptmarket.pt.',
            ),
            quote(
              'Assiste-lhe igualmente o direito de apresentar reclamação junto da autoridade de controlo nacional — Comissão Nacional de Proteção de Dados (CNPD), através de www.cnpd.pt.',
            ),
          ]),
        },
      ],
    },
    {
      title: 'Termos e Condições de Utilização',
      slug: 'termos-e-condicoes',
      seo: {
        metaTitle: 'Termos e Condições | ptmarket.pt',
        metaDescription:
          'Termos e condições gerais de utilização do website institucional ptmarket.pt, propriedade intelectual, contratação SaaS e Livro de Reclamações.',
      },
      layout: [
        {
          blockType: 'richText',
          anchorId: 'termos',
          eyebrow: 'Informação Legal e Contratual',
          title: 'Termos e Condições de Utilização',
          maxWidth: 'narrow',
          content: lexicalDoc([
            pRuns([
              { text: 'Última atualização: ', bold: true },
              { text: '26 de novembro de 2026' },
            ]),
            p(
              'O website ptmarket.pt é propriedade e encontra-se sob a gestão da Segjar Soluções, Lda, sociedade comercial com o NIPC 506925544 e sede na Av. da República, 1336, s/loja 7, 4430-192 Vila Nova de Gaia.',
            ),
            h2('1. Objeto do Website'),
            p(
              'O presente portal tem finalidade exclusivamente informativa e comercial, apresentando a plataforma tecnológica SaaS ptmarket.pt, destinada a Câmaras Municipais, Juntas de Freguesia, Associações Comerciais e Lojistas em Portugal. As condições específicas de cada município ou comerciante constam sempre de contrato autónomo ou adjudicação formal ao abrigo do Código dos Contratos Públicos (CCP).',
            ),
            h2('2. Propriedade Intelectual e Licenciamento'),
            p(
              'Todos os conteúdos textuais, marcas, logótipos, software e interface do ptmarket.pt são propriedade intelectual exclusiva da Segjar Soluções, Lda. A contratação de sites próprios do município ou planos de lojista confere uma licença de utilização não exclusiva da plataforma, sem cessão de direitos de autor sobre o código-fonte.',
            ),
            h2('3. Valores Apresentados e Impostos'),
            p(
              'Salvo indicação expressa em contrário, os valores comerciais apresentados no website são meramente indicativos e acrescem IVA à taxa legal em vigor em Portugal.',
            ),
            h2('4. Livro de Reclamações e Resolução Alternativa de Litígios (RAL)'),
            p(
              'Em cumprimento do Decreto-Lei n.º 74/2017 e da Lei n.º 144/2015, disponibilizamos acesso direto ao Livro de Reclamações Eletrónico em www.livroreclamacoes.pt. Em caso de litígio de consumo, o utilizador poderá recorrer ao Centro de Informação de Consumo e Arbitragem do Porto (CICAP — www.cicap.pt) ou a outra entidade RAL territorialmente competente.',
            ),
            h2('5. Lei Aplicável e Foro'),
            p(
              'Os presentes Termos e Condições regem-se exclusivamente pela lei portuguesa. Para qualquer litígio emergente da sua interpretação ou aplicação é competente o tribunal da comarca da sede da Segjar Soluções, Lda, sem prejuízo das normas imperativas aplicáveis.',
            ),
          ]),
        },
      ],
    },
    {
      title: 'Política de Cookies',
      slug: 'politica-de-cookies',
      seo: {
        metaTitle: 'Política de Cookies | ptmarket.pt',
        metaDescription:
          'Saiba que cookies são utilizados no website ptmarket.pt e como gerir as suas preferências de privacidade.',
      },
      layout: [
        {
          blockType: 'richText',
          anchorId: 'cookies',
          eyebrow: 'Transparência e Controlo',
          title: 'Política de Cookies',
          maxWidth: 'narrow',
          content: lexicalDoc([
            p(
              'O website ptmarket.pt respeita a sua privacidade e segue o princípio da minimização de dados. Por defeito, apenas armazenamos informação técnica estritamente necessária para o funcionamento da navegação e para registar a sua preferência de consentimento.',
            ),
            h2('1. O que são Cookies?'),
            p(
              'Cookies e mecanismos equivalentes de armazenamento local (como o localStorage do navegador) são pequenos registos guardados no dispositivo do utilizador para assegurar segurança de sessão, acessibilidade e memorização de preferências.',
            ),
            h2('2. Categorias de Cookies Utilizadas'),
            h3('a) Cookies Estritamente Necessários (Sempre Ativos)'),
            bulletList([
              'Preferência de consentimento de cookies (ptmarket_cookie_consent_v1): memoriza a opção escolhida no banner de privacidade.',
              'Cookies de autenticação administrativa (apenas para utilizadores autenticados no painel /admin).',
            ]),
            h3('b) Cookies Analíticos (Opcional — Apenas com Consentimento)'),
            p(
              'Caso a administração ative a medição estatística (Google Analytics 4 com anonimização de IP ou Plausible Analytics) e o visitante selecione "Aceitar Todos", estes indicadores permitem avaliar páginas mais consultadas e melhorar o desempenho do website.',
            ),
            h2('3. Como Gerir ou Revogar o Consentimento'),
            p(
              'Pode limpar os dados de navegação e cookies diretamente nas definições do seu browser (Chrome, Safari, Firefox ou Edge) a qualquer momento, o que reporá o banner de escolha na sua próxima visita.',
            ),
          ]),
        },
      ],
    },
  ]
}
