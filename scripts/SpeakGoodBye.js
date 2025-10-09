(function (window) {
    // Створюємо об'єкт byeSpeaker, до якого будемо додавати методи
    const byeSpeaker = {};
    // Ця змінна недоступна ззовні
    var speakWord = "Goodbye";
    // Метод speak, який буде доступний через об'єкт byeSpeaker
    byeSpeaker.speak = function (name) {
        console.log(speakWord + " " + name);
    };
    // Робимо об'єкт byeSpeaker доступним у глобальній області видимості
    // щоб головний скрипт міг його використовувати
    window.byeSpeaker = byeSpeaker;
})(window);