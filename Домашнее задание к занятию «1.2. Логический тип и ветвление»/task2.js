let user = 'netologist';
let orderOwner = 'leo_tolstoy';
let editingPermit = '';

if(user === orderOwner || user === 'admin'){
    editingPermit = 'Редактирование разрешено';
}else{
    editingPermit = 'Заказ нельзя редактировать';
};

console.log(editingPermit);