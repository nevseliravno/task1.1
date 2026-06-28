let bonusBalance = 500;
let purchasesPerMonth = 2;
let standardPercentage = 10;
let higherPercentage = 20;
let loyaltyBonus = 5;
let accruedPercentage = standardPercentage;

if(bonusBalance > 5000){
    accruedPercentage = higherPercentage;
};

if(purchasesPerMonth > 1){
    accruedPercentage += loyaltyBonus;
};


// if(bonusBalance > 5000 && purchasesPerMonth > 1){
//     accruedPercentage = higherPercentage + loyaltyBonus;
// }else if(bonusBalance > 5000){
//     accruedPercentage = higherPercentage;
// }else if(purchasesPerMonth > 1){
//     accruedPercentage = standardPercentage + loyaltyBonus;
// }else{
//     accruedPercentage = standardPercentage;
// }

console.log(`Процент от покупки: ${accruedPercentage}`);