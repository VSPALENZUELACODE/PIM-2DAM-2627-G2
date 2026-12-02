(async function initAjustes() {
    const usernameInput = document.getElementById('username-input');
    const emailInput = document.getElementById('email-input');
    const saveBtn = document.getElementById('save-settings-btn');
    const resetPasswordBtn = document.getElementById('reset-password-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const altLogoutBtn = document.getElementById('sidebar-alt-logout');
    const planBadge = document.getElementById('current-plan-badge');
    const planButtons = Array.from(document.querySelectorAll('.plan-option'));
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const directRecipesToggle = document.getElementById('direct-recipes-toggle');
    const languageSelect = document.getElementById('language-select');
    const analyticsToggle = document.getElementById('analytics-toggle');
    const exportDataBtn = document.getElementById('export-data-btn');
    const deleteAccountBtn = document.getElementById('delete-account-btn');
    const statusMessage = document.getElementById('status-message');

    let selectedPlan = (localStorage.getItem('kukin_plan') || 'free').toLowerCase();
    let currentUser = null;

    function showStatus(msg, isError = false) {
        statusMessage.textContent = msg;
        statusMessage.classList.toggle('error', isError);
    }

    function applyPlanUI(plan) {
        selectedPlan = plan;
        const formatted = plan.charAt(0).toUpperCase() + plan.slice(1);
        if (planBadge) {
            planBadge.textContent = formatted;
            planBadge.className = `plan-badge ${plan}`;
        }
        planButtons.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.plan === plan);
        });
    }

    usernameInput.value = localStorage.getItem('kukin_username') || '';
    darkModeToggle.checked = localStorage.getItem('kukin_dark_mode') === 'true';
    directRecipesToggle.checked = localStorage.getItem('kukin_direct_recipes') !== 'false';
    languageSelect.value = localStorage.getItem('kukin_language') || 'es';
    analyticsToggle.checked = localStorage.getItem('kukin_analytics') !== 'false';
    applyPlanUI(selectedPlan);

    try {
        if (window.supabaseClient) {
            const { data: { user } } = await window.supabaseClient.auth.getUser();
            if (user) {
                currentUser = user;
                emailInput.value = user.email || '';
                if (!usernameInput.value && user.user_metadata?.username) {
                    usernameInput.value = user.user_metadata.username;
                }
            }
        }
    } catch (_) {
    }

    planButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            applyPlanUI(btn.dataset.plan);
        });
    });

    saveBtn.addEventListener('click', async () => {
        const username = usernameInput.value.trim();
        localStorage.setItem('kukin_username', username);
        localStorage.setItem('kukin_plan', selectedPlan);
        localStorage.setItem('kukin_dark_mode', String(darkModeToggle.checked));
        localStorage.setItem('kukin_direct_recipes', String(directRecipesToggle.checked));
        localStorage.setItem('kukin_language', languageSelect.value);
        localStorage.setItem('kukin_analytics', String(analyticsToggle.checked));

        try {
            if (window.supabaseClient && currentUser) {
                await window.supabaseClient.auth.updateUser({
                    data: {
                        username: username,
                        plan: selectedPlan
                    }
                });
            }
        } catch (_) {
        }

        showStatus('Ajustes guardados correctamente.');
    });

    resetPasswordBtn.addEventListener('click', async () => {
        const targetEmail = currentUser?.email || emailInput.value.trim();
        if (!targetEmail || !window.supabaseClient) {
            showStatus('Inicia sesión con tu correo para enviar el enlace de cambio de contraseña.', true);
            return;
        }
        const { error } = await window.supabaseClient.auth.resetPasswordForEmail(targetEmail);
        if (error) {
            showStatus(`No se pudo enviar el enlace: ${error.message}`, true);
        } else {
            showStatus(`Se ha enviado un correo a ${targetEmail} para restablecer tu contraseña.`);
        }
    });

    exportDataBtn.addEventListener('click', () => {
        const payload = {
            username: localStorage.getItem('kukin_username') || '',
            email: emailInput.value || '',
            plan: localStorage.getItem('kukin_plan') || 'free',
            fridge_items: JSON.parse(localStorage.getItem('kukin_fridge_items') || '[]'),
            exported_at: new Date().toISOString()
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'kukin-mis-datos.json';
        link.click();
        URL.revokeObjectURL(url);
        showStatus('Copia de tus datos descargada en formato JSON.');
    });

    deleteAccountBtn.addEventListener('click', async () => {
        const confirmed = confirm('¿Seguro que quieres borrar tus datos locales y cerrar sesión en KUKIN?');
        if (!confirmed) return;

        localStorage.removeItem('kukin_username');
        localStorage.removeItem('kukin_plan');
        localStorage.removeItem('kukin_fridge_items');
        localStorage.removeItem('kukin_onboarding_completed');

        if (window.supabaseClient) {
            await window.supabaseClient.auth.signOut();
        }
        window.location.href = '../index.html';
    });

    async function handleLogout() {
        if (window.supabaseClient) {
            await window.supabaseClient.auth.signOut();
        }
        window.location.href = '../index.html';
    }

    if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
    if (altLogoutBtn) altLogoutBtn.addEventListener('click', handleLogout);
})();