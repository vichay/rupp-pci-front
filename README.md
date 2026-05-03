# PCI Frontend Demo

A small React + Vite + Chakra UI payment form demo.

The current implementation renders four payment-related inputs:

- Card Number
- Expiry Date
- CVV
- Cardholder Name

This project is a frontend assignment-style demo, not a production-ready payment integration.

## Stack

- React 19
- Vite 8
- Chakra UI 3

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite, typically `http://localhost:5173`.

## Available Scripts

Run the app in development mode:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Validation Behavior

The form validates each field individually.

### Card Number

- Required
- Digits only after formatting spaces are removed
- Must be between 13 and 19 digits
- Checked with the Luhn algorithm
- Automatically formatted with spaces every 4 digits

### Expiry Date

- Required
- Must match `MM/YY`
- Month must be between `01` and `12`
- Must not be in the past
- Automatically formatted as `MM/YY`

### CVV

- Required
- Must be 3 or 4 digits
- Non-numeric characters are stripped

### Cardholder Name

- Required
- Minimum 2 characters
- Allows letters, spaces, apostrophes, and hyphens

Validation errors appear when a field is blurred and again on submit.

## Submit Behavior

On submit:

- The form prevents the default browser submission
- All fields are validated
- If valid, the entered values are displayed in a result panel
- The submitted values are also logged to the browser console

## Project Structure

```text
src/
  App.jsx
  main.jsx
  components/
    PaymentForm.jsx
index.html
package.json
vite.config.js
```

## Notes

- `src/main.jsx` sets up `ChakraProvider`
- `src/App.jsx` renders the page container
- `src/components/PaymentForm.jsx` contains the form UI, formatting logic, and validation

## Security Warning

This demo currently uses normal React-controlled inputs for card data and keeps that data in component state. That is acceptable for a frontend exercise, but it is not PCI-safe for a real payment product.

In a production payment flow, card number, expiry date, and CVV should be collected through provider-hosted secure fields such as:

- Stripe Elements
- Braintree Hosted Fields
- Adyen Components
