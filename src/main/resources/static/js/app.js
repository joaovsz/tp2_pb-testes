document.addEventListener('DOMContentLoaded', function() {
    const alertSuccess = document.getElementById('msg-sucesso');
    const alertError = document.getElementById('msg-erro');

    if (alertSuccess) {
        setTimeout(() => {
            alertSuccess.style.opacity = '0';
            setTimeout(() => alertSuccess.remove(), 300);
        }, 5000);
    }

    if (alertError) {
        setTimeout(() => {
            alertError.style.opacity = '0';
            setTimeout(() => alertError.remove(), 300);
        }, 5000);
    }

    const form = document.getElementById('form-produto');
    if (form) {
        form.addEventListener('submit', function(e) {
            const nome = document.getElementById('nome').value.trim();
            const descricao = document.getElementById('descricao').value.trim();
            const preco = parseFloat(document.getElementById('preco').value);
            const quantidade = parseInt(document.getElementById('quantidade').value);

            if (nome.length < 3 || nome.length > 100) {
                e.preventDefault();
                alert('Nome deve ter entre 3 e 100 caracteres');
                return;
            }

            if (descricao.length < 10 || descricao.length > 500) {
                e.preventDefault();
                alert('Descrição deve ter entre 10 e 500 caracteres');
                return;
            }

            if (isNaN(preco) || preco <= 0) {
                e.preventDefault();
                alert('Preço deve ser maior que zero');
                return;
            }

            if (isNaN(quantidade) || quantidade < 0) {
                e.preventDefault();
                alert('Quantidade não pode ser negativa');
                return;
            }
        });
    }
});
