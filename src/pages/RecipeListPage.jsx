import { useState } from 'react';
import { Center, Heading, SimpleGrid, Box, Image, Text, Input, Badge, Stack, Button } from '@chakra-ui/react';
import { data } from '../utils/data';

export const RecipeListPage = ({ clickFn, isDark, toggleDark }) => {
  const [searchQuery, setSearchQuery] = useState("");

  const matchedRecipes = data.hits.filter((hit) => {
    const matchName = hit.recipe.label.toLowerCase().includes(searchQuery.toLowerCase());
    const matchHealthLabel = hit.recipe.healthLabels.some((label) => 
      label.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return matchName || matchHealthLabel;
  });

  return (
    // FIX: justifyContent="flex-start" zorgt dat de zoekbalk altijd netjes bovenaan blijft!
    <Center flexDir="column" justifyContent="flex-start" bg={isDark ? "gray.800" : "gray.100"} minH="100vh" p={8}>
      
      <Button onClick={toggleDark} mb={4} alignSelf={{ base: "center", md: "flex-end" }}>
        Switch to {isDark ? 'Light' : 'Dark'} Mode
      </Button>

      <Heading mb={4} color={isDark ? "white" : "black"}>Your Recipe App</Heading>
      
      <Input 
        placeholder="Zoek een recept of label (bijv. Vegan)..." 
        mb={8} 
        w={{ base: "100%", md: "400px" }} 
        // FIX: Beter contrast voor de zoekbalk toegevoegd
        bg={isDark ? "gray.700" : "white"}
        color={isDark ? "white" : "black"}
        _placeholder={{ color: isDark ? "gray.300" : "gray.500" }}
        onChange={(e) => setSearchQuery(e.target.value)} 
      />
      
      {/* FIX: Als er 0 recepten overblijven, laat dan deze 'niet gevonden' melding zien */}
      {matchedRecipes.length === 0 ? (
        <Text fontSize="xl" color={isDark ? "gray.300" : "gray.600"} mt={8} textAlign="center">
          Oeps! Er zijn geen recepten gevonden voor "{searchQuery}".
        </Text>
      ) : (
        <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap={6} w="100%" maxW="1200px">
          {matchedRecipes.map((hit) => (
            <Box 
              key={hit.recipe.label}
              bg={isDark ? "gray.700" : "white"}
              borderRadius="xl" 
              overflow="hidden" 
              cursor="pointer" 
              onClick={() => clickFn(hit.recipe)}
              _hover={{ transform: "scale(1.05)", transition: "0.2s" }}
              boxShadow="md" 
            >
              <Image src={hit.recipe.image} alt={hit.recipe.label} h="200px" w="100%" objectFit="cover" />
              
              <Box p={4}>
                <Stack spacing={2} align="center">
                  
                  {/* FIX: Contrast van mealType verhoogd (gray.300 in plaats van gray.500 in dark mode) */}
                  <Text fontSize="xs" color={isDark ? "gray.300" : "gray.600"} textTransform="uppercase" fontWeight="bold">
                    {hit.recipe.mealType}
                  </Text>
                  
                  <Text fontWeight="bold" fontSize="lg" textAlign="center" color={isDark ? "white" : "black"}>
                    {hit.recipe.label}
                  </Text>

                  {/* FIX: Zelfde contrast fix voor het dishType */}
                  {hit.recipe.dishType && (
                    <Text fontSize="sm" color={isDark ? "gray.300" : "gray.600"}>
                      {hit.recipe.dishType}
                    </Text>
                  )}

                  <Stack direction="row" justify="center" flexWrap="wrap">
                    {hit.recipe.healthLabels.includes("Vegan") && (
                      <Badge colorScheme="purple">Vegan</Badge>
                    )}
                    {hit.recipe.healthLabels.includes("Vegetarian") && (
                      <Badge colorScheme="green">Vegetarian</Badge>
                    )}
                  </Stack>
                </Stack>
              </Box>
            </Box>
          ))}
        </SimpleGrid>
      )}
    </Center>
  );
};