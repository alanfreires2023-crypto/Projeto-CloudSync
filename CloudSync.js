// ==========================================
// CLOUDSYNC - SCRIPT PRINCIPAL & INTERATIVIDADE
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. INICIALIZAÇÃO DE COMPONENTES BOOTSTRAP (Tooltips e Toasts se houver)
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));

    // 2. SISTEMA DE NOTIFICAÇÃO FLUTUANTE (TOAST MODERNO)
    // Cria o container de toasts na tela dinamicamente se não existir
    if (!document.getElementById('toast-container')) {
        const toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
        toastContainer.style.zIndex = '1080';
        document.body.appendChild(toastContainer);
    }

    function mostrarToast(mensagem, tipo = 'success') {
        const toastContainer = document.getElementById('toast-container');
        const bgCor = tipo === 'success' ? 'bg-info text-dark' : 'bg-danger text-white';
        const icone = tipo === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation';

        const toastEl = document.createElement('div');
        toastEl.className = `toast align-items-center ${bgCor} border-0 shadow-lg mb-2`;
        toastEl.setAttribute('role', 'alert');
        toastEl.setAttribute('aria-live', 'assertive');
        toastEl.setAttribute('aria-atomic', 'true');

        toastEl.innerHTML = `
            <div class="d-flex">
                <div class="toast-body fw-semibold fs-6">
                    <i class="fa-solid ${icone} me-2"></i> ${mensagem}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
        `;

        toastContainer.appendChild(toastEl);
        const bsToast = new bootstrap.Toast(toastEl, { delay: 3500 });
        bsToast.show();

        // Remove o elemento do DOM depois que some para não acumular lixo
        toastEl.addEventListener('hidden.bs.toast', () => {
            toastEl.remove();
        });
    }

    // 3. CAPTURAR CLIQUES EM BOTÕES DE AÇÃO (Planos, Download, Contato)
    const botoesAcao = document.querySelectorAll('.btn-primary, .btn-outline-light, button[type="submit"]');
    
    botoesAcao.forEach(botao => {
        botao.addEventListener('click', (e) => {
            // Se for botão dentro de um formulário de contato, tratamos diferente
            if (botao.type === 'submit') {
                e.preventDefault();
                mostrarToast('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
                // Limpa o formulário se houver
                const form = botao.closest('form');
                if (form) form.reset();
                return;
            }

            // Para botões de planos ou downloads gerais
            const textoBotao = botao.textContent.trim();
            if (textoBotao.includes('Plano') || textoBotao.includes('Começar') || textoBotao.includes('Assinar')) {
                mostrarToast(`Redirecionando para o ambiente seguro de assinatura...`, 'success');
            } else if (textoBotao.includes('Download') || textoBotao.includes('Baixar')) {
                mostrarToast('O download do CloudSync foi iniciado!', 'success');
            }
        });
    });

    // 4. BOTÃO "VOLTAR AO TOPO" DINÂMICO
    // Cria o botão via JS para não precisar mexer no HTML estrutural
    const btnTopo = document.createElement('button');
    btnTopo.id = 'btnVoltarTopo';
    btnTopo.className = 'btn btn-info position-fixed bottom-0 end-0 m-4 shadow-lg rounded-circle d-none align-items-center justify-content-center';
    btnTopo.style.width = '45px';
    btnTopo.style.height = '45px';
    btnTopo.style.zIndex = '1070';
    btnTopo.innerHTML = '<i class="fa-solid fa-arrow-up text-dark fw-bold"></i>';
    document.body.appendChild(btnTopo);

    // Mostra ou esconde o botão dependendo da rolagem da página
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            btnTopo.classList.remove('d-none');
            btnTopo.classList.add('d-flex');
        } else {
            btnTopo.classList.add('d-none');
            btnTopo.classList.remove('d-flex');
        }
    });

    // Ação de rolar suavemente para o topo ao clicar
    btnTopo.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

});