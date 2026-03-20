const tg = window.Telegram.WebApp;
tg.expand();

function changeTab(tab) {
    const title = document.getElementById('page-title');
    const body = document.getElementById('page-body');
    const buttons = document.querySelectorAll('.nav-btn');

    buttons.forEach(btn => btn.classList.remove('active'));

    if (tab === 'profile') {
        title.innerText = "Ваш профиль";
        body.innerHTML = `<p>Привет, ${tg.initDataUnsafe.user?.first_name || 'Игрок'}!</p>`;
        buttons[0].classList.add('active');
    } else if (tab === 'games') {
        title.innerText = "Игры";
        body.innerHTML = "<p>Здесь будут джойстики и игры.</p>";
        buttons[1].classList.add('active');
    } else if (tab === 'shop') {
        title.innerText = "Магазин";
        body.innerHTML = "<p>Тут можно купить скины.</p>";
        buttons[2].classList.add('active');
    }
}

// По умолчанию открываем профиль
changeTab('profile');
