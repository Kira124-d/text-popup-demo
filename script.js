// Функция для добавления эффекта "clicked" на кнопку
function addClickAnimation(btn) {
  btn.classList.add('clicked');
  setTimeout(() => btn.classList.remove('clicked'), 300);
}

// Простое окно
const openBtn = document.getElementById('openBtn');
openBtn.addEventListener('click', function(){
  addClickAnimation(openBtn); // анимация кнопки
  const w = window.open('', '_blank', 'width=480,height=320,menubar=no,toolbar=no');
  if(!w) { alert('Блокировщик всплывающих окон не позволяет открыть новое окно.'); return; }
  w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Текст</title></head><body style="font-family:Arial,Helvetica,sans-serif;padding:16px;"><h2>Привет!</h2><p>Это текст, открытый в новом окне через <code>window.open</code>.</p></body></html>');
  w.document.close();
});

// Стилизованное окно
const openStyledBtn = document.getElementById('openStyledBtn');
openStyledBtn.addEventListener('click', function(){
  addClickAnimation(openStyledBtn); // анимация кнопки
  const features = [
    'width=640,height=420',
    'left='+ (screen.width/2 - 320),
    'top='+ (screen.height/2 - 210),
    'resizable=yes',
    'scrollbars=yes'
  ].join(',');
  const w = window.open('', 'styledPopup', features);
  if(!w){ alert('Невозможно открыть окно — проверьте блокировщик.'); return; }
  const html = `
    <!doctype html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Стилизованный текст</title>
      <style>
        body{font-family:Inter, Arial, sans-serif; background:linear-gradient(180deg,#f8fafc,#e6f5ff); color:#102a43; padding:20px;}
        .container{max-width:560px;margin:0 auto}
        h1{margin-top:0}
        .em{color:#0ea5e9;font-weight:700}
        button{margin-top:12px;padding:8px 12px;border-radius:8px;border:0;background:#0ea5e9;color:white;cursor:pointer;transition:transform 0.2s ease;}
        button:active{transform:scale(0.95);}
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Динамически сгенерированный текст</h1>
        <p>Можно вставлять любую разметку, выполнить скрипты или показать динамическое содержимое. <span class="em">Пример:</span></p>
        <ul>
          <li>Текущая дата: <strong>${new Date().toLocaleString()}</strong></li>
          <li>URL: <strong>${location.href}</strong></li>
        </ul>
        <button onclick="window.close()">Закрыть окно</button>
      </div>
    </body>
    </html>
  `;
  w.document.open();
  w.document.write(html);
  w.document.close();
});
