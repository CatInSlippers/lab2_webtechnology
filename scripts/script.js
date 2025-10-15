import speakHello from './SpeakHello.js';
import speakGoodBye from './SpeakGoodBye.js';

{
    const names = ["Bill", "John", "Jen", "Jason", "Paul", "Frank", "Steven", "Larry", "Paula", "Laura", "Jim"];

    console.log("--- Результат першого завдання (фільтрація за першою літерою 'j') ---");
    for (const name of names) {
        if (name.charAt(0).toLowerCase() === 'j') {
            speakGoodBye(name)
        } else {
            speakHello(name);
        }
    }


    // --- ДОДАТКОВИЙ ФУНКЦІОНАЛ ---
    console.log("\n--- Результат другого завдання (додаткова фільтрація) ---");
    console.log("Анотація: Якщо 'відсоток влучань' (розрахований за кількістю літер 'j' та 'a' в імені відносно довжини імені) дорівнює 0, виклакаємо функцію 'Hello', інакше - 'Goodbye'.");
    for (const name of names) {
        // "Волейбольна" формула
        // Hitting Percentage = (Kills - Attack Errors) / Total Attack Attempts 
        // Kills = кількість 'j', Errors = кількість 'a'; Total Attack Attempts = кількість букв у імені.
        const hp = Math.abs([...name.toLowerCase()].filter(letter => letter === 'j').length - [...name.toLowerCase()].filter(letter => letter === 'a').length) / name.length;
        if (hp === 0) {
            console.log(hp);
            speakHello(name)
        } else {
            console.log(hp);
            speakGoodBye(name);
        }
    }
}

