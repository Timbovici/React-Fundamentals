import { Flex, Heading, Image, Button, Text, Box, SimpleGrid, Badge, Stack } from '@chakra-ui/react';

export const RecipePage = ({ item, clickFn, isDark, toggleDark }) => {
  return (
    // FIX: Flex in plaats van Center gebruikt, zodat lange recepten niet aan de bovenkant buiten beeld vallen!
    <Flex flexDir="column" alignItems="center" bg={isDark ? "gray.900" : "orange.50"} minH="100vh" p={{ base: 4, md: 8 }}>
      
      <Stack direction="row" mb={8} w="100%" maxW="1000px" justify="space-between">
        <Button colorScheme="teal" onClick={() => clickFn()}>
          🡠 Terug naar overzicht
        </Button>
        <Button onClick={toggleDark}>
          Switch to {isDark ? 'Light' : 'Dark'} Mode
        </Button>
      </Stack>

      <Box 
        bg={isDark ? "gray.800" : "white"} 
        p={{ base: 4, md: 8 }} 
        borderRadius="xl" 
        maxW="1000px" 
        w="100%" 
        boxShadow="lg"
      >
        <Heading mb={6} textAlign="center" color={isDark ? "white" : "black"}>
          {item.label}
        </Heading>

        <SimpleGrid columns={{ base: 1, md: 2 }} gap={8}>
          <Box>
            <Image 
              src={item.image} 
              alt={item.label} 
              borderRadius="md" 
              w="100%" 
              maxH="400px" 
              objectFit="cover" 
              mb={4} 
            />
            <Stack direction="row" spacing={8} mt={4} justify="center" color={isDark ? "white" : "black"}>
              <Text fontSize="lg"><Text as="b">Kooktijd:</Text> {item.totalTime || 0} min</Text>
              <Text fontSize="lg"><Text as="b">Porties:</Text> {item.yield || "Onbekend"}</Text>
            </Stack>
          </Box>

          <Stack spacing={6} color={isDark ? "white" : "black"}>
            <Box>
              <Heading size="md" mb={2}>Ingrediënten</Heading>
              <Stack spacing={1}>
                {item.ingredientLines?.map((ingredient, index) => (
                  <Text key={index}>• {ingredient}</Text>
                ))}
              </Stack>
            </Box>

            {item.healthLabels?.length > 0 && (
              <Box>
                <Heading size="md" mb={2}>Health Labels</Heading>
                <Stack direction="row" flexWrap="wrap" gap={2}>
                  {item.healthLabels.map((label) => (
                    <Badge key={label} colorScheme="purple">{label}</Badge>
                  ))}
                </Stack>
              </Box>
            )}

            {item.dietLabels?.length > 0 && (
              <Box>
                <Heading size="md" mb={2}>Diet Labels</Heading>
                <Stack direction="row" flexWrap="wrap" gap={2}>
                  {item.dietLabels.map((label) => (
                    <Badge key={label} colorScheme="green">{label}</Badge>
                  ))}
                </Stack>
              </Box>
            )}

            {item.cautions?.length > 0 && (
              <Box>
                <Heading size="md" mb={2}>Waarschuwingen</Heading>
                <Stack direction="row" flexWrap="wrap" gap={2}>
                  {item.cautions.map((caution) => (
                    <Badge key={caution} colorScheme="red">{caution}</Badge>
                  ))}
                </Stack>
              </Box>
            )}
          </Stack>
        </SimpleGrid>
      </Box>
    </Flex>
  );
};