import { useState } from 'react';
import { RecipeListPage } from './pages/RecipeListPage';
import { RecipePage } from './pages/RecipePage';

export const App = () => {
  const [selectedItem, setSelectedItem] = useState();
  const [isDark, setIsDark] = useState(false); // Onze veilige Dark Mode schakelaar

  if (selectedItem) {
    return (
      <RecipePage 
        item={selectedItem} 
        clickFn={setSelectedItem} 
        isDark={isDark} 
        toggleDark={() => setIsDark(!isDark)} 
      />
    );
  }

  return (
    <RecipeListPage 
      clickFn={setSelectedItem} 
      isDark={isDark} 
      toggleDark={() => setIsDark(!isDark)} 
    />
  );
};