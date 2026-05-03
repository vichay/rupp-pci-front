import { Box, Container } from '@chakra-ui/react';
import PaymentForm from './components/PaymentForm';

function App() {
  return (
    <Box
      minH="100vh"
      bgGradient="linear(to-br, blue.50, gray.100)"
      py={{ base: 8, md: 14 }}
      px={4}
    >
      <Container maxW="6xl">
        <PaymentForm />
      </Container>
    </Box>
  );
}

export default App;
