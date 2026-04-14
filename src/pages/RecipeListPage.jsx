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
    <Center flexDir="column" bg={isDark ? "gray.800" : "gray.100"} minH="100vh" p={8}>
      
      <Button onClick={toggleDark} mb={4} alignSelf={{ base: "center", md: "flex-end" }}>
        Switch to {isDark ? 'Light' : 'Dark'} Mode
      </Button>

      <Heading mb={4} color={isDark ? "white" : "black"}>Your Recipe App</Heading>
      
      <Input 
        placeholder="Zoek een recept of label (bijv. Vegan)..." 
        mb={8} 
        w={{ base: "100%", md: "400px" }} 
        bg={isDark ? "gray.700" : "white"}
        color={isDark ? "white" : "black"}
        onChange={(e) => setSearchQuery(e.target.value)} 
      />
      
      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap={6}>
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
                <Text fontSize="xs" color="gray.500" textTransform="uppercase" fontWeight="bold">
                  {hit.recipe.mealType}
                </Text>
                
                <Text fontWeight="bold" fontSize="lg" textAlign="center" color={isDark ? "white" : "black"}>
                  {hit.recipe.label}
                </Text>

                {/* DishType is weer helemaal terug! */}
                {hit.recipe.dishType && (
                  <Text fontSize="sm" color="gray.500">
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
    </Center>
  );
};