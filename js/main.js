document.addEventListener('DOMContentLoaded', () => {
    // 1. Funcionalidad de mostrar/ocultar contraseña
    const togglePasswordIcons = document.querySelectorAll('.icon-right');
    togglePasswordIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            const passwordInput = this.previousElementSibling;
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                this.style.opacity = '0.5';
            } else {
                passwordInput.type = 'password';
                this.style.opacity = '1';
            }
        });
    });

    // 2. Lógica de Registro (register.html)
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const username = document.getElementById('reg-username').value;
            const email = document.getElementById('reg-email').value;
            const phone = document.getElementById('reg-phone').value;
            const password = document.getElementById('reg-password').value;

            try {
                // Usamos el cliente global seguro
                const { data, error } = await window.supabaseClient.auth.signUp({
                    email: email,
                    password: password,
                    options: {
                        data: {
                            username: username,
                            phone: phone
                        }
                    }
                });

                if (error) throw error;

                alert('¡Registro exitoso! Ya puedes iniciar sesión.');
                window.location.href = '../index.html';

            } catch (error) {
                console.error('Error en el registro:', error.message);
                alert('Hubo un error al registrarse: ' + error.message);
            }
        });
    }

    // 3. Lógica de Login (index.html)
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const identifier = document.getElementById('login-identifier').value;
            const password = document.getElementById('login-password').value;

            try {
                // Usamos el cliente global seguro
                const { data, error } = await window.supabaseClient.auth.signInWithPassword({
                    email: identifier,
                    password: password,
                });

                if (error) throw error;

                alert('¡Inicio de sesión exitoso!');
                // window.location.href = 'pages/select-meal.html'; // Descomenta cuando crees la siguiente pantalla

            } catch (error) {
                console.error('Error en el login:', error.message);
                alert('Credenciales incorrectas o usuario no encontrado.');
            }
        });
    }
});