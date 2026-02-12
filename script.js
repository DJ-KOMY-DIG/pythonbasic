// 2026/01 Daisuke Komori

'use strict';

const jupyter = document.getElementById("jupyter");
const receivenotes = document.getElementById('receivenotes');
const flowchart = document.getElementById('flowchart');

jupyter.addEventListener('click', (e) => {
    console.log('Jupyter link clicked');
    e.preventDefault();
    // 新しいウィンドウで開く
    window.open('https://jupyter.org/try-jupyter/notebooks/?path=notebooks/Intro.ipynb', 'jupyter', 'width=1300, height=1080, noopener');
    return false;
});

receivenotes.addEventListener('click', (e) => {
    e.preventDefault();
    window.open('https://dj-komy-dig.github.io/sendnotes/receive.html', 'ReceiveNotes','width=1500, height=1080, noopener');
    return false;
});

flowchart.addEventListener('click', (e) => {
    e.preventDefault();
    window.open('https://dj-komy-dig.github.io/flowchart/', 'Flowchart Editor','width=1500, height=1080, noopener');
    return false;
});


