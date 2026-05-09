const textInput = document.getElementById('textInput');
const result = document.getElementById('result');
const copyBtn = document.getElementById('copyBtn');

function reverseString(text) {
    return text.split('').reverse().join('');
}

textInput.addEventListener('input', (event) => {
    const originalText = event.target.value;
    result.textContent = reverseString(originalText);
});

copyBtn.addEventListener('click', async () => {
    const reversedText = result.textContent;

    if (!reversedText) return;

    try {
        await navigator.clipboard.writeText(reversedText);

        copyBtn.textContent = 'Copied ✅';

        setTimeout(() => {
            copyBtn.textContent = 'Copy 📋';
        }, 1500);
    } catch (error) {
        console.error('Error copying text:', error);
    }
});