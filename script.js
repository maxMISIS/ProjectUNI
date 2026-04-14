let cart = [];

const buttons = document.querySelectorAll('.add-btn');
const products = document.querySelectorAll('.product');
const filter = document.querySelector('#filter');
const cartList = document.querySelector('#cart-list');
const totalText = document.querySelector('#total');

const saveCart = () => {
    localStorage.setItem('cart', JSON.stringify(cart));
};

const totalPrice = () => {
    let total = 0;
    cart.forEach(item => total += item.price);
    return total;
};

const Cart = () => {
    cartList.innerHTML = '';

    cart.forEach((item, index) => {
        cartList.innerHTML += '<li>' + item.name + ' ' + item.price + ' руб. <button onclick="removeItem(' + index + ')">Удалить</button></li>';
    });

    totalText.textContent = 'Итого: ' + totalPrice() + ' руб.';
};

const removeItem = (index) => {
    cart.splice(index, 1);
    saveCart();
    Cart();
};

buttons.forEach(button => {
    button.addEventListener('click', () => {
        cart.push({
            name: button.dataset.name,
            price: Number(button.dataset.price)
        });
        saveCart();
        Cart();
    });
});

document.querySelector('#clear-btn').addEventListener('click', () => {
    cart = [];
    saveCart();
    Cart();
});

document.querySelector('#pay-btn').addEventListener('click', () => {
    if (cart.length == 0) {
        alert('Корзина пуста');
    }
    else {
        alert('Покупка прошла успешно');
        cart = [];
        saveCart();
        Cart();
    }
});

filter.addEventListener('change', () => {
    products.forEach(product => {
        if (filter.value == 'all' || product.dataset.category == filter.value) {
            product.style.display = 'block';
        }
        else {
            product.style.display = 'none';
        }
    });
});

const savedCart = localStorage.getItem('cart');

if (savedCart) {
    cart = JSON.parse(savedCart);
    Cart();
}
