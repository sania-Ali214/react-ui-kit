import { useState } from "react";
import { Button, Card, Modal } from "./components";

function App() {
  const [isModalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-tr from-blue-50 via-purple-50 to-pink-50 p-6 space-y-6">
      <Card title="React UI Components">
        <p className="mb-4">
          This is a stylish card with a reusable button component and modal.
        </p>
        <div className="space-x-2">
          <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
          <Button variant="outline">Secondary</Button>
          <Button variant="danger">Delete</Button>
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)}>
        <h2 className="text-xl font-bold mb-2">This is a Modal</h2>
        <p className="mb-4">Reusable and animated using Tailwind CSS</p>
        <Button onClick={() => setModalOpen(false)}>Close</Button>
      </Modal>
    </div>
  );
}

export default App;
