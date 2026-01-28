// fetch('api/products.json')
//   .then( response => response.json() )
//   .then( stickers => renderProducts(stickers) );

const response = await fetch('api/products.json');
const stickers = await response.json();
renderProducts(stickers);

function renderProducts(products, rate = 1, currency = 'USD') {
    const productsHtml = [];
    for (const product of products) {
        productsHtml.push(`
        <article class="products__item">
            <img class="products__image" src="${product.image}" alt="${product.title}">
            <h3 class="products__name">${product.title}</h3>
            <p class="products__description">${product.description}
            </p>
            <div class="products__actions">
                <button class="products__button products__button--info button button-card">
                    Info
                </button>
                <button class="products__button products__button--buy button button-card">
                    Buy ${currency} ${(product.price * rate).toFixed(2)}
                </button>
            </div>
        </article>            
            `);
    }
    document.querySelector('.products__list').innerHTML = productsHtml.join('');
}


document.querySelector('.products__currency').addEventListener('click', changeCurrency);

let currencies;
async function changeCurrency() {
    if (!currencies) {
        const response = await fetch('https://open.exchangerate-api.com/v6/latest');
        currencies = await response.json();
    }
    const userSelectedCurrency = document.querySelector('.products__currency').value;
    const rate = currencies.rates[userSelectedCurrency];
    renderProducts(stickers, rate, userSelectedCurrency);
}