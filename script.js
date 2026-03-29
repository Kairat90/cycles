// function calculateDeposit(amount, percent, years) {
//     let totalAmount = amount;
//     for (let i = 0; i < years; i++) {
//         // totalAmount += totalAmount * percent / 100;
//         totalAmount = totalAmount + (totalAmount * (percent / 100));
//     }
//     return totalAmount;
// }
// console.log(calculateDeposit(1000, 5, 3));

const secretNumber = 7;

while (true) {
    let input = prompt('Угадай число от 1 до 10. Для выхода напиши "выход"');
    if (input === null || input.toLowerCase() === 'выход') {
        alert('Игра окончена');
        break;
    }
    const userNumber = Number(input);
    if (userNumber === secretNumber) {
        alert('Поздравляю! Вы угадали!');
        break;
    } else {
        alert('Не угадал, попробуй еще раз!');
    }
}