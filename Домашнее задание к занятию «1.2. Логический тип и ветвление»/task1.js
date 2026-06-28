let userName = 'Vova';
let bonusBalance = 1190;
let label = '';

if(userName === 'admin'){
    label = 'Администратор';
} else if(!userName){
    label = 'Гость';
} else if(bonusBalance > 5000){
    label = 'Вип-клиент';
} else if(bonusBalance > 1000){
    label = 'Постоянный покупатель';
};

console.log(label);