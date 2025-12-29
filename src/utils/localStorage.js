const LOCAL_STORAGE_PREFIX = 'myApp_';

export const setItem = (key, value) => {
    try {
        const serializedValue = JSON.stringify(value);
        localStorage.setItem(LOCAL_STORAGE_PREFIX + key, serializedValue);
    } catch (error) {
        console.error('Error setting item in localStorage', error);
    }
};

export const getItem = (key) => {
    try {
        const serializedValue = localStorage.getItem(LOCAL_STORAGE_PREFIX + key);
        return serializedValue ? JSON.parse(serializedValue) : null;
    } catch (error) {
        console.error('Error getting item from localStorage', error);
        return null;
    }
};

export const updateItem = (id, value) => {
    try {
        const products = getItem('products');
        if (!products) return;

        const updatedProducts = products.map(product =>
            product.id === id ? { ...product, ...value } : product
        );
        setItem('products', updatedProducts);
        return updatedProducts;
    } catch (error) {
        console.error('Error updating item in localStorage', error);
    }
};



