const formLogin = document.getElementById('form-login');

if (formLogin) {
    formLogin.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const senha = document.getElementById('senha').value;

        // Regra solicitada
        if (email === 'batatinha@gmail.com' && senha === '12345') {
            alert('Login realizado com sucesso!');
            window.location.href = 'index.html';
        } else {
            alert('E-mail ou senha incorretos!');
        }
    });
}