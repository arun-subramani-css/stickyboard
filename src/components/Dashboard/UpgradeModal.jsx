import React from 'react';
import { Modal, Button } from '../Common';

const UpgradeModal = ({ isOpen, onClose }) => (
  <Modal isOpen={isOpen} onClose={onClose} title="Upgrade to Premium" size="lg">
    <div className="text-center mb-8">
      <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <span className="text-4xl">👑</span>
      </div>
      <h3 className="text-2xl font-bold text-gray-800 mb-2">Unlock Unlimited Projects</h3>
      <p className="text-gray-600">You've reached the free tier limit of 6 projects.</p>
    </div>
    
    <div className="grid md:grid-cols-2 gap-6 mb-8">
      <div className="p-6 bg-gray-50 rounded-2xl">
        <h4 className="font-semibold text-gray-800 mb-4">Free Tier</h4>
        <ul className="space-y-2 text-gray-600">
          <li className="flex items-center gap-2"><span className="text-green-500">✓</span> 6 projects</li>
          <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Unlimited notes</li>
          <li className="flex items-center gap-2"><span className="text-green-500">✓</span> All colors</li>
          <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Export/Import</li>
        </ul>
      </div>
      <div className="p-6 bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl border-2 border-violet-200">
        <h4 className="font-semibold text-violet-800 mb-4">Premium</h4>
        <ul className="space-y-2 text-gray-600">
          <li className="flex items-center gap-2"><span className="text-violet-500">✓</span> <strong>Unlimited</strong> projects</li>
          <li className="flex items-center gap-2"><span className="text-violet-500">✓</span> Unlimited notes</li>
          <li className="flex items-center gap-2"><span className="text-violet-500">✓</span> Priority support</li>
          <li className="flex items-center gap-2"><span className="text-violet-500">✓</span> Coming soon features</li>
        </ul>
        <p className="mt-4 text-2xl font-bold text-violet-600">$4.99/month</p>
      </div>
    </div>
    
    <div className="flex gap-3 justify-center">
      <Button variant="ghost" onClick={onClose}>Maybe Later</Button>
      <Button onClick={() => alert('Payment integration coming soon!')}>
        <span>👑</span> Upgrade Now
      </Button>
    </div>
  </Modal>
);

export default UpgradeModal;

