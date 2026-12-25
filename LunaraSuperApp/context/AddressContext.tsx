import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type AddressLabel = 'Home' | 'Work' | 'Other';

export interface Address {
  id: string;
  label: AddressLabel;
  fullName: string;
  phone: string;
  houseNumber: string;
  streetArea: string;
  landmark: string;
}

export type NewAddress = Omit<Address, 'id'>;

export const INITIAL_ADDRESSES: Address[] = [
  {
    id: 'addr-home',
    label: 'Home',
    fullName: 'Ama Mensah',
    phone: '+233 24 555 0142',
    houseNumber: 'House 12',
    streetArea: 'Boadi, Kumasi',
    landmark: 'Opposite Boadi Market',
  },
  {
    id: 'addr-work',
    label: 'Work',
    fullName: 'Ama Mensah',
    phone: '+233 24 555 0142',
    houseNumber: 'KNUST Main Gate',
    streetArea: 'KNUST, Kumasi',
    landmark: 'Commercial Area',
  },
  {
    id: 'addr-other',
    label: 'Other',
    fullName: 'Ama Mensah',
    phone: '+233 24 555 0142',
    houseNumber: '5 Adum High Street',
    streetArea: 'Adum, Kumasi',
    landmark: 'Near Adum Post Office',
  },
];

export function formatAddressLine(address: Address) {
  return [address.houseNumber, address.streetArea].filter(Boolean).join(', ');
}

interface AddressContextValue {
  addresses: Address[];
  selectedAddressId: string;
  selectedAddress: Address;
  addAddress: (address: NewAddress) => Address;
  selectAddress: (id: string) => void;
}

const AddressContext = createContext<AddressContextValue | null>(null);

export function AddressProvider({ children }: { children: ReactNode }) {
  const [addresses, setAddresses] = useState<Address[]>(INITIAL_ADDRESSES);
  const [selectedAddressId, setSelectedAddressId] = useState(
    INITIAL_ADDRESSES[0].id,
  );

  const addAddress = useCallback((address: NewAddress) => {
    const newAddress: Address = {
      ...address,
      id: `addr-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    };
    setAddresses((previous) => [...previous, newAddress]);
    setSelectedAddressId(newAddress.id);
    return newAddress;
  }, []);

  const selectAddress = useCallback((id: string) => {
    setSelectedAddressId(id);
  }, []);

  const value = useMemo(() => {
    const selectedAddress =
      addresses.find((address) => address.id === selectedAddressId) ??
      addresses[0];
    return {
      addresses,
      selectedAddressId,
      selectedAddress,
      addAddress,
      selectAddress,
    };
  }, [addresses, selectedAddressId, addAddress, selectAddress]);

  return (
    <AddressContext.Provider value={value}>{children}</AddressContext.Provider>
  );
}

export function useAddresses() {
  const context = useContext(AddressContext);
  if (!context) {
    throw new Error('useAddresses must be used inside an AddressProvider');
  }
  return context;
}
