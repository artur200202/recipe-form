const Validate = (Recipe, IngList, event, setRecipe, initialRecipe, CreateIng, setIngList, imageURL) => {
    let count = 0; 
    let isInvalid = false; 

    const preventSubmit = (event) => {
        event.preventDefault(); 
        alert('Ensure all required fields are well filled')
    }    
 
    if (Recipe.title.length < 3 || 
        Recipe.title.length > 50 ||
        Recipe.Description.length < 10 || 
        Recipe.Description.length > 500 ||
        Recipe.Servings < 1 || 
        Recipe.Servings > 20) {
            isInvalid = true; 
    }

    IngList.forEach((ing) => {

        if(ing.name.length < 2 ||
           ing.name.length > 50 ||
           ing.quantity < 0.1 ||
           ing.quantity > 1000 
        ) {
            count++
        }
        
    })

    if (isInvalid || count > 0) {
         preventSubmit(event); 
         return null;
    } else {
        event.preventDefault(); 
        const Card = {
            Recipe: {...Recipe}, 
            IngList: [...IngList], 
            imageURL 
        }

        setRecipe(initialRecipe); 
        setIngList([CreateIng()]); 
        return Card
    }


}

export default Validate; 