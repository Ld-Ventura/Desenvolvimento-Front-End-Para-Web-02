

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('cadastroForm');
    const successMessage = document.getElementById('successMessage');

    if (form) {
        applyMasks();

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                form.style.display = 'none';
                successMessage.style.display = 'block';
                
                console.log('Formulário válido! Dados prontos para envio.');

                setTimeout(() => {
                    form.reset();
                    form.style.display = 'block';
                    successMessage.style.display = 'none';
                }, 5000);
            }
        });

        form.addEventListener('change', function(e) {
            validateField(e.target);
        });
    }
});

function applyMasks() {
    const cpfInput = document.getElementById('cpf');
    const telefoneInput = document.getElementById('telefone');
    const cepInput = document.getElementById('cep');

    if (cpfInput) {
        cpfInput.addEventListener('input', function() {
            this.value = maskCPF(this.value);
        });
    }

    if (telefoneInput) {
        telefoneInput.addEventListener('input', function() {
            this.value = maskTelefone(this.value);
        });
    }

    if (cepInput) {
        cepInput.addEventListener('input', function() {
            this.value = maskCEP(this.value);
        });
    }
}

function maskCPF(value) {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
        .slice(0, 14);
}

function maskTelefone(value) {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{4})(\d)/, '$1-$2')
        .slice(0, 15);
}

function maskCEP(value) {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{5})(\d)/, '$1-$2')
        .slice(0, 9);
}

function validateForm() {
    const form = document.getElementById('cadastroForm');
    const inputs = form.querySelectorAll('input, select, textarea');
    let isValid = true;

    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });

    return isValid;
}

function validateField(field) {
    const fieldName = field.name;
    const fieldValue = field.value.trim();
    let isValid = true;
    let errorMessage = '';

    if (field.hasAttribute('required') && !fieldValue) {
        isValid = false;
        errorMessage = 'Este campo é obrigatório';
    }

    if (isValid && fieldValue) {
        switch (fieldName) {
            case 'nomeCompleto':
                if (fieldValue.length < 3) {
                    isValid = false;
                    errorMessage = 'Nome deve ter no mínimo 3 caracteres';
                }
                break;

            case 'email':
                if (!isValidEmail(fieldValue)) {
                    isValid = false;
                    errorMessage = 'E-mail inválido';
                }
                break;

            case 'cpf':
                if (!isValidCPF(fieldValue)) {
                    isValid = false;
                    errorMessage = 'CPF inválido';
                }
                break;

            case 'telefone':
                if (!isValidTelefone(fieldValue)) {
                    isValid = false;
                    errorMessage = 'Telefone inválido';
                }
                break;

            case 'dataNascimento':
                if (!isValidDate(fieldValue)) {
                    isValid = false;
                    errorMessage = 'Data inválida ou você é menor de idade';
                }
                break;

            case 'cep':
                if (!isValidCEP(fieldValue)) {
                    isValid = false;
                    errorMessage = 'CEP inválido';
                }
                break;

            case 'endereco':
                if (fieldValue.length < 5) {
                    isValid = false;
                    errorMessage = 'Endereço deve ter no mínimo 5 caracteres';
                }
                break;

            case 'cidade':
                if (fieldValue.length < 2) {
                    isValid = false;
                    errorMessage = 'Cidade deve ter no mínimo 2 caracteres';
                }
                break;
        }
    }

    if (fieldName === 'participacao' || fieldName === 'termos' || fieldName === 'privacidade') {
        const checkboxes = document.querySelectorAll(`input[name="${fieldName}"]`);
        const isChecked = Array.from(checkboxes).some(cb => cb.checked);
        
        if (field.hasAttribute('required') && !isChecked) {
            isValid = false;
            errorMessage = 'Você deve selecionar esta opção';
        }
    }

    showFieldError(field, isValid, errorMessage);

    return isValid;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidCPF(cpf) {
    const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
    return cpfRegex.test(cpf);
}

function isValidTelefone(telefone) {
    const telefoneRegex = /^\(\d{2}\) \d{4,5}-\d{4}$/;
    return telefoneRegex.test(telefone);
}

function isValidCEP(cep) {
    const cepRegex = /^\d{5}-\d{3}$/;
    return cepRegex.test(cep);
}

function isValidDate(dateString) {
    const birthDate = new Date(dateString);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        return age - 1 >= 18;
    }

    return age >= 18;
}

function showFieldError(field, isValid, errorMessage) {
    const existingError = field.parentElement.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    if (!isValid) {
        field.classList.add('error');
        const errorDiv = document.createElement('small');
        errorDiv.className = 'error-message';
        errorDiv.textContent = errorMessage;
        errorDiv.style.color = '#e74c3c';
        errorDiv.style.display = 'block';
        errorDiv.style.marginTop = '0.25rem';
        field.parentElement.appendChild(errorDiv);
    } else {
        field.classList.remove('error');
    }
}

const style = document.createElement('style');
style.textContent = `
    input.error,
    select.error,
    textarea.error {
        border-color: #e74c3c !important;
        background-color: #fadbd8;
    }

    .error-message {
        color: #e74c3c;
        font-size: 0.85rem;
        margin-top: 0.25rem;
        display: block;
    }
`;
document.head.appendChild(style);

