 const cars = [
   {
	    brand: "Audi",
        year: 1999,
        price: 12222
    },
    {
        brand: "Nissan",
        year: 2003,
        price: 24222
    }
  ];
                                                                                                                                                                                                                            
const transform = (cars, idProp) => { 
	return Object.fromEntries(cars.map((c) => {
	    const {[idProp]: id, ...props} = c;
	    return [id, props];
	}))
};
                                                                                                                         
const transformedCars = transform(cars, "brand");          
                      
console.log("transformedCars", transformedCars);