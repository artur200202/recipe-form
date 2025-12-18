import { useState, useRef } from 'react';
import Validate from '../utils/validation'; 
import './RecipeSubmissionForm.css'

const RecipeSubmissionForm = () => {
    const initialRecipe = {
        title: '', 
        Description: '', 
        Servings: '', 
        DifficultyLevel: '', 
        Category: '', 
        CuisineType: '', 
    }
    const CreateIng = () =>  ({
        name: '', 
        quantity: '', 
        unit: '', 
        id: Date.now(), 
        nameError: "The ingredient name must be between 2 and 50 characters", 
        quantityError: "The ingredient quantity must be between 0.1 and 1000"
        }); 

    const initialError = {
        RecipeTitle: '', 
        Description: '', 
        Servings: ''
    }    
    const DiffLvl = [ "Difficulty Level", "Easy", "Medium", "Hard" ]; 
    const Category = [ "Category", "Appetizer", "Main Course", "Dessert", "Side Dish", "Beverage" ]
    const CuisineType = [ "Cuisine Type", "American", "Italian", "Mexican", "Asian", "Mediterranean", "Other" ]; 
    const IngUnit = [ "unit", "cups", "tablespoons", "teaspoons", "ounces", "pounds", "grams", "pieces" ]
    const [ Recipe, setRecipe ] = useState(initialRecipe);
    const [ SuccessCards, setSuccessCards ] = useState([]);
    const [ imageURL, setImageURL ] = useState('');  
    const [ IngList, setIngList ] = useState([ CreateIng() ]);
    const [ error, setError ] = useState(initialError)


    const handleAddIng = () => {
        const newIng = CreateIng(); 
        setIngList([...IngList, newIng ])
    }

    const handleRemoveIng = (id) => {
        const updatedIng = IngList.filter((ing) => ing.id !== id)
        setIngList(updatedIng); 
    }

    const handleChangeIngName = (event, id) => {
        const Name = event.target.value; 
        const newList = IngList.map((ing) => 
            ing.id == id ? { ...ing, name: Name} : ing
        )
        setIngList(newList); 
        
    }

    const handleChangeIngQuantity = (event, id) => {
        const Quantity = event.target.value; 
        const newList = IngList.map((ing) => 
            ing.id == id ? { ...ing, quantity: Quantity } : ing
        )        
        setIngList(newList); 
   
    }

    const handleChangeIngUnit = (event, id) => {
        const newList = IngList.map((ing) => 
            ing.id == id ? { ...ing, unit: event.target.value} : ing
        )         
        setIngList(newList); 
    }

    const handleChangeRecipe = (event) => {
        const title = event.target.value; 
        setRecipe({...Recipe, title }); 
        title.length < 3 || title.length > 50 ? 
            setError( {...error, RecipeTitle: "The recipe title must be between 3 and 50 characters" }) : 
            setError({...error, RecipeTitle: ''})
    }

    const handleChangeDescription = (event) => {
        const Description = event.target.value; 
        setRecipe({...Recipe, Description }); 
        Description.length < 10 || Description.length > 500 ? 
        setError( {...error, Description: "Description should be between 10 and 500 characters"}) : 
        setError({...error, Description: ''})
    }

    const handleChangeServings = (event) => {
        const Servings = event.target.value; 
        setRecipe({...Recipe, Servings }); 
        Servings < 1 || Servings > 20 ? 
        setError( {...error, Servings: "Servings should be between 1 and 20" }) : 
        setError({...error, Servings: ''})    
    }

    const handleChangeDiffLvl = (event) => {
        setRecipe({...Recipe, DifficultyLevel: event.target.value})
        console.log(Recipe.DifficultyLevel)
    }

    const handleChangeCategory = (event) => {
        setRecipe({...Recipe, Category: event.target.value })
    }

    const handleChangeCuisine = (event) => {
        setRecipe({...Recipe, CuisineType: event.target.value})
    }

    const handleChangeImage = (event) => {
        const file = event.target.files[0]; 
        if (file) {
            const Url = URL.createObjectURL(file); 
            setImageURL(Url)
        }

    }

    const handleFormSubmit = (event) => {
        const Card =  Validate(Recipe, IngList, event, setRecipe, initialRecipe, CreateIng, setIngList, imageURL )
        Card ? setSuccessCards([...SuccessCards, Card ]): null;
    
    }
        
    return(
        <div id='reactRoot'>
            <h2 style={ { textAlign: "center" } }>Share your recipe with us</h2>
            <form id="form-container" onSubmit={handleFormSubmit}>
                <input
                    className="form-input recipeTitle"
                    value={Recipe.title}
                    onChange={handleChangeRecipe}
                    placeholder="Recipe title"
                    required></input>
                    { error.RecipeTitle ? (<div className="error">{error.RecipeTitle}</div>): null }

                <textarea
                    className="form-input recipeDescription"
                    value={Recipe.Description}
                    onChange={handleChangeDescription}
                    placeholder="Description"
                    required></textarea>
                    { error.Description ? (<div className="error">{error.Description}</div>): null }                    
                <input
                    className="form-input servings"
                    name="Servings"
                    value={Recipe.Servings}
                    onChange={handleChangeServings}
                    placeholder="servings"
                    required
                    type="number"></input>
                    { error.Servings ? (<div className="error">{error.Servings}</div>): null }
                <select
                    className="form-input diffLvl"
                    value={Recipe.DifficultyLevel}
                    name="Difficulty Level"
                    onChange={handleChangeDiffLvl}
                    required>
                    <option value="" disabled>{DiffLvl[0]}</option>
                    <option>{DiffLvl[1]}</option>
                    <option>{DiffLvl[2]}</option>
                    <option>{DiffLvl[3]}</option>
                </select>

                <select
                    className="form-input category"
                    name="Category"
                    value={Recipe.Category}
                    onChange={handleChangeCategory}
                    required>
                    <option value="" disabled>{Category[0]}</option>
                    <option>{Category[1]}</option>
                    <option>{Category[2]}</option> 
                    <option>{Category[3]}</option>
                    <option>{Category[4]}</option>    
                    <option>{Category[5]}</option>                                                             
                </select>

                <select
                    className="form-input cuisineType"
                    name="Cuisine Type"
                    value={Recipe.CuisineType}
                    onChange={handleChangeCuisine}
                    required>
                    <option value="" disabled>{CuisineType[0]}</option>
                    <option>{CuisineType[1]}</option>
                    <option>{CuisineType[2]}</option>
                    <option>{CuisineType[3]}</option>
                    <option>{CuisineType[4]}</option>
                    <option>{CuisineType[5]}</option>
                    <option>{CuisineType[6]}</option>                    
                </select>
                <p style={ { margin: "2px auto" } }>Ingredient(s): </p>
                <div id="ingredients">
                {IngList.map((ing) => 
                    (
                    <div key={ing.id} className="singleIng">
                        <input
                            className="form-input ingName"
                            name='name'
                            placeholder="name"
                            value={ing.name}
                            onChange={(event) => handleChangeIngName(event, ing.id)}
                            required></input>
                                               
                        <input
                            className="form-input ingQuantity"
                            name='name'
                            placeholder="quantity"
                            value={ing.quantity}
                            onChange={(event) => handleChangeIngQuantity(event, ing.id)}
                            type="number"
                            required></input>
                                               
                        <select
                            className="form-input ingUnit"
                            name='unit'
                            value={ing.unit}
                            onChange={(event) => handleChangeIngUnit(event, ing.id)}
                            required>
                            <option value='' disabled>{IngUnit[0]}</option>
                            <option>{IngUnit[1]}</option>
                            <option>{IngUnit[2]}</option>
                            <option>{IngUnit[3]}</option>
                            <option>{IngUnit[4]}</option>
                            <option>{IngUnit[5]}</option>
                            <option>{IngUnit[6]}</option>
                        </select>

                        <button
                            id="removeIng"
                            onClick={() => handleRemoveIng(ing.id)}>Remove</button>
                     { ing.name.length < 3 || ing.name.length > 50 ? 
                      ing.name !== '' ? (<p className="error">{ing.nameError}</p>): null: null}
                     { ing.quantity < 0.1 || ing.quantity > 1000 ? 
                      ing.quantity !== '' ? (<p className="error">{ing.quantityError}</p>): null: null}
                    </div>
                    
                    )
                    
                )}  
                </div>
                <button
                    id="addNewIng"
                    onClick={handleAddIng}>Add new ingredient</button> 

                <input
                    type='file'
                    id="imgInput"
                    onChange={handleChangeImage}></input>   
                <div id="ingredientList">
                {SuccessCards.map((SuccessCard) => (
                    <div className="SuccessCard" key={SuccessCard.imageURL}>
                        <img src={SuccessCard?.imageURL} alt='Preview' id="recipeImage"></img>
                        <ul className="recipeList">
                            <li><span><strong>Recipe Title:</strong>&nbsp;{SuccessCard?.Recipe.title}</span></li>
                            <li><span><strong>Recipe Description:</strong>&nbsp;{SuccessCard?.Recipe.Description}</span></li>
                            <li><span><strong>Servings:</strong>&nbsp;{SuccessCard?.Recipe.Servings}</span></li>
                            <li><span><strong>Difficulty Level:</strong>&nbsp;{SuccessCard?.Recipe.DifficultyLevel}</span></li>
                            <li><span><strong>Category:</strong>&nbsp;{SuccessCard?.Recipe.Category}</span></li>
                            <li><span><strong>Cuisine Type:</strong>&nbsp;{SuccessCard?.Recipe.CuisineType}</span></li>
                            {SuccessCard?.IngList.map((ing, index)=> (
                                
                                <li key={ing?.id}>
                                    <span><strong>ingredient&nbsp;{index + 1}:&nbsp;</strong></span>
                                    <span>{ing?.quantity}</span>                                    
                                    <span>{ing?.unit}(s) of </span>
                                    <span>{ing?.name}</span>


                                </li>
                                
                            )
                                
                            )}
                        </ul>

                    </div>))}
                    </div>
                
                <button
                    id="submitRecipe"
                    type='submit'>Submit Recipe</button>
            </form>

        </div>
    )
}

export default RecipeSubmissionForm  

