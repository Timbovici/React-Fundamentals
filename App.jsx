import { useState } from 'react';
import { RecipeListPage } from './pages/RecipeListPage';
import { RecipePage } from './pages/RecipePage';

export const App = () => {
  const [selectedItem, setSelectedItem] = useState();
  const [isDark, setIsDark] = useState(false);

  //Fix 1: De functie netjes buiten de 'return' aanmaken
  const toggleDark = () => setIsDark((prev) => !prev);

  //Fix 2: De 'ternary operator' ipv if-statement
  return selectedItem ? (
    <RecipePage 
      item={selectedItem} 
      clickFn={setSelectedItem} 
      isDark={isDark} 
      toggleDark={toggleDark} 
    />
  ) : (
    <RecipeListPage 
      clickFn={setSelectedItem} 
      isDark={isDark} 
      toggleDark={toggleDark} 
    />
  );
};