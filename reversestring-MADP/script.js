const textInput = document.getElementById('textInput');
const reverseBtn = document.getElementById('reverseBtn');
const result = document.getElementById('result');
const copyBtn = document.getElementById('copyBtn');

// Función para invertir el string
function reverseString(str) {
    return str.split('').reverse().join('');
}

// Evento del botón Reverse
reverseBtn.addEventListener('click', () => {

    const originalText = textInput.value;

    if (!originalText.trim()) {
        result.textContent = 'Please enter a text';
        return;
    }

    const reversed = reverseString(originalText);

    result.textContent = reversed;
});

// Evento del botón Copy
copyBtn.addEventListener('click', async () => {

    const textToCopy = result.textContent;

    if (!textToCopy) return;

    try {
        await navigator.clipboard.writeText(textToCopy);

        copyBtn.textContent = 'Copied ✅';

        setTimeout(() => {
            copyBtn.textContent = 'Copy 📋';
        }, 1500);

    } catch (error) {
        console.error('Error copying text:', error);
    }
});