const priceList = {
    apple: 12,
    orange: 32,
    pen: 22,
    notebook: 89,
    peach: 18
};

const finalBasket = ['apple', 'apple', 'orange', 'apple', 'orange', 'orange', 'apple', 'apple', 'orange'];

const calculateTotalWithOffers = (basket, prices) => {
    const itemCounts = basket.reduce((counts, item) => {
        counts[item] = (counts[item] || 0) + 1;
        return counts;
    }, {});

    let totalCost = 0;

    Object.entries(itemCounts).forEach(([item, quantity]) => {
        const pricePerUnit = prices[item] || 0;
        let billableQuantity = quantity;

        if (item === 'apple') {
            const freeApples = Math.floor(quantity / 2);
            billableQuantity = quantity - freeApples;
        } 
        else if (item === 'orange') {
            const freeOranges = Math.floor(quantity / 3);
            billableQuantity = quantity - freeOranges;
        }

        totalCost += billableQuantity * pricePerUnit;
    });

    return totalCost;
};

const finalPrice = calculateTotalWithOffers(finalBasket, priceList);
console.log(`Τελικό Κόστος Καλαθιού: ${(finalPrice / 100).toFixed(2)}$`);