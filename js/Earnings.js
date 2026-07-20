function setChartMode(btn, mode){
    document.querySelectorAll('.chart-toggle-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const monthly = {
        line: "40,213 152,183 264,166 376,120 488,80 600,196",
        area: "40,213 152,183 264,166 376,120 488,80 600,196 600,227 40,227",
        dots: [[40,213],[152,183],[264,166],[376,120],[488,80],[600,196]]
    };
    const cumulative = {
        line: "40,222 152,205 264,178 376,132 488,68 600,15",
        area: "40,222 152,205 264,178 376,132 488,68 600,15 600,227 40,227",
        dots: [[40,222],[152,205],[264,178],[376,132],[488,68],[600,15]]
    };
    const data = mode === 'cumulative' ? cumulative : monthly;

    document.getElementById('lineChart').setAttribute('points', data.line);
    document.getElementById('areaFill').setAttribute('points', data.area);
    const dotsGroup = document.getElementById('chartDots');
    dotsGroup.innerHTML = data.dots.map((p,i) =>
        `<circle cx="${p[0]}" cy="${p[1]}" r="${i>=4?6:5}"/>`
    ).join('');
}

function copyDashLink(){
    const text = document.getElementById('dashRefLink').value;
    navigator.clipboard.writeText(text).then(() => {
        const label = document.getElementById('dashCopyLabel');
        const original = label.textContent;
        label.textContent = 'Copied!';
        setTimeout(() => { label.textContent = original; }, 1800);
    });
}