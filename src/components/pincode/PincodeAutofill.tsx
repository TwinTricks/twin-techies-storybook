import { useEffect, useState } from 'react';
import { findByPincode, isValidPincode } from '../../lib/pincode-browser';

interface AddressFields {
  state: string;
  district: string;
  postOffice: string;
}

const EMPTY: AddressFields = { state: '', district: '', postOffice: '' };

export function PincodeAutofill() {
  const [name, setName] = useState('');
  const [street, setStreet] = useState('');
  const [pincode, setPincode] = useState('');
  const [auto, setAuto] = useState<AddressFields>(EMPTY);
  const [hint, setHint] = useState<string | null>(null);

  useEffect(() => {
    const trimmed = pincode.trim();
    if (trimmed.length === 0) {
      setAuto(EMPTY);
      setHint(null);
      return;
    }
    if (trimmed.length < 6) {
      setAuto(EMPTY);
      setHint(null);
      return;
    }
    if (!isValidPincode(trimmed)) {
      setAuto(EMPTY);
      setHint('Invalid pincode format.');
      return;
    }
    const result = findByPincode(trimmed);
    if (!result) {
      setAuto(EMPTY);
      setHint('No address found for this pincode.');
      return;
    }
    setHint(null);
    setAuto({
      state: result.state,
      district: result.district,
      postOffice: result.offices[0]?.name ?? '',
    });
  }, [pincode]);

  const handlePincode = (raw: string) => {
    setPincode(raw.replace(/\D/g, '').slice(0, 6));
  };

  const inputCls =
    'border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-brand';
  const readonlyCls =
    'border border-gray-200 rounded-md px-3 py-2 w-full bg-gray-50 text-gray-700';

  return (
    <div className="max-w-3xl w-full space-y-4 text-gray-900">
      <div className="rounded-lg border border-gray-200 p-5 bg-white space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-brand">Checkout — shipping address</h3>
          <p className="text-sm text-gray-500">
            Type a pincode to auto-fill state, district and the nearest post office.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Full name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Priya Sharma"
              className={inputCls}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Street address</label>
            <input
              type="text"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              placeholder="221B, MG Road"
              className={inputCls}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
            <input
              type="text"
              inputMode="numeric"
              value={pincode}
              onChange={(e) => handlePincode(e.target.value)}
              placeholder="400001"
              className={inputCls}
            />
            {hint && <p className="mt-1 text-xs text-amber-700">{hint}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">State (auto)</label>
            <input type="text" readOnly value={auto.state} className={readonlyCls} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">District (auto)</label>
            <input type="text" readOnly value={auto.district} className={readonlyCls} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nearest post office (auto)
            </label>
            <input type="text" readOnly value={auto.postOffice} className={readonlyCls} />
          </div>
        </div>
      </div>

      <pre className="bg-gray-900 text-gray-100 rounded-md p-3 text-xs font-mono overflow-x-auto">
        {`import { findByPincode } from '@twin.techies/india-pincode';

function onPincodeChange(value: string) {
  const result = findByPincode(value);
  if (!result) return; // invalid or not found
  setState(result.state);
  setDistrict(result.district);
  setPostOffice(result.offices[0]?.name ?? '');
}`}
      </pre>
    </div>
  );
}
