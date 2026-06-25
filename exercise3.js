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

const newCars3 =  cars.map((c) => {return {[c.brand]: c.year}});

console.log("newCars3",  newCars3); 