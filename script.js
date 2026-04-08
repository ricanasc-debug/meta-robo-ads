/**
 * Meta Robo Agency OS - Master Engine v4
 * Single Page Application Logic & Intelligence
 */

const STORAGE_KEY = 'meta_robo_agency_v4_state';

const BenchmarkDB = {
    delivery: {
        id: 'delivery',
        title: "The Michelin Burger Master",
        profile: {
            bio: "🍔 Sabor Premium em [Cidade]\n🚀 Entrega Rápida ou Voucher Grátis\n🏆 Melhor Burger Artesanal 2024\n👇 Cardápio e Pedidos aqui:",
            highlights: ["Reviews", "Cozinha", "Menu", "Eventos"],
            vibe: "Food Porn / Authority / High-Turnover"
        },
        ads: {
            hook: "Seu paladar merece esse luxo artesanal hoje?",
            cta: "Clique em 'Saiba Mais' e veja o Menu VIP"
        }
    },
    saude_estetica: {
        id: 'saude_estetica',
        title: "Medical Authority Elite - Clinica Pro",
        profile: {
            bio: "👩‍⚕️ Realçando sua Beleza Natural\n📍 [Cidade] | Experiência VIP\n✨ Procedimentos Minimamente Invasivos\n👇 Agende sua Avaliação:",
            highlights: ["Resultados", "Certificados", "Agenda", "Localizacao"],
            vibe: "Clean / Clinical / High-Trust / Luxury"
        },
        ads: {
            hook: "O segredo da estética que ninguém percebe que você fez...",
            cta: "Mande uma msg e inicie seu plano personalizado"
        }
    },
    infoproduto: {
        id: 'infoproduto',
        title: "The Scale Master - Mentoria High Ticket",
        profile: {
            bio: "🚀 Destravando faturamentos de 6 dígitos\n📚 +500 Alunos com resultados reais\n⚡ Performance Meta Ads\n👇 Mude o jogo aqui:",
            highlights: ["Resultados", "Mentoria", "Freebie", "Eventos"],
            vibe: "Speed / Scalability / Direct Impact"
        },
        ads: {
            hook: "Cansado de queimar verba no Meta sem retorno?",
            cta: "Assista ao treinamento gratuito agora"
        }
    },
    energia_solar: {
        id: 'energia_solar',
        title: "Solar Tech Authority - Engenharia Sustentável",
        profile: {
            bio: "☀️ Reduza sua conta de luz em até 95%\n🏗️ Engenharia e Solidez Técnica\n🔋 Especialistas em Sistemas Híbridos\n👇 Estudo de Viabilidade Grátis:",
            highlights: ["Obras", "Economia", "Tecnologia", "Garantia"],
            vibe: "Technical / Financial / Modern / Sustainable"
        },
        ads: {
            hook: "Sua conta de luz virou um sócio do seu prejuízo?",
            cta: "Fale com um Engenheiro Especialista"
        }
    },
    manutencao_reforma: {
        id: 'manutencao_reforma',
        title: "Premium Home Services - Gestão de Obras",
        profile: {
            bio: "🛠️ Transformando Espaços com Excelência\n📐 Gestão de Reformas e Manutenção\n✅ Entrega no prazo com contrato\n👇 Orçamentos aqui:",
            highlights: ["Antes/Depois", "Servicos", "Equipe", "Feedback"],
            vibe: "Trust / Quality / Transformation / Done-for-you"
        },
        ads: {
            hook: "Pesadelo com obra? Aqui a gente cumpre o prazo...",
            cta: "Peça seu orçamento pelo WhatsApp"
        }
    },
    advocacia: {
        id: 'advocacia',
        title: "Authority Legal Center - Escritório Elite",
        profile: {
            bio: "⚖️ Soluções Jurídicas e Segurança\n🛡️ Especialistas em [Área do Direito]\n📚 Informativo e Direitos do Cidadão\n👇 Agende uma Consulta:",
            highlights: ["Contatos", "Equipe", "Direitos", "Local"],
            vibe: "Technical / Serious / Safe / Trustworthy"
        },
        ads: {
            hook: "Você conhece seus direitos sobre [Problema Comum]?",
            cta: "Fale com nossos especialistas"
        },
        secret: "Filtre por intenção: Foque em conteúdo informativo que resolve uma dúvida real antes de vender o serviço."
    },
    imobiliaria: {
        id: 'imobiliaria',
        title: "Luxury Real Estate - Imóveis de Alto Padrão",
        profile: {
            bio: "🏠 Encontre o Imóvel dos seus sonhos\n📍 Oportunidades em [Cidade/Região]\n🔑 Assessoria Completa de Compra\n👇 Veja nosso Catálogo VIP:",
            highlights: ["Imoveis", "Vendido", "Investir", "Equipe"],
            vibe: "Status / Visual / Urgency / Opportunity"
        },
        ads: {
            hook: "A chave do seu novo estilo de vida está aqui...",
            cta: "Saiba mais no Catálogo"
        },
        secret: "Remarketing é rei: Quem viu o vídeo do imóvel 75% precisa receber um convite de visita imediato."
    },
    contabilidade: {
        id: 'contabilidade',
        title: "B2B Strategic Accounting - Gestão Contábil",
        profile: {
            bio: "📊 Redução de Impostos e Gestão Eficiente\n🏢 Focados em Pequenas e Médias Empresas\n✅ Regularidade e Segurança Fiscal\n👇 Orçamento Estratégico:",
            highlights: ["Servicos", "B2B", "Planilhas", "Feedback"],
            vibe: "Efficient / Professional / Direct / Logical"
        },
        ads: {
            hook: "Sua empresa está pagando mais impostos que o necessário?",
            cta: "Fale com um Contador Estratégico"
        },
        secret: "Foque no Lucro: Mostre como a contabilidade recupera dinheiro, não apenas como organiza papéis."
    },
    odonto: {
        id: 'odonto',
        title: "Estética Facial & Dental - Sorriso de Cinema",
        profile: {
            bio: "🦷 Transformando Sorrisos e Autoestima\n✨ Lentes de Resina e Harmonização\n👩‍⚕️ Dra [Nome] - CRO [XXXX]\n👇 Agende Diagnóstico:",
            highlights: ["Transformacoes", "Biosseguranca", "Equipe", "Agenda"],
            vibe: "Aesthetic / Luxury / Clean / Safety"
        },
        ads: {
            hook: "O sorriso que você sempre sonhou em poucos dias...",
            cta: "Avaliação Gratuita no WhatsApp"
        },
        secret: "Prova Social Visual: Antes e Depois (dentro das normas) é o que converte 80% dos leads de estética."
    },
    arquitetura: {
        id: 'arquitetura',
        title: "Studio Design - Arquitetura de Luxo",
        profile: {
            bio: "📐 Projetando Sonhos e Espaços\n✨ Arquitetura e Design de Interiores\n🏠 Obras e Consultorias em [Região]\n👇 Peça seu Orçamento:",
            highlights: ["Projetos", "Em Obras", "Equipe", "Feedback"],
            vibe: "Visual / Artistic / Premium / Creative"
        },
        ads: {
            hook: "Sua casa merece um projeto tão único quanto você.",
            cta: "Ver Portfólio de Projetos"
        },
        secret: "Venda o Sonho 3D: Use renders realistas nos anúncios para gerar o desejo de posse imediato."
    },
    educacao: {
        id: 'educacao',
        title: "Elite Learning Center - Futuro & Educação",
        profile: {
            bio: "📚 Formando o Futuro com Excelência\n🎓 Matriculas Abertas para [Ano/Curso]\n📍 Unidade [Bairro/Cidade]\n👇 Saiba mais sobre Metodologia:",
            highlights: ["Metodologia", "Estrutura", "Projetos", "Alunos"],
            vibe: "Social Proof / Trust / Future-oriented"
        },
        ads: {
            hook: "O futuro do seu filho começa com a base certa.",
            cta: "Agendar Visita à Unidade"
        },
        secret: "Segurança e Comunidade: Mostre a infraestrutura e depoimentos de outros pais para quebrar a objeção de medo."
    },
    petshop: {
        id: 'petshop',
        title: "Pet Care & Estética Animal - Cuidado e Carinho",
        profile: {
            bio: "🐾 Cuidado Completo para seu Melhor Amigo\n🛁 Banho, Tosa e Clínica Veterinária\n📍 [Cidade] | Atendimento Diferenciado\n👇 Agende um Horário:",
            highlights: ["Servicos", "Produtos", "PetCare", "Localizacao"],
            vibe: "Emotional / Care / Trust / Friendly"
        },
        ads: {
            hook: "Seu pet merece o carinho de quem ama o que faz.",
            cta: "Agendar Banho pelo WhatsApp"
        },
        secret: "Use Retargeting agressivo: Quem viu 'Banho' precisa ver 'Check-up Vet' em 24h."
    },
    geral: {
        id: 'geral',
        title: "General Service Framework - Autoridade Universal",
        profile: {
            bio: "🚀 Soluções Premium em [Nome do Serviço]\n✅ Qualidade, Confiança e Entrega\n📍 Atendimento em [Região]\n👇 Fale com nossa Equipe:",
            highlights: ["Servicos", "Feedback", "Portfolio", "Contato"],
            vibe: "Trust / Results / Professionalism"
        },
        ads: {
            hook: "Procurando por [Serviço] com qualidade garantida?",
            cta: "Clique em Saiba Mais e peça seu orçamento"
        },
        secret: "O segredo universal: Foque na Dor do cliente nos primeiros 3 segundos do vídeo."
    }
};

class AgencyEngine {
    constructor() {
        this.state = this.loadState();
        this.currentModule = 'welcome';
        this.init();
    }

    loadState() {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : {
            config: { nicho: '', link: '', bio: '', posts: 0, followers: 0, engagement: 'medium' },
            diagnosis: { score: 0, gaps: [], deep_audit: [], projections: null, verdict: 'Aguardando' },
            strategy: { focus: '', pillars: [], tone: '' },
            planner: [],
            creative: { prompt: '', ad_score: 0, qualified: false, copy_hook: '' },
            activeStep: 0
        };
    }

    saveState() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
        this.updateAIStatus();
    }

    updateAIStatus() {
        const feedbackEl = document.getElementById('ai-feedback');
        const scoreVal = document.getElementById('global-score');
        const scoreBar = document.getElementById('global-score-bar');

        if(this.state.diagnosis.score > 0) {
            scoreVal.innerText = this.state.diagnosis.score + "%";
            scoreBar.style.width = this.state.diagnosis.score + "%";
        }

        const projectLabel = document.getElementById('active-project-name');
        projectLabel.innerText = this.state.config.nicho ? `Nicho: ${this.state.config.nicho.toUpperCase()}` : 'Sem Projeto Ativo';
    }

    renderModule(moduleId) {
        this.currentModule = moduleId;
        const container = document.getElementById('module-container');
        const label = document.getElementById('current-step-label');
        
        // Update Nav Active State
        document.querySelectorAll('.nav-item-pro').forEach(item => {
            item.classList.remove('active');
            if(item.getAttribute('onclick').includes(moduleId)) item.classList.add('active');
        });

        const templates = {
            analysis: `
                <div class="view-panel active">
                    <h2 style="margin-bottom:2rem; font-size:2rem; color:var(--accent-cyan);">01. Discovery Audit</h2>
                    <div class="glass-card">
                        <div style="display:grid; grid-template-columns:1fr 1fr; gap:2rem; margin-bottom:2rem;">
                            <div>
                                <label>Nicho do Cliente</label>
                                <select id="inp-nicho" class="form-input-pro">
                                    <option value="" disabled ${!this.state.config.nicho ? 'selected' : ''}>Selecione...</option>
                                    <option value="delivery" ${this.state.config.nicho==='delivery' ? 'selected' : ''}>🍕 Delivery de Elite</option>
                                    <option value="saude_estetica" ${this.state.config.nicho==='saude_estetica' ? 'selected' : ''}>🩺 Saúde e Estética</option>
                                    <option value="infoproduto" ${this.state.config.nicho==='infoproduto' ? 'selected' : ''}>🚀 Infoprodutos / Mentoria</option>
                                    <option value="energia_solar" ${this.state.config.nicho==='energia_solar' ? 'selected' : ''}>☀️ Energia Solar / Sistemas Híbridos</option>
                                    <option value="manutencao_reforma" ${this.state.config.nicho==='manutencao_reforma' ? 'selected' : ''}>🛠️ Manutenção e Reformas Premium</option>
                                    <option value="advocacia" ${this.state.config.nicho==='advocacia' ? 'selected' : ''}>⚖️ Advocacia / Jurídico</option>
                                    <option value="imobiliaria" ${this.state.config.nicho==='imobiliaria' ? 'selected' : ''}>🏠 Imobiliária / Corretores</option>
                                    <option value="contabilidade" ${this.state.config.nicho==='contabilidade' ? 'selected' : ''}>📊 Contabilidade / B2B</option>
                                    <option value="odonto" ${this.state.config.nicho==='odonto' ? 'selected' : ''}>🦷 Odontologia / Estética</option>
                                    <option value="arquitetura" ${this.state.config.nicho==='arquitetura' ? 'selected' : ''}>📐 Arquitetura / Design</option>
                                    <option value="educacao" ${this.state.config.nicho==='educacao' ? 'selected' : ''}>🎓 Educação / Escolas</option>
                                    <option value="petshop" ${this.state.config.nicho==='petshop' ? 'selected' : ''}>🐾 Pet Shop / Veterinária</option>
                                </select>
                            </div>
                            <div>
                                <label>Nome da Empresa / Arroba</label>
                                <input type="text" id="inp-link" class="form-input-pro" placeholder="Ex: SolarTech @solarpro" value="${this.state.config.link}">
                            </div>
                        </div>

                        <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:1.5rem; margin-bottom:2rem;">
                            <div>
                                <label><i data-lucide="users" style="width:12px;"></i> SEGUIDORES</label>
                                <input type="number" id="inp-followers" class="form-input-pro" placeholder="Ex: 50000" value="${this.state.config.followers || ''}">
                            </div>
                            <div>
                                <label><i data-lucide="layout" style="width:12px;"></i> POSTS TOTAIS</label>
                                <input type="number" id="inp-posts" class="form-input-pro" placeholder="Ex: 696" value="${this.state.config.posts || ''}">
                            </div>
                            <div>
                                <label><i data-lucide="activity" style="width:12px;"></i> ENGAJAMENTO</label>
                                <select id="inp-engagement" class="form-input-pro" style="height:48px;">
                                    <option value="low" ${this.state.config.engagement==='low' ? 'selected' : ''}>Baixo (Até 1%)</option>
                                    <option value="medium" ${this.state.config.engagement==='medium' ? 'selected' : ''}>Médio (1-3%)</option>
                                    <option value="high" ${this.state.config.engagement==='high' ? 'selected' : ''}>Alto (+3%)</option>
                                </select>
                            </div>
                        </div>
                        <div style="margin-bottom:2rem; border: 1px dashed var(--border); padding: 1.5rem; border-radius: 16px;">
                            <h4 style="margin-bottom:1rem; color:var(--accent-gold); font-size:0.8rem;">OPCIONAL: AUDITORIA MANUAL</h4>
                            <div style="display:flex; justify-content:space-between; align-items:center;">
                                <label>Bio Atual</label>
                                <span id="char-count" style="font-size:0.65rem; color:var(--text-secondary); font-weight:700;">${this.state.config.bio.length}/150</span>
                            </div>
                            <textarea id="inp-bio" class="form-input-pro" style="height:80px;" oninput="engine.updateCharCount(this)">${this.state.config.bio}</textarea>
                        </div>
                        
                        <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px;">
                            <button class="btn-elite" style="background:var(--gradient-blue); color:white;" onclick="engine.generateFullConsultancy()">
                                <i data-lucide="zap" style="width:16px; margin-right:5px; vertical-align:middle;"></i> GERAR CONSULTORIA MESTRA
                            </button>
                            <button class="btn-elite" style="background:transparent; border:1px solid var(--border); color:var(--text-secondary);" onclick="engine.saveDiscovery()">
                                SALVAR AUDITORIA MANUAL
                            </button>
                        </div>
                    </div>
                </div>
            `,
            benchmark: `
                <div class="view-panel active">
                    <h2 style="margin-bottom:2rem; font-size:2rem; color:var(--accent-gold);">02. Success Benchmarking</h2>
                    <div id="benchmark-content">${this.getBenchmarkHTML()}</div>
                </div>
            `,
            diagnosis: `
                <div class="view-panel active">
                    <h2 style="margin-bottom:2rem; font-size:2rem; color:var(--accent-cyan);">03. Technical Health Score</h2>
                    <div style="display:grid; grid-template-columns:1fr 1.5fr; gap:2rem;">
                        <div class="glass-card" style="text-align:center; height:fit-content;">
                            <h4 style="margin-bottom:1rem; opacity:0.7;">SCORE ATUAL</h4>
                            <div style="font-size:4rem; font-weight:800; color:var(--accent-cyan);">${this.state.diagnosis.score}%</div>
                            <div style="margin-top:1rem; font-weight:700;">VEREDITO: ${this.state.diagnosis.verdict}</div>
                            
                            <div style="margin-top:2rem; padding:1rem; background:rgba(0,0,0,0.2); border-radius:12px; border:1px solid var(--accent-gold);">
                                <p style="font-size:0.6rem; color:var(--accent-gold); letter-spacing:1px; margin-bottom:5px;">POTENCIAL DE ESCALA</p>
                                <div style="font-size:1.2rem; font-weight:800; color:white;">R$ ${Math.floor(this.state.diagnosis.score * 125).toLocaleString()} / mês</div>
                            </div>
                        </div>
                        <div class="glass-card">
                            <h4 style="margin-bottom:1.5rem; color:var(--accent-gold);"><i data-lucide="zap" style="width:18px; margin-right:8px; vertical-align:middle;"></i> DOSSIÊ DE TRANSFORMAÇÃO (ANTES vs DEPOIS)</h4>
                            <div style="display:flex; flex-direction:column; gap:25px;" id="deep-audit-list">
                                ${(this.state.diagnosis.deep_audit || []).map(a => `
                                    <div style="background:rgba(255,255,255,0.02); border:1px solid var(--border); border-radius:16px; padding:20px;">
                                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
                                            <span style="font-weight:800; font-size:0.9rem; color:var(--accent-gold); text-transform:uppercase; letter-spacing:1px;">${a.item}</span>
                                            <span style="font-size:0.6rem; color:var(--text-secondary); background:rgba(0,0,0,0.3); padding:4px 10px; border-radius:99px;">IMPACTO: ALTO</span>
                                        </div>
                                        <div style="display:grid; grid-template-columns:1fr 1fr; gap:15px;">
                                            <div style="padding:12px; background:rgba(239, 68, 68, 0.05); border-left:3px solid #ef4444; border-radius:4px;">
                                                <p style="font-size:0.65rem; color:#ef4444; font-weight:800; margin-bottom:5px;">⚠️ ESTADO ATUAL (PERDA)</p>
                                                <p style="font-size:0.75rem; color:var(--text-secondary); line-height:1.4;">${a.before}</p>
                                            </div>
                                            <div style="padding:12px; background:rgba(0, 223, 216, 0.05); border-left:3px solid var(--accent-cyan); border-radius:4px;">
                                                <p style="font-size:0.65rem; color:var(--accent-cyan); font-weight:800; margin-bottom:5px;">🚀 ESTADO ELITE (LUCRO)</p>
                                                <p style="font-size:0.75rem; color:white; line-height:1.4; font-weight:700;">${a.after}</p>
                                            </div>
                                        </div>
                                        <p style="font-size:0.7rem; color:var(--accent-gold); margin-top:12px; opacity:0.8;"><strong>TÁTICA:</strong> ${a.how_to}</p>
                                    </div>
                                `).join('') || `<p style="font-size:0.8rem; color:var(--text-secondary);">Gere a consultoria para ver o plano de transformação.</p>`}
                            </div>
                        </div>
                    </div>

                    <!-- Dashboard de Escala v4.7 -->
                    <div class="growth-card" style="margin-top:2rem;">
                        <h4 style="color:var(--accent-gold); margin-bottom:1.5rem; display:flex; justify-content:space-between;">
                            <span>DASHBOARD DE ESCALA PRO (30 DIAS)</span>
                            <span style="font-size:0.7rem; background:var(--selection-bg); padding:4px 10px; border-radius:99px;">PREVISÃO TÁTICA</span>
                        </h4>
                        
                        <div style="display:grid; grid-template-columns:1fr 1fr; gap:3rem;">
                            <div>
                                <div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-bottom:5px;">
                                    <span>CRESCIMENTO DE AUDIÊNCIA</span>
                                    <span style="color:var(--accent-gold);">+${((this.state.diagnosis.score * 0.4)).toFixed(1)}% / mês</span>
                                </div>
                                <div class="projection-bar-container">
                                    <div class="projection-bar-fill" style="width: 20%; background: #64748b;"></div>
                                    <div class="projection-bar-fill" style="width: ${this.state.diagnosis.score}%; background: var(--accent-gold); margin-top:-10px;"></div>
                                </div>
                                <div style="display:flex; justify-content:space-between; font-size:0.6rem; color:var(--text-secondary);">
                                    <span>ATUAL: ${this.state.config.followers?.toLocaleString() || 0}</span>
                                    <span>PROJETADO: ${Math.floor((this.state.config.followers || 0) * (1 + (this.state.diagnosis.score/200))).toLocaleString()}</span>
                                </div>
                            </div>
                            
                            <div>
                                <div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-bottom:5px;">
                                    <span>LEADS QUALIFICADOS (WHATSAPP)</span>
                                    <span style="color:var(--accent-cyan);">${Math.floor(this.state.diagnosis.score / 5)} a ${Math.floor(this.state.diagnosis.score / 2)} leads/mês</span>
                                </div>
                                <div class="projection-bar-container">
                                    <div class="projection-bar-fill" style="width: 5%; background: #64748b;"></div>
                                    <div class="projection-bar-fill" style="width: ${this.state.diagnosis.score}%; background: var(--accent-cyan); margin-top:-10px;"></div>
                                </div>
                                <div style="display:flex; justify-content:space-between; font-size:0.6rem; color:var(--text-secondary);">
                                    <span>CPA ESTIMADO: R$ ${this.getCPABenchmark(this.state.config.nicho)}</span>
                                    <span>INVESTIMENTO MÍN: R$ 30/dia</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button class="btn-elite" style="margin-top:2rem;" onclick="switchModule('strategy')">VER ESTRATÉGIA GERADA</button>
                </div>
            `,
            strategy: `
                <div class="view-panel active">
                    <h2 style="margin-bottom:2rem; font-size:2rem; color:var(--accent-gold);">04. Authority Content Roadmap</h2>
                    <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:2rem;">
                         <div class="glass-card">
                            <i data-lucide="shield-check" style="color:var(--accent-cyan); margin-bottom:1rem;"></i>
                            <h4>Pilar: Autoridade</h4>
                            <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:10px;">${this.state.strategy.pillars[0] || 'Aguardando...'}</p>
                         </div>
                         <div class="glass-card">
                            <i data-lucide="heart" style="color:#ff007a; margin-bottom:1rem;"></i>
                            <h4>Pilar: Desejo</h4>
                            <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:10px;">${this.state.strategy.pillars[1] || 'Aguardando...'}</p>
                         </div>
                         <div class="glass-card">
                            <i data-lucide="zap" style="color:var(--accent-gold); margin-bottom:1rem;"></i>
                            <h4>Pilar: Objeção</h4>
                            <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:10px;">${this.state.strategy.pillars[2] || 'Aguardando...'}</p>
                         </div>
                    </div>
                    <div class="glass-card" style="margin-top:2rem; display:grid; grid-template-columns: 1fr 1fr; gap:20px;">
                        <div>
                            <h4 style="margin-bottom:1rem;">TOM DE VOZ: <span style="color:var(--accent-gold);">${this.state.strategy.tone || '-'}</span></h4>
                            <label>COPY MESTRA GERADA (AD HOOK)</label>
                            <div style="background:rgba(0,0,0,0.3); padding:1rem; border-radius:12px; font-size:0.9rem; margin-top:10px; color:var(--accent-cyan);">${this.state.creative.copy_hook || 'Aguardando geração...'}</div>
                        </div>
                        <div style="text-align:right;">
                            <button class="btn-elite" onclick="switchModule('planner')">PROX: CALENDÁRIO</button>
                        </div>
                    </div>
                </div>
            `,
            planner: `
                <div class="view-panel active">
                    <h2 style="margin-bottom:2rem; font-size:2rem; color:var(--accent-cyan);">05. Masterplan Spreadsheet</h2>
                    
                    <div class="planner-controls">
                        <button class="filter-btn active" onclick="engine.updatePlannerDays(30)">30 DIAS</button>
                        <button class="filter-btn" onclick="engine.updatePlannerDays(60)">60 DIAS</button>
                        <button class="filter-btn" onclick="engine.updatePlannerDays(90)">90 DIAS</button>
                    </div>

                    <div class="spreadsheet-wrapper">
                        <table class="spreadsheet-table">
                            <thead>
                                <tr>
                                    <th style="width: 80px;">Dia</th>
                                    <th style="width: 150px;">Tipo</th>
                                    <th style="width: 100px;">Horário</th>
                                    <th>Estratégia & Hashtags</th>
                                    <th style="width: 120px; text-align: center;">Criativo</th>
                                </tr>
                            </thead>
                            <tbody id="planner-table-body">
                                ${this.getPlannerHTML(30)}
                            </tbody>
                        </table>
                    </div>

                    <div style="margin-top:2rem; display:flex; justify-content:space-between; align-items:center;">
                        <p style="color:var(--text-secondary); font-size:0.8rem;"><i data-lucide="info" style="width:14px; vertical-align:middle; margin-right:5px;"></i> As hashtags são geradas dinamicamente para cada tema específico do nicho.</p>
                        <div style="display:flex; gap:15px;">
                            <button class="btn-elite" style="background:transparent; border:1px solid var(--border); color:var(--text-secondary);" onclick="engine.preparePlannerPDF()">
                                <i data-lucide="file-text" style="width:16px; margin-right:8px; vertical-align:middle;"></i> GERAR RELATÓRIO & PLANILHA (PDF)
                            </button>
                            <button class="btn-elite" onclick="switchModule('creative')">VER CRIATIVOS & QUALIFICAÇÃO</button>
                        </div>
                    </div>
                </div>
            `,
            creative: `
                <div class="view-panel active">
                    <h2 style="margin-bottom:2rem; font-size:2rem; color:var(--accent-gold);">06. Prompt Factory & Qualifier</h2>
                    <div style="display:grid; grid-template-columns: 1.2fr 1fr; gap:2rem;">
                        <div class="glass-card" style="border-color:var(--accent-gold);">
                            <label>PROMPT ELITE GERADO (MIDJOURNEY)</label>
                            <div id="final-prompt" style="background:rgba(0,0,0,0.3); padding:1.5rem; border-radius:12px; margin-top:10px; font-family:monospace; color:var(--accent-gold); border:1px dashed var(--accent-gold); font-size:0.8rem;">${this.state.creative.prompt || 'Aguardando...'}</div>
                            <button class="btn-elite" style="margin-top:20px; width:100%; border:none; background:var(--border);" onclick="engine.copyToClipboard('final-prompt')">COPIAR PROMPT</button>
                        </div>
                        <div class="glass-card" style="border-color:var(--accent-cyan); text-align:center;">
                            <h4 style="margin-bottom:1rem; color:var(--accent-cyan);">V4 AD QUALIFIER SCORE</h4>
                            <div style="font-size:4rem; font-weight:800; color:var(--accent-cyan);">${this.state.creative.ad_score || 0}%</div>
                            <div style="margin-top:5px; font-weight:700; color:white; font-size:0.8rem;">QUALIFICADO P/ ESCALA</div>
                            <button class="btn-elite" style="margin-top:20px; width:100%;" onclick="switchModule('setup')">GUIA DE SETUP META ADS</button>
                        </div>
                    </div>
                </div>
            `,
            setup: `
                <div class="view-panel active">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:2rem;">
                        <h2 style="font-size:2rem; color:var(--accent-gold);">08. Meta Ads Pro Proposal</h2>
                        <button class="btn-elite" onclick="engine.prepareProposalPDF()">GERAR PROPOSTA COMERCIAL (PDF)</button>
                    </div>
                    <div class="glass-card">
                        <h3 style="color:var(--accent-cyan); margin-bottom:1rem;">ESTRATÉGIA DE GUERRA: ${this.state.config.nicho.toUpperCase()}</h3>
                        <p style="background:rgba(0, 223, 216, 0.1); padding:1rem; border-radius:12px; border:1px solid var(--accent-cyan); color:white; font-size:0.9rem; margin-bottom:2rem;">
                            <i data-lucide="shield-check" style="width:16px; margin-right:5px; vertical-align:middle;"></i>
                            <strong>Diretriz de Mestre:</strong> ${BenchmarkDB[this.state.config.nicho]?.secret || 'Foque no Criativo como filtro de público.'}
                        </p>
                        
                        <div style="display:grid; grid-template-columns:1fr 1fr; gap:2rem;">
                            <div style="background:rgba(255,255,255,0.02); padding:1.5rem; border-radius:16px; border:1px solid var(--border);">
                                <h4 style="color:var(--accent-cyan);">ESTRUTURA TÉCNICA</h4>
                                <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:10px;">• CBO para Escala Horizontal</p>
                                <p style="font-size:0.85rem; color:var(--text-secondary);">• ABO para Teste de Criativos</p>
                            </div>
                            <div style="background:rgba(255,255,255,0.02); padding:1.5rem; border-radius:16px; border:1px solid var(--border);">
                                <h4 style="color:var(--accent-gold);">FILTRO DE PÚBLICO</h4>
                                <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:10px;">• Localização + Idade (Aberto)</p>
                                <p style="font-size:0.85rem; color:var(--text-secondary);">• O Criativo é o Segmentador</p>
                            </div>
                        </div>
                        <div style="margin-top:2rem; text-align:center;">
                            <button class="btn-elite" style="background:transparent; border:1px solid var(--accent-gold); color:var(--accent-gold); width:100%;" onclick="engine.copyBuildPrompt()">GERAR PROMPT BUILD MODE (AI STUDIO)</button>
                        </div>
                    </div>
                </div>
            `,
            guide: `
                <div class="view-panel active">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:2rem;">
                        <h2 style="font-size:2rem; color:var(--accent-gold);">09. Guia do Mestre: Ordem de Serviço</h2>
                        <button class="btn-elite" style="background:var(--accent-gold); color:var(--sidebar-bg);" onclick="engine.prepareTechnicalPDF()">IMPRIMIR MANUAL TÉCNICO (INTERNO)</button>
                    </div>
                    <div class="glass-card">
                        <div style="background:rgba(212, 175, 55, 0.1); padding:1rem; border-radius:12px; border:1px solid var(--accent-gold); color:white; font-size:0.9rem; margin-bottom:2rem;">
                            <strong>Aviso Interno:</strong> Este guia contém o HOW-TO tático para resolver os gaps de ${this.state.config.nicho.toUpperCase()}. 
                        </div>

                        <div style="display:grid; grid-template-columns:1fr; gap:15px;">
                            ${(this.state.diagnosis.deep_audit || []).map((a, i) => `
                                <div class="guide-step" style="background:rgba(255,255,255,0.03); border:1px solid var(--border); padding:20px; border-radius:16px;">
                                    <div style="display:flex; gap:20px;">
                                        <div class="step-number" style="background:var(--accent-gold); color:var(--sidebar-bg); min-width:30px; height:30px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:0.8rem;">${i+1}</div>
                                        <div>
                                            <h4 style="color:var(--accent-gold); text-transform:uppercase; font-size:0.9rem;">${a.item}</h4>
                                            <p style="font-size:0.75rem; color:var(--text-secondary); margin:5px 0;">O QUE FAZER: ${a.reason}</p>
                                            <div style="margin-top:10px; background:rgba(0,0,0,0.2); padding:12px; border-radius:8px; border-left:4px solid var(--accent-cyan);">
                                                <p style="font-size:0.7rem; font-weight:800; color:var(--accent-cyan); text-transform:uppercase;">⚡ EXECUÇÃO TÉCNICA:</p>
                                                <p style="font-size:0.8rem; color:white; line-height:1.4;">${a.how_to || 'Siga o Roadmap de Autoridade.'}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            `).join('') || `<p style="text-align:center; padding:2rem; opacity:0.5;">Gere a consultoria para carregar os passos técnicos.</p>`}
                        </div>
                    </div>
                </div>
            `
        };

        if(templates[moduleId]) {
            container.innerHTML = templates[moduleId];
            label.innerText = moduleId.toUpperCase();
            lucide.createIcons();
            this.updateAIStatus();
        }
    }

    updateCharCount(el) {
        const count = el.value.length;
        const display = document.getElementById('char-count');
        if(display) {
            display.innerText = `${count}/150`;
            display.style.color = count > 150 ? '#ef4444' : 'var(--text-secondary)';
        }
    }

    generateFullConsultancy() {
        const nicho = document.getElementById('inp-nicho').value;
        const link = document.getElementById('inp-link').value;
        const followers = parseInt(document.getElementById('inp-followers').value) || 0;
        const posts = parseInt(document.getElementById('inp-posts').value) || 0;
        const engagement = document.getElementById('inp-engagement').value;

        if(!nicho) { alert('Mestre, selecione o Nicho primeiro!'); return; }

        this.showProcessing();

        setTimeout(() => {
            // Atualizar Config com Métricas Reais
            this.state.config = { nicho, link, followers, posts, engagement, bio: "Auditando DNA do Perfil para Estratégia de Elite..." };
            
            // Lógica de Auditoria Senior (v4.3)
            let score = 40;
            let gaps = [];
            
            if(followers === 0) {
                score = 30;
                gaps.push("Perfil em Estágio Zero: Inexistência de Base. Foco em Ignição e Visitas ao Perfil.");
                gaps.push("Falta de Prova Social Inicial: Vital colher 3 depoimentos ou bastidores urgentes.");
            } else if(followers > 100000) {
                score += 20;
                if(engagement === 'low') {
                    score -= 15;
                    gaps.push("Perfil de Alta Escala com Engajamento Fantasma (Fadiga detectada).");
                } else {
                    gaps.push("Autoridade Consolidada. Foco mestre em Retenção e Venda Direta.");
                }
            } else if (followers > 10000) {
                score += 10;
                gaps.push("Médio Porte: Necessidade de Estratégia Híbrida (Crescimento + Venda).");
            } else {
                gaps.push("Perfil em Fase de Semente: Prioridade em Awareness e Ganho de Seguidores.");
            }

            if(posts < 50) { score -= 15; gaps.push("Baixa Densidade de Prova Social no Feed."); }
            else if (posts > 500) { gaps.push("Volume Alto: Risco de Conteúdo Obsoleto. Renovação de criativos urgente."); }

            gaps.push("Falta de CTAs dinâmicos nos Destaques de Venda.");
            gaps.push("Bio sem direcionamento para Funil de WhatsApp/Check-out.");

            this.state.diagnosis = {
                score: Math.min(score, 100),
                gaps: gaps,
                deep_audit: this.generateDeepAudit(nicho, followers),
                verdict: followers === 0 ? "Fase de Ignição: Foco em Ganho de Seguidores" : (score > 80 ? "Escalável: Pronto para investir R$ 100+/dia" : "Ajustes Necessários: Risco de queimar verba.")
            };

            this.runLogic();
            
            // Arquiteto de Conteúdo Elite v4.5
            const b = BenchmarkDB[nicho];
            const method = Math.random() > 0.5 ? 'AIDA' : 'PAS';
            
            this.state.creative = {
                prompt: `-- Prompt Elite Andromeda (v4.5 Premium) --\n\n🎯 OBJETIVO: Conversão & Estética Luxo\n📸 ESTÉTICA: Premium Business, Navy & Gold, Glassmorphism\n🚀 MJ: "High-end professional photography of ${nicho}, realistic textures, sharp focus, cinematic lighting, gold accents, deep navy background, elegant perspective, 8k resolution."`,
                copy_hook: method === 'AIDA' ? 
                    `[ATENÇÃO] Você está perdendo a chance de faturar no nicho de ${nicho}. [INTERESSE] Imagine triplicar seus lucros...` :
                    `[PROBLEMA] O mercado de ${nicho} está cada vez mais saturado. [AGITAÇÃO] Se você não se diferenciar agora...`,
                ad_score: 95,
                qualified: true,
                framework: method
            };

            this.saveState();
            this.renderModule('benchmark');
            document.getElementById('ai-feedback').innerText = `Consultoria v4.5 Arquiteto Gerada para @${link}. Estratégia usando Framework ${method}.`;
            this.hideProcessing();
        }, 1500);
    }

    showProcessing() {
        const overlay = document.createElement('div');
        overlay.id = 'processing-overlay';
        overlay.style = "position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(2, 6, 23, 0.9); z-index:9999; display:flex; flex-direction:column; align-items:center; justify-content:center; backdrop-filter:blur(10px); color:var(--accent-cyan); font-weight:800; text-transform:uppercase; letter-spacing:2px;";
        overlay.innerHTML = `<div class="logo-orb" style="width:60px; height:60px; margin-bottom:20px; animation: pulse 1.5s infinite;"></div> PROCESSANDO ESTRATÉGIA ANDROMEDA...`;
        document.body.appendChild(overlay);
    }

    hideProcessing() {
        const overlay = document.getElementById('processing-overlay');
        if(overlay) overlay.remove();
    }

    copyToClipboard(id) {
        const text = document.getElementById(id).innerText;
        navigator.clipboard.writeText(text);
        alert('Copiado com sucesso!');
    }

    prepareProposalPDF() {
        const s = this.state;
        const container = document.getElementById('printable-report');
        
        container.innerHTML = `
            <div style="width:100%; border-bottom:3px solid #1e293b; padding-bottom:15px; margin-bottom:40px; display:flex; justify-content:space-between; align-items:center;">
                <div>
                    <h1 style="margin:0; font-size:1.5rem; text-transform:uppercase;">Proposta de Escala Meta Ads</h1>
                    <p style="margin:0; font-size:0.7rem; color:#64748b;">Elaborada pela Andromeda Intel Engine</p>
                </div>
                <div style="text-align:right;">
                    <p style="margin:0; font-weight:800; color:#1e293b;">COMERCIAL</p>
                    <p style="margin:0; font-size:0.6rem;">${new Date().toLocaleDateString()}</p>
                </div>
            </div>

            <div class="report-section">
                <h2>01. Diagnóstico de Saúde Técnica</h2>
                <div style="display:grid; grid-template-columns:1fr 1.5fr; gap:20px;">
                    <div class="report-card" style="text-align:center;">
                        <p class="label-pro">Health Score</p>
                        <p style="font-size:3rem; font-weight:800; color:#0284c7; margin:5px 0;">${s.diagnosis.score}%</p>
                        <p style="font-weight:700;">Status: ${s.diagnosis.verdict}</p>
                    </div>
                    <div class="report-card">
                        <p class="label-pro">Projeção de Escala (30 Dias)</p>
                        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-top:10px;">
                            <div style="background:rgba(0,0,0,0.02); padding:10px; border-radius:8px;">
                                <p style="font-size:0.6rem; margin:0;">AUDIÊNCIA ATUAL ➔ PROJETADA</p>
                                <p style="font-size:0.8rem; font-weight:700; margin:0; color:#1e293b;">${s.config.followers?.toLocaleString() || 0} ➔ ${Math.floor((s.config.followers || 0) * (1 + (s.diagnosis.score/200))).toLocaleString()}</p>
                            </div>
                            <div style="background:rgba(0,0,0,0.02); padding:10px; border-radius:8px;">
                                <p style="font-size:0.6rem; margin:0;">POTENCIAL DE LEADS/MÊS</p>
                                <p style="font-size:0.8rem; font-weight:700; margin:0; color:#1e293b;">${Math.floor(s.diagnosis.score / 5)} a ${Math.floor(s.diagnosis.score / 2)} contatos</p>
                            </div>
                        </div>
                        <p style="font-size:0.55rem; color:#64748b; margin-top:8px;">Estimativa baseada em investimento sugerido e CPA médio de R$ ${this.getCPABenchmark(s.config.nicho)} no nicho selecionado.</p>
                    </div>
                </div>
            </div>

            <div class="report-section">
                <h2>02. Roadmap de Autoridade</h2>
                <div class="report-card">
                    <p class="label-pro">Diretriz Mestra para ${s.config.nicho.toUpperCase()}</p>
                    <ul style="margin-top:10px; font-size:0.75rem; padding-left:15px; line-height:1.6;">
                        ${(s.strategy.pillars || []).map(p => `<li>${p}</li>`).join('')}
                    </ul>
                    <p style="margin-top:15px; font-size:0.7rem; color:#64748b; font-style:italic;">Tom de Voz: ${s.strategy.tone || 'Profissional e Aspiracional'}</p>
                </div>
            </div>

            <div class="report-section">
                <h2>03. Dossiê de Transformação (Antes vs Depois)</h2>
                <div style="display:flex; flex-direction:column; gap:15px;">
                    ${(s.diagnosis.deep_audit || []).map(a => `
                        <div style="border:1px solid #e2e8f0; border-radius:10px; overflow:hidden;">
                            <div style="background:#f8fafc; padding:10px 15px; border-bottom:1px solid #e2e8f0; font-weight:800; font-size:0.75rem; text-transform:uppercase; color:#1e293b;">
                                FOCO: ${a.item}
                            </div>
                            <div style="display:grid; grid-template-columns:1fr 1fr; background:white;">
                                <div style="padding:15px; border-right:1px solid #e2e8f0;">
                                    <p style="font-size:0.6rem; color:#ef4444; font-weight:800; margin-bottom:5px;">⚠️ SITUAÇÃO ATUAL (PERDA)</p>
                                    <p style="font-size:0.7rem; color:#64748b; line-height:1.4;">${a.before}</p>
                                </div>
                                <div style="padding:15px; background:rgba(2, 132, 199, 0.02);">
                                    <p style="font-size:0.6rem; color:#0284c7; font-weight:800; margin-bottom:5px;">🚀 SOLUÇÃO ELITE (LUCRO)</p>
                                    <p style="font-size:0.7rem; color:#1e293b; line-height:1.4; font-weight:700;">${a.after}</p>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div style="margin-top:40px; text-align:center; border-top:1px solid #e2e8f0; padding-top:20px;">
                <p style="font-size:0.5rem; color:#94a3b8;">Documento Confidencial - Direcionamento Estratégico para Conversão</p>
            </div>
        `;

        window.print();
    }

    prepareTechnicalPDF() {
        const s = this.state;
        const container = document.getElementById('printable-report');
        
        container.innerHTML = `
            <div style="width:100%; border-bottom:3px solid #b45309; padding-bottom:15px; margin-bottom:40px; display:flex; justify-content:space-between; align-items:center;">
                <div>
                    <h1 style="margin:0; font-size:1.5rem; text-transform:uppercase; color:#b45309;">Manual de Entrega Técnica</h1>
                    <p style="margin:0; font-size:0.7rem; color:#64748b;">Guia Interno de Implementação da Agência</p>
                </div>
                <div style="text-align:right;">
                    <p style="margin:0; font-weight:800; color:#b45309;">OPERACIONAL</p>
                    <p style="margin:0; font-size:0.6rem;">PROJETO: ${s.config.nicho.toUpperCase()}</p>
                </div>
            </div>

            <div class="report-section">
                <h2>Plano de Ação Detalhado</h2>
                <div style="display:flex; flex-direction:column; gap:15px;">
                    ${(s.diagnosis.deep_audit || []).map((a, i) => `
                        <div style="border:1px solid #e2e8f0; padding:15px; border-radius:10px;">
                            <div style="display:flex; gap:10px; align-items:center;">
                                <div style="width:18px; height:18px; border:2px solid #b45309; border-radius:3px;"></div>
                                <h3 style="margin:0; font-size:0.8rem; text-transform:uppercase; color:#b45309;">${i+1}. ${a.item}</h3>
                            </div>
                            <p style="font-size:0.7rem; margin:10px 0 5px 28px; color:#64748b;">CONTEXTO: ${a.reason}</p>
                            <div style="margin-left:28px; background:#fef3c7; padding:10px; border-radius:5px; border-left:4px solid #b45309;">
                                <p style="font-size:0.75rem; font-weight:700; margin:0;">MODO DE EXECUÇÃO:</p>
                                <p style="font-size:0.75rem; margin:5px 0 0 0; color:#78350f;">${a.how_to}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div style="page-break-before: always;"></div>
            
            <div class="report-section">
                <h2>Produção de Criativos</h2>
                <div class="report-card">
                    <p style="font-size:0.7rem;"><strong>Prompt Midjourney Senior:</strong></p>
                    <div style="background:#f1f5f9; padding:10px; border-radius:5px; font-family:monospace; font-size:0.65rem; margin:10px 0;">
                        ${s.creative.prompt}
                    </div>
                    <p style="font-size:0.7rem;"><strong>Copy Ad Hook:</strong></p>
                    <p style="font-size:0.75rem; font-style:italic;">"${s.creative.copy_hook}"</p>
                </div>
            </div>
        `;

        window.print();
    }

    saveDiscovery() {
        const nicho = document.getElementById('inp-nicho').value;
        const link = document.getElementById('inp-link').value;
        const bio = document.getElementById('inp-bio').value;
        const posts = document.getElementById('inp-posts').value;

        if(!nicho) { alert('Mestre, selecione o Nicho primeiro!'); return; }

        this.state.config = { nicho, link, bio, posts: parseInt(posts) };
        this.runLogic();
        this.renderModule('benchmark');
        this.saveState();

        document.getElementById('ai-feedback').innerText = "Discovery Concluída. Carregando benchmarks de elite para comparação estratégica imediata.";
    }

    generateDeepAudit(nicho, scale) {
        let audit = [];
        const howToBook = {
            'Ajuste de Bio': { 
                how: 'Vá em Editar Perfil > Bio. Aplique: [Promessa Forte] + [Autoridade] + [CTA Direta].',
                before: 'Texto confuso, sem clareza da oferta e sem autoridade.',
                after: 'Perfil magnético que converte visitantes em seguidores em 3 segundos.'
            },
            'Otimização de Link': {
                how: 'Crie um Wa.link personalizado com a mensagem "Vim pelo Insta e quero [OFERTA]".',
                before: 'Link quebrado ou genérico (perda de leads diária).',
                after: 'Funil direto e rastreável para o fechamento no WhatsApp.'
            },
            'Refinamento de Destaques': {
                how: 'Crie 3 destaques estratégicos: "QUEM SOMOS", "RESULTADOS" e "SOLUÇÕES".',
                before: 'Destaques bagunçados ou inexistentes (balcão vazio).',
                after: 'Vendedor automático 24h educando o cliente sobre seu valor.'
            },
            'Padronização Visual': {
                how: 'Aplique a paleta Navy & Gold nas 9 fotos do topo do feed.',
                before: 'Feed amador que assusta clientes de ticket alto.',
                after: 'Estética de luxo que justifica preços premium.'
            },
            'Configuração de Pixel': {
                how: 'Acesse o Gerenciador de Eventos > Instalar Pixel manualmente ou via API.',
                before: 'Anúncios no escuro (queimando dinheiro sem inteligência).',
                after: 'Algoritmo treinado para encontrar seu cliente ideal com precisão.'
            },
            'Campanha de Retargeting': {
                how: 'Crie Público Personalizado de interações (30 dias). Anúncio de "Lembrete".',
                before: 'Esquecimento: Clientes veem e nunca mais voltam.',
                after: 'Presença constante: Vendo repetidamente para quem já te conhece.'
            },
            'Script de Vendas WhatsApp': {
                how: 'Otimize a saudação com o nome do cliente e gatilhos de escassez.',
                before: 'Atendimento lento e sem roteiro (leads morrem no vácuo).',
                after: 'Máquina de fechamento consultivo com alta taxa de conversão.'
            },
            'Recuperação de Engajamento': {
                how: 'Poste 3 Stories de enquete seguidos de uma caixinha de perguntas.',
                before: 'Perfil fantasma com alcance orgânico estagnado.',
                after: 'Comunidade ativa e audiência aquecida para ofertas Ads.'
            },
            'Ação de Autoridade': {
                how: 'Publique um vídeo de bastidores mostrando o processo de entrega/serviço.',
                before: 'Falta de confiança: O cliente não vê como você entrega.',
                after: 'Autoridade máxima: Prova real de competência e bastidores.'
            }
        };

        if(scale === 0) {
            audit = [
                { item: 'Ajuste de Bio', reason: 'Perfis novos precisam de clareza absoluta na oferta.', benefit: 'Converte visitantes em seguidores.' },
                { item: 'Otimização de Link', reason: 'O destino do clique está confuso ou quebrado.', benefit: 'Abre o canal de vendas direto.' },
                { item: 'Refinamento de Destaques', reason: 'Falta um funil de boas-vindas para novos clientes.', benefit: 'Vende seu produto 24h por dia.' }
            ];
        } else if(scale > 100000) {
            audit = [
                { item: 'Configuração de Pixel', reason: 'Você tem alto tráfego sem inteligência de dados.', benefit: 'Reduz o custo por lead em até 50%.' },
                { item: 'Campanha de Retargeting', reason: 'Milhares de pessoas veem e não compram.', benefit: 'Resgata clientes no fundo de funil.' },
                { item: 'Script de Vendas WhatsApp', reason: 'O gargalo está no atendimento humano.', benefit: 'Dobra a conversão sem gastar mais com Ads.' }
            ];
        } else {
            audit = [
                { item: 'Padronização Visual', reason: 'O perfil parece amador para o ticket médio alto.', benefit: 'Atrai clientes que pagam mais caro.' },
                { item: 'Ação de Autoridade', reason: 'Falta conexão humana no topo do funil.', benefit: 'Gera confiança imediata para o fechamento.' },
                { item: 'Refinamento de Destaques', reason: 'Seu catálogo de serviços está escondido.', benefit: 'Facilita a escolha do cliente.' }
            ];
        }

        // Merge tático expandido v4.9
        return audit.map(a => {
            const data = howToBook[a.item] || {};
            return { 
                ...a, 
                how_to: data.how || 'Siga o Roadmap de Autoridade.',
                before: data.before || 'Estado atual limitado.',
                after: data.after || 'Estado elite de alta performance.'
            };
        });
    }

    getCPABenchmark(nicho) {
        const cpas = {
            delivery: '8,00',
            saude_estetica: '35,00',
            infoproduto: '45,00',
            energia_solar: '120,00',
            manutencao_reforma: '55,00',
            advocacia: '85,00',
            imobiliaria: '110,00',
            contabilidade: '95,00',
            odonto: '40,00',
            arquitetura: '75,00',
            educacao: '60,00',
            petshop: '15,00',
            geral: '50,00'
        };
        return cpas[nicho] || '50,00';
    }

    runLogic() {
        const nicho = this.state.config.nicho;
        const bench = BenchmarkDB[nicho];
        const bioSize = this.state.config.bio.length;
        const posts = this.state.config.posts;

        let score = 20;
        let gaps = [];

        if(bioSize < 30) gaps.push('Bio rasa: Falta proposta única de valor (UVP).');
        else score += 20;

        if(!this.state.config.link) gaps.push('Funil quebrado: Botão de CTA inexistente na Bio.');
        else score += 30;

        if(posts < 20) gaps.push('Baixa autoridade visual: Perfil "vazio" gera desconfiança.');
        else score += 30;

        this.state.diagnosis.score = score;
        this.state.diagnosis.gaps = gaps;
        this.state.diagnosis.verdict = score < 50 ? 'Risco Alto' : (score < 80 ? 'Potencial Médio' : 'Escalável');
        
        // Ativa o Dossiê de Transformação Antes vs Depois v4.9
        this.state.diagnosis.deep_audit = this.generateDeepAudit(nicho, this.state.config.followers || 0);

        // Strategy Generation
        if(nicho === 'delivery') {
            this.state.strategy = {
                pillars: ["Autoridade: Mostrar volume de pedidos e feedbacks.", "Desejo: Vídeos 'Food Porn' focado em texturas.", "Objeção: Tempo de entrega e áreas de frete."],
                tone: "Rápido, Urbano e Irresistível"
            };
        } else if(nicho === 'saude_estetica') {
             this.state.strategy = {
                pillars: ["Autoridade: Resultados de pacientes e certificados.", "Desejo: Estética de luxo e bem-estar corporal.", "Objeção: Segurança do procedimento e dor."],
                tone: "Clean, Sofisticado e Clínico"
            };
        } else if(nicho === 'energia_solar') {
             this.state.strategy = {
                pillars: ["Autoridade: Foto de obras concluídas e selos de engenharia.", "Desejo: Vídeos mostrando a economia real no talão de luz.", "Objeção: Custo de instalação e tempo de retorno (Payback)."],
                tone: "Technical, Sólido e Sustentável"
            };
        } else if(nicho === 'manutencao_reforma') {
             this.state.strategy = {
                pillars: ["Autoridade: Vídeos de equipes uniformizadas e obras em andamento.", "Desejo: Antes e Depois impactantes de ambientes transformados.", "Objeção: Sujeira, descumprimento de prazo e quebra de contrato."],
                tone: "Confiável, Detalhista e Protetor"
            };
        } else if(nicho === 'advocacia') {
             this.state.strategy = {
                pillars: ["Autoridade: Conhecimento técnico e Direitos do Cidadão.", "Desejo: Tranquilidade jurídica e vitórias processuais.", "Objeção: Custos processuais e lentidão da justiça."],
                tone: "Seriedade, Segurança e Autoridade"
            };
        } else if(nicho === 'imobiliaria') {
             this.state.strategy = {
                pillars: ["Autoridade: Visitas a casas de luxo e imóveis entregues.", "Desejo: O estilo de vida do novo imóvel.", "Objeção: Burocracia de financiamento e valor do metro quadrado."],
                tone: "Aspiracional, Urgente e Exclusivo"
            };
        } else if(nicho === 'contabilidade') {
             this.state.strategy = {
                pillars: ["Autoridade: Dicas de redução de impostos e elisão fiscal.", "Desejo: Empresa organizada e sem medo do Leão.", "Objeção: Custo da mensalidade e troca de contador."],
                tone: "Lógico, Racional e Eficiente"
            };
        } else if(nicho === 'odonto') {
             this.state.strategy = {
                pillars: ["Autoridade: Biossegurança e tecnologia clínica.", "Desejo: O sorriso dos sonhos (antes/depois).", "Objeção: Medo de dentista e preço do tratamento."],
                tone: "Suave, Estético e Profissional"
            };
        } else if(nicho === 'arquitetura') {
             this.state.strategy = {
                pillars: ["Autoridade: Bastidores de projetos e renderização 3D.", "Desejo: Ambientes de luxo e funcionalidade.", "Objeção: Custo do projeto e tempo de execução."],
                tone: "Criativo, Artístico e Premium"
            };
        } else if(nicho === 'educacao') {
             this.state.strategy = {
                pillars: ["Autoridade: Metodologia de ensino e aprovações.", "Desejo: Futuro brilhante para o aluno.", "Objeção: Valor da mensalidade e adaptação escolar."],
                tone: "Acolhedor, Seguro e focado no Futuro"
            };
        } else if(nicho === 'petshop') {
             this.state.strategy = {
                pillars: ["Autoridade: Cuidado e higiene animal.", "Desejo: O pet feliz e bem cuidado.", "Objeção: Segurança do animal no pet shop."],
                tone: "Amigável, Emocional e Carinhoso"
            };
        } else {
             this.state.strategy = {
                pillars: ["Autoridade: ROI de mentorados e faturamento.", "Desejo: Estilo de vida e liberdade geográfica.", "Objeção: 'Não é pra mim' ou falta de tempo."],
                tone: "Direto, Inspirador e Técnico"
            };
        }
    }

    getBenchmarkHTML() {
        const b = BenchmarkDB[this.state.config.nicho];
        if(!b) return `<div class="glass-card">Aguardando definição do nicho no Discovery.</div>`;
        return `
            <div class="glass-card" style="border-color:var(--accent-gold);">
                <h3>REFERÊNCIA DE ELITE: ${b.title}</h3>
                <div style="margin-top:1.5rem; display:grid; grid-template-columns:1.5fr 1fr; gap:2rem;">
                    <div>
                        <label>Bio Padrão Ouro:</label>
                        <div style="background:rgba(0,0,0,0.3); padding:1rem; border-radius:12px; margin-top:10px; font-size:0.9rem; line-height:1.6; white-space:pre-wrap;">${b.profile.bio}</div>
                    </div>
                    <div>
                        <label>Destaques Obrigatórios:</label>
                        <div style="margin-top:10px; display:flex; gap:10px; flex-wrap:wrap;">
                            ${b.profile.highlights.map(h => `<span style="background:var(--selection-bg); color:var(--accent-cyan); padding:5px 12px; border-radius:99px; font-size:0.7rem; font-weight:700;">${h}</span>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
            <button class="btn-elite" style="margin-top:2rem;" onclick="switchModule('diagnosis')">ANALISAR GAPS VS BENCHMARK</button>
        `;
    }

    getPlannerHTML(days = 30) {
        const nicho = this.state.config.nicho || 'geral';
        const pillars = this.state.strategy.pillars || ["Autoridade", "Desejo", "Objeção"];
        
        const themes = [
            { type: "REELS", color: "reels", hour: "18:30" },
            { type: "STORY", color: "story", hour: "08:15" },
            { type: "CARROSSEL", color: "carrossel", hour: "12:00" },
            { type: "REELS", color: "reels", hour: "21:00" },
            { type: "STORY", color: "story", hour: "10:30" }
        ];

        const nicheHashtags = {
            delivery: ["#foodporn", "#delivery", "#hamburguer", "#gastronomia", "#fome"],
            saude_estetica: ["#estetica", "#beleza", "#autoestima", "#skincare", "#saude"],
            energia_solar: ["#energiasolar", "#sustentabilidade", "#economia", "#engenharia", "#solar"],
            advocacia: ["#direitocivil", "#advocacia", "#justiça", "#lei", "#juridico"],
            imobiliaria: ["#imoveis", "#corretor", "#casa", "#luxo", "#vendas"],
            geral: ["#marketing", "#negocios", "#vendas", "#crescimento", "#performance"]
        };

        const hashtags = nicheHashtags[nicho] || nicheHashtags.geral;
        
        let html = "";
        for(let i = 1; i <= days; i++) {
            const pillar = pillars[i % pillars.length].split(':')[0];
            const theme = themes[i % themes.length];
            const isReady = Math.random() > 0.3; // Simulação de status
            
            // Gerar 3 hashtags randômicas das 5 do nicho
            const dayHashtags = hashtags.sort(() => 0.5 - Math.random()).slice(0, 3).map(h => `<span class="hastag-pill">${h}</span>`).join(' ');

            html += `
                <tr>
                    <td style="font-weight: 800; color: var(--text-secondary);">DIA ${i}</td>
                    <td><span class="type-badge type-${theme.color}">${theme.type}</span></td>
                    <td style="font-family: monospace; color: var(--accent-cyan);">${theme.hour}</td>
                    <td>
                        <div style="font-weight: 700; margin-bottom: 4px;">${pillar}: Estratégia de ${nicho.toUpperCase()}</div>
                        <div style="font-size: 0.7rem; opacity: 0.8;">${dayHashtags}</div>
                    </td>
                    <td style="text-align: center;">
                        <div class="status-check ${isReady ? 'status-ok' : 'status-pending'}">
                            <i data-lucide="${isReady ? 'check' : 'clock'}"></i>
                        </div>
                    </td>
                </tr>
            `;
        }
        return html;
    }

    updatePlannerDays(days) {
        // Update active button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
            if(btn.innerText.includes(days)) btn.classList.add('active');
        });

        const body = document.getElementById('planner-table-body');
        if(body) {
            body.innerHTML = this.getPlannerHTML(days);
            lucide.createIcons();
        }
    }

    copyBuildPrompt() {
        const nicho = (this.state.config.nicho || 'Geral').toUpperCase();
        const prompt = `--- ARQUITETO DE BUILD V4.5 (GOOGLE AI Studio) ---
PROJETO: Automação Inteligente para ${nicho}
ESTRUTURA: MVP Modular, Clean Code, Escalável.
DNA: Estética Business Premium, Glassmorphism, Navy & Gold.
DESCRIÇÃO: O objetivo é criar uma ferramenta que resolva [DOR DO NICHO] usando [IA/AUTOMAÇÃO].
FOCO TÉCNICO V1: Funcionalidades essenciais primeiro. Código modularizado.`;
        
        const textArea = document.createElement("textarea");
        textArea.value = prompt;
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            const feedback = document.getElementById('ai-feedback');
            if(feedback) {
                feedback.innerText = `✅ PROMPT COPIADO: Arquiteto v4.5 pronto para o Build Mode!`;
                feedback.style.color = 'var(--accent-gold)';
            }
            alert('Prompt para Build Mode (Google AI Studio) copiado! 🎉');
        } catch (err) {
            console.error('Erro ao copiar:', err);
        }
        document.body.removeChild(textArea);
    }

    preparePlannerPDF() {
        const nicho = this.state.config.nicho || 'geral';
        const activeBtn = document.querySelector('.filter-btn.active');
        const days = activeBtn ? parseInt(activeBtn.innerText) : 30;
        const s = this.state;
        
        const container = document.getElementById('printable-report');
        
        container.innerHTML = `
            <div class="report-header">
                <div>
                    <h1 style="margin:0; font-size:1.5rem; text-transform:uppercase; color:#0f172a;">Dossiê de Estratégia & Masterplan: @${s.config.link || 'Elite'}</h1>
                    <p style="margin:0; font-size:0.75rem; color:#64748b;">Nicho: ${nicho.toUpperCase()} | Andromeda Intel Engine v4.5</p>
                </div>
                <div style="text-align:right;">
                    <p style="margin:0; font-weight:800; color:#0f172a;">RELATÓRIO DE IMPACTO</p>
                    <p style="margin:0; font-size:0.65rem;">DATA: ${new Date().toLocaleDateString()}</p>
                </div>
            </div>

            <!-- Seção de Diagnóstico -->
            <div class="report-section">
                <h2 style="font-size:1.1rem; color:#0f172a; margin-bottom:15px; border-bottom:1px solid #e2e8f0; padding-bottom:10px;">01. Diagnóstico de Performance Técnica</h2>
                <div style="display:grid; grid-template-columns:1fr 2fr; gap:20px;">
                    <div style="text-align:center; padding:20px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px;">
                        <p style="font-size:0.6rem; font-weight:800; color:#64748b; margin-bottom:5px;">HEALTH SCORE</p>
                        <div style="font-size:2.5rem; font-weight:800; color:#0284c7;">${s.diagnosis.score}%</div>
                        <p style="font-size:0.7rem; font-weight:700; color:#1e293b; margin-top:5px;">${s.diagnosis.verdict}</p>
                    </div>
                    <div style="padding:15px; background:#f0f9ff; border-radius:12px; border:1px solid #bae6fd;">
                        <p style="font-size:0.75rem; color:#0369a1; line-height:1.5;"><strong>Análise IA:</strong> O perfil de @${s.config.link || 'nicho'} apresenta potencial de escala de R$ ${(s.diagnosis.score * 125).toLocaleString()} / mês caso os ajustes sugeridos no dossiê de transformação sejam aplicados.</p>
                    </div>
                </div>
            </div>

            <div class="report-section">
                <h2 style="font-size:1.1rem; color:#0f172a; margin-bottom:15px;">02. Dossiê de Transformação (Antes vs Depois)</h2>
                ${(s.diagnosis.deep_audit || []).map(a => `
                    <div style="border:1px solid #e2e8f0; border-radius:10px; overflow:hidden; margin-bottom:15px;">
                        <div style="background:#f8fafc; padding:8px 15px; border-bottom:1px solid #e2e8f0; font-weight:800; font-size:0.7rem; text-transform:uppercase; color:#1e293b;">
                            FOCO: ${a.item}
                        </div>
                        <div style="display:grid; grid-template-columns:1fr 1fr; background:white;">
                            <div style="padding:12px; border-right:1px solid #e2e8f0;">
                                <p style="font-size:0.6rem; color:#ef4444; font-weight:800; margin-bottom:5px;">⚠️ SINALIZAÇÃO ATUAL</p>
                                <p style="font-size:0.7rem; color:#64748b; line-height:1.4;">${a.before}</p>
                            </div>
                            <div style="padding:12px; background:rgba(2, 132, 199, 0.02);">
                                <p style="font-size:0.6rem; color:#0284c7; font-weight:800; margin-bottom:5px;">🚀 OPORTUNIDADE ELITE</p>
                                <p style="font-size:0.7rem; color:#1e293b; line-height:1.4; font-weight:700;">${a.after}</p>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>

            <div style="page-break-before: always;"></div>

            <div class="report-header">
                <div>
                    <h1 style="margin:0; font-size:1.5rem; text-transform:uppercase; color:#0f172a;">Masterplan de Conteúdo: ${days} Dias</h1>
                    <p style="margin:0; font-size:0.75rem; color:#64748b;">Cronograma Tático de Execução Diária</p>
                </div>
            </div>

            <table style="width:100%; border-collapse: collapse; margin-top:20px; font-size:0.75rem;">
                <thead>
                    <tr style="background:#0f172a; color:white;">
                        <th style="padding:10px; text-align:left; width:60px;">DIA</th>
                        <th style="padding:10px; text-align:left; width:80px;">TIPO</th>
                        <th style="padding:10px; text-align:left; width:70px;">HORA</th>
                        <th style="padding:10px; text-align:left;">ESTRATÉGIA & HASHTAGS</th>
                    </tr>
                </thead>
                <tbody>
                    ${Array.from({length: days}).map((_, index) => {
                        const i = index + 1;
                        const pillars = s.strategy.pillars || ["Autoridade", "Desejo", "Objeção"];
                        const pillar = pillars[i % pillars.length].split(':')[0];
                        const themes = [
                            { type: "REELS", hour: "18:30" },
                            { type: "STORY", hour: "08:15" },
                            { type: "CARROSSEL", hour: "12:00" },
                            { type: "REELS", hour: "21:00" },
                            { type: "STORY", hour: "10:30" }
                        ];
                        const theme = themes[i % themes.length];
                        const hashtagsList = {
                            delivery: ["#foodporn", "#delivery", "#hamburger", "#gastronomia", "#fome"],
                            saude_estetica: ["#estetica", "#beleza", "#autoestima", "#skincare", "#saude"],
                            energia_solar: ["#energiasolar", "#sustentabilidade", "#economia", "#engenharia", "#solar"],
                            advocacia: ["#direitocivil", "#advocacia", "#justiça", "#lei", "#juridico"],
                            imobiliaria: ["#imoveis", "#corretor", "#casa", "#luxo", "#vendas"],
                            geral: ["#marketing", "#negocios", "#vendas", "#crescimento", "#performance"]
                        }[nicho] || ["#marketing", "#business"];
                        
                        const dayHashtags = hashtagsList.sort(() => 0.5 - Math.random()).slice(0, 3).join(' ');

                        return `
                            <tr style="border-bottom:1px solid #e2e8f0; ${i % 2 === 0 ? 'background:#f8fafc;' : ''}">
                                <td style="padding:8px; font-weight:800; color:#475569;">${i}</td>
                                <td style="padding:8px;"><span style="background:white; border:1px solid #cbd5e1; padding:2px 6px; border-radius:4px; font-size:0.6rem; font-weight:800;">${theme.type}</span></td>
                                <td style="padding:8px; font-family:monospace; color:#0284c7;">${theme.hour}</td>
                                <td style="padding:8px;">
                                    <div style="font-weight:700; color:#1e293b;">${pillar}: Estratégia de ${nicho.toUpperCase()}</div>
                                    <div style="font-size:0.65rem; color:#64748b; margin-top:2px;">${dayHashtags}</div>
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>

            <div style="margin-top:30px; border-top:1px solid #e2e8f0; padding-top:10px; text-align:center;">
                <p style="font-size:0.6rem; color:#94a3b8;">Documento Confidencial - Direcionamento de Marketing Meta Robo OS</p>
            </div>
        `;

        window.print();
    }

    generatePlanner() {
        this.renderModule('planner');
        document.getElementById('ai-feedback').innerText = "Calendário tático de 30 dias gerado. Equilibrando os 3 Pilares de Autoridade para aquecer o perfil antes do tráfego.";
    }

    buildPrompt() {
        const idea = document.getElementById('creative-idea').value;
        if(!idea) return;
        const b = BenchmarkDB[this.state.config.nicho];
        const prompt = `-- Prompt Elite Andromeda --\n\n🎯 OBJETIVO: Conversão\n📸 ESTÉTICA: ${b.profile.vibe}\n💡 CONCEITO: ${idea}\n🚀 MJ INSTRUCTION: "Cinema 4D photorealistic, 8k, bokeh, professional lighting, centered, focusing on ${idea}, high contrast, luxury color palette."`;
        
        document.getElementById('creative-result').style.display = 'block';
        document.getElementById('final-prompt').innerText = prompt;
    }

    runAdQualifier() {
        const text = document.getElementById('ad-text').value;
        if(!text) return;
        
        let score = 50;
        let checks = [];
        
        if(text.length > 50) { score += 15; checks.push("Densidade de Copy Aceitável."); }
        if(text.toLowerCase().includes('clique') || text.toLowerCase().includes('saiba mais')) { score += 15; checks.push("CTA explícita detectada."); }
        if(text.includes('?')) { score += 10; checks.push("Hook de Interrogação Presente."); }
        if(text.toLowerCase().includes('grátis') || text.toLowerCase().includes('oferta')) { score += 10; checks.push("Uso de gatilho mental."); }

        const qRes = document.getElementById('qualifier-results');
        const qScore = document.getElementById('ad-score-val');
        const qVer = document.getElementById('ad-veredito');
        const qCheck = document.getElementById('q-checklist');

        qRes.style.display = 'block';
        qScore.innerText = score + "%";
        qVer.innerText = score >= 80 ? "QUALIFICAÇÃO: ALTA PERFORMANCE" : "QUALIFICAÇÃO: PRECISA DE REVISÃO";
        qVer.style.color = score >= 80 ? 'var(--accent-cyan)' : '#ff007a';
        
        qCheck.innerHTML = checks.map(c => `<div style="margin-bottom:8px;"><i data-lucide="check" style="width:14px; margin-right:5px; vertical-align:middle; color:var(--accent-cyan);"></i> ${c}</div>`).join('');
        lucide.createIcons();
    }

    init() {
        window.addEventListener('DOMContentLoaded', () => {
            this.updateAIStatus();
            lucide.createIcons();
        });
    }
}

const engine = new AgencyEngine();

function switchModule(id) {
    engine.renderModule(id);
}
