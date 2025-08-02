# 💎 React UI Kit

Reusable modern UI components built with React + TypeScript + Tailwind CSS

## 🧩 Components
- ✨ Button (primary, outline, danger)
- 📦 Card
- 🧊 Modal (animated)

## 🛠 Usage

```tsx
import { Button, Card, Modal } from './components';
# 🌟 React UI Components Library

A beautifully designed **React + TypeScript** component library with reusable, customizable UI elements like **Buttons**, **Cards**, and **Modals**, styled using **Tailwind CSS** and animated for modern, clean interfaces.

---

## 📦 Features

- ⚛️ Built with **React** and **TypeScript**
- 🎨 Styled using **Tailwind CSS**
- ✨ Includes:
  - Reusable `Button` (Primary, Outline, Danger)
  - Stylish `Card` component
  - Animated `Modal` with backdrop blur
- 🧩 Easily pluggable in any React project
- 📱 Responsive and accessible

---

## 🚀 Demo Preview

![demo-preview](./public/demo-preview.gif)  
*Interactive UI with open/close modals, clickable buttons, and styled cards*

---

## 🛠 Installation

1. **Clone the repository**

```bash
git clone https://github.com/your-username/react-ui-kit.git
cd react-ui-kit
Install dependencies

bash
Copy
Edit
npm install
Start the development server

bash
Copy
Edit
npm run dev
📚 Usage Guidelines
Import the components into your React project:

tsx
Copy
Edit
import { Button, Card, Modal } from './components';
🧩 Example
tsx
Copy
Edit
<Card title="React UI Kit">
  <p>This is a simple card with a button below:</p>
  <Button onClick={() => alert('Clicked!')}>Click Me</Button>
</Card>
🧊 Modal Example
tsx
Copy
Edit
<Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
  <h2>This is a modal</h2>
  <Button onClick={() => setModalOpen(false)}>Close</Button>
</Modal>
