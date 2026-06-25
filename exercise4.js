const cars = [
	{
		brand: 'audi',
	    year: 2000
	},
	{
		brand: 'fiat',
	    year:2002
	}
];

const newCars4 = (array, function_filter) => { return Object.fromEntries(array.map(c => {
    if (function_filter === 'brand')
    {
        return [c.brand, c.year];
    }
    else
    {
        return [c.year, c.brand];
    }
})); };

const carsTransformed = newCars4(cars,"brand");

console.log('carsTransformed', carsTransformed);