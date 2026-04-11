const formRecuperar = document.getElementById('form-recuperar');

if (formRecuperar) {
    formRecuperar.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email-recup').value;
        const cpf = document.getElementById('cpf-recup').value;
        const novaSenha = document.getElementById('novaSenha').value;
        const confirmaSenha = document.getElementById('confirmaSenha').value;

        // 1. Validar e-mail e CPF
        if (email !== 'batatinha@gmail.com' || cpf !== '123.456.789-10') {
            alert('E-mail ou CPF não conferem com nossos registros!');
            return;
        }

        // 2. Validar senhas iguais
        if (novaSenha !== confirmaSenha) {
            alert('As senhas digitadas não são iguais!');
            return;
        }

        // 3. Validar se é a senha atual
        if (novaSenha === '12345') {
            alert('A nova senha não pode ser igual à senha atual (12345)!');
            return;
        }

        alert('Senha alterada com sucesso!');
        window.location.href = 'login.html';
    });
}