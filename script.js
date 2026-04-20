function showPage(id) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(p => p.classList.remove('active'));
    
    const target = document.getElementById(id);
    if (target) {
        target.classList.add('active');
    }
}

function goToLanguages() {
    const name = document.getElementById('userName').value;
    if (name.trim() === "") {
        alert("Enter your name first! 🐾");
    } else {
        showPage('p-lang');
    }
}

function selectChip(el) {
    el.parentElement.querySelectorAll('span').forEach(s => s.classList.remove('selected'));
    el.classList.add('selected');
}

function selectHeart(el) {
    el.parentElement.querySelectorAll('span').forEach(s => s.classList.remove('selected'));
    el.classList.add('selected');
}

function toggleLang(el) {
    el.classList.toggle('active');
    const heart = el.querySelector('.heart');
    heart.innerHTML = el.classList.contains('active') ? "💜" : "♡";
}

