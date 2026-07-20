function copyDashLink(){
    const text = document.getElementById('dashRefLink').value;
    navigator.clipboard.writeText(text).then(() => {
        const label = document.getElementById('dashCopyLabel');
        const original = label.textContent;
        label.textContent = 'Copied!';
        setTimeout(() => { label.textContent = original; }, 1800);
    });
}