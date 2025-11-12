async function init() {
    try {
        const { ProductList } = await import('productList/ProductList'); // remoteName/componentName

        const { ShoppingCart} = await import('shoppingCart/ShoppingCart'); 

        console.log('✅ All micro frontends loaded and ready!');   

    } catch (error) {
        console.error('Error initializing micro frontends:', error);
    }
}

init();