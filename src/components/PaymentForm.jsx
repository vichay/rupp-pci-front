import { useState } from 'react';

import {
  Box,
  Button,
  Card,
  Field,
  Heading,
  Input,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react';

const initialValues = {
  cardNumber: '',
  expiryDate: '',
  cvv: '',
  cardholderName: '',
};

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, '').slice(0, 19);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiryDate(value) {
  const digits = value.replace(/\D/g, '').slice(0, 4);

  if (digits.length <= 2) {
    return digits;
  }

  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function formatCvv(value) {
  return value.replace(/\D/g, '').slice(0, 4);
}

function isValidLuhn(cardNumber) {
  let sum = 0;
  let shouldDouble = false;

  for (let index = cardNumber.length - 1; index >= 0; index -= 1) {
    let digit = Number(cardNumber[index]);

    if (shouldDouble) {
      digit *= 2;

      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}

function validateField(name, value) {
  const trimmedValue = value.trim();

  switch (name) {
    case 'cardNumber': {
      const digits = value.replace(/\s/g, '');

      if (!trimmedValue) {
        return 'Card number is required.';
      }

      if (!/^\d+$/.test(digits)) {
        return 'Card number must contain digits only.';
      }

      if (digits.length < 13 || digits.length > 19) {
        return 'Card number must be between 13 and 19 digits.';
      }

      if (!isValidLuhn(digits)) {
        return 'Card number is invalid.';
      }

      return '';
    }
    case 'expiryDate': {
      if (!trimmedValue) {
        return 'Expiry date is required.';
      }

      const match = trimmedValue.match(/^(\d{2})\/(\d{2})$/);

      if (!match) {
        return 'Expiry date must be in MM/YY format.';
      }

      const month = Number(match[1]);
      const year = Number(`20${match[2]}`);

      if (month < 1 || month > 12) {
        return 'Expiry month must be between 01 and 12.';
      }

      const now = new Date();
      const currentMonth = now.getMonth() + 1;
      const currentYear = now.getFullYear();

      if (year < currentYear || (year === currentYear && month < currentMonth)) {
        return 'Card has expired.';
      }

      return '';
    }
    case 'cvv':
      if (!trimmedValue) {
        return 'CVV is required.';
      }

      if (!/^\d{3,4}$/.test(trimmedValue)) {
        return 'CVV must be 3 or 4 digits.';
      }

      return '';
    case 'cardholderName':
      if (!trimmedValue) {
        return 'Cardholder name is required.';
      }

      if (trimmedValue.length < 2) {
        return 'Cardholder name must be at least 2 characters.';
      }

      if (!/^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/.test(trimmedValue)) {
        return 'Cardholder name can only include letters, spaces, apostrophes, and hyphens.';
      }

      return '';
    default:
      return '';
  }
}

function validateForm(values) {
  return Object.keys(values).reduce((accumulator, key) => {
    const error = validateField(key, values[key]);

    if (error) {
      accumulator[key] = error;
    }

    return accumulator;
  }, {});
}

function PaymentForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submission, setSubmission] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    let nextValue = value;

    if (name === 'cardNumber') {
      nextValue = formatCardNumber(value);
    }

    if (name === 'expiryDate') {
      nextValue = formatExpiryDate(value);
    }

    if (name === 'cvv') {
      nextValue = formatCvv(value);
    }

    setValues((currentValues) => ({
      ...currentValues,
      [name]: nextValue,
    }));

    if (touched[name]) {
      setErrors((currentErrors) => ({
        ...currentErrors,
        [name]: validateField(name, nextValue),
      }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;

    setTouched((currentTouched) => ({
      ...currentTouched,
      [name]: true,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: validateField(name, value),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    setTouched({
      cardNumber: true,
      expiryDate: true,
      cvv: true,
      cardholderName: true,
    });

    if (Object.keys(nextErrors).length > 0) {
      setSubmission(null);
      return;
    }

    const formPayload = {
      cardNumber: values.cardNumber.trim(),
      expiryDate: values.expiryDate.trim(),
      cvv: values.cvv.trim(),
      cardholderName: values.cardholderName.trim(),
    };

    setSubmission(formPayload);
    console.log('Payment form payload', formPayload);
  };

  return (
    <Card.Root
      maxW="4xl"
      mx="auto"
      borderRadius="2xl"
      boxShadow="xl"
      overflow="hidden"
      bg="white"
    >
      <Card.Header pb={2}>
        <VStack align="stretch" spacing={4}>
          <Text
            fontSize="sm"
            fontWeight="bold"
            letterSpacing="widest"
            textTransform="uppercase"
            color="blue.600"
          >
            Payment Details
          </Text>
          <Heading size="lg" color="gray.800">
            Payment Form
          </Heading>
          <Text color="gray.600">Enter the card details below.</Text>
        </VStack>
      </Card.Header>

      <Card.Body pt={4}>
        <Box as="form" onSubmit={handleSubmit}>
          <VStack align="stretch" spacing={8}>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={5}>
              <Field.Root
                invalid={Boolean(touched.cardNumber && errors.cardNumber)}
                required
                gridColumn={{ base: 'auto', md: '1 / -1' }}
              >
                <Field.Label>
                  Card Number
                  <Field.RequiredIndicator />
                </Field.Label>
                <Input
                  name="cardNumber"
                  value={values.cardNumber}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="1234 5678 9012 3456"
                  autoComplete="cc-number"
                />
                <Field.ErrorText>
                  {touched.cardNumber ? errors.cardNumber : ''}
                </Field.ErrorText>
              </Field.Root>

              <Field.Root
                invalid={Boolean(touched.expiryDate && errors.expiryDate)}
                required
              >
                <Field.Label>
                  Expiry Date
                  <Field.RequiredIndicator />
                </Field.Label>
                <Input
                  name="expiryDate"
                  value={values.expiryDate}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="MM/YY"
                  autoComplete="cc-exp"
                />
                <Field.ErrorText>
                  {touched.expiryDate ? errors.expiryDate : ''}
                </Field.ErrorText>
              </Field.Root>

              <Field.Root invalid={Boolean(touched.cvv && errors.cvv)} required>
                <Field.Label>
                  CVV
                  <Field.RequiredIndicator />
                </Field.Label>
                <Input
                  name="cvv"
                  value={values.cvv}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="123"
                  autoComplete="cc-csc"
                />
                <Field.ErrorText>{touched.cvv ? errors.cvv : ''}</Field.ErrorText>
              </Field.Root>

              <Field.Root
                invalid={Boolean(
                  touched.cardholderName && errors.cardholderName,
                )}
                required
                gridColumn={{ base: 'auto', md: '1 / -1' }}
              >
                <Field.Label>
                  Cardholder Name
                  <Field.RequiredIndicator />
                </Field.Label>
                <Input
                  name="cardholderName"
                  value={values.cardholderName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Jane Doe"
                  autoComplete="cc-name"
                />
                <Field.ErrorText>
                  {touched.cardholderName ? errors.cardholderName : ''}
                </Field.ErrorText>
              </Field.Root>
            </SimpleGrid>

            <Button
              type="submit"
              colorPalette="blue"
              size="lg"
              alignSelf={{ base: 'stretch', md: 'flex-start' }}
              px={10}
            >
              Submit Payment
            </Button>

            {submission && (
              <Box
                borderRadius="xl"
                bg="green.50"
                borderWidth="1px"
                borderColor="green.100"
                p={4}
              >
                <Text fontWeight="semibold" mb={2} color="green.900">
                  Submitted values
                </Text>
                <Box
                  as="pre"
                  p={4}
                  borderRadius="lg"
                  bg="white"
                  color="gray.800"
                  fontSize="sm"
                  whiteSpace="pre-wrap"
                  overflowX="auto"
                >
                  {JSON.stringify(submission, null, 2)}
                </Box>
              </Box>
            )}
          </VStack>
        </Box>
      </Card.Body>
    </Card.Root>
  );
}

export default PaymentForm;
