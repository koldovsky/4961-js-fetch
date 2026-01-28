const stickers = [
    {
        id: 1,
        title: 'Baby Yoda',
        description: 'A cute and popular character from the Star Wars universe. This adorable green character has captured hearts across generations with his humble wisdom and endearing expressions. Perfect for Star Wars fans and collectors who want to bring a touch of the galaxy far, far away into their daily lives.',
        price: 10.99,
        image: 'img/baby-yoda.svg'
    },
    {
        id: 2,
        title: 'Banana',
        description: 'A fresh and delicious yellow banana fruit. Perfect for adding a tropical vibe to your collection with its vibrant yellow color and cheerful appeal. Great for fruit lovers and those who appreciate nature-inspired designs.',
        price: 5.99,
        image: 'img/banana.svg'
    },
    {
        id: 3,
        title: 'Girl',
        description: 'A charming and cute girl sticker that brings personality and warmth to any surface. This delightful design features expressive character traits and is perfect for personalizing your favorite items or gifting to friends.',
        price: 24.99,
        image: 'img/girl.svg'
    },
    {
        id: 4,
        title: 'Viking',
        description: 'A legendary warrior from the Viking age, featuring intricate Nordic-inspired design elements. This powerful and adventurous character sticker celebrates the spirit of exploration and courage, perfect for history enthusiasts and fans of mythical warriors.',
        price: 14.99,
        image: 'img/viking.svg'
    },
];

function renderProducts(products) {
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
                    Buy $${product.price}
                </button>
            </div>
        </article>            
            `);
    }
    document.querySelector('.products__list').innerHTML = productsHtml.join('');
}
renderProducts(stickers);