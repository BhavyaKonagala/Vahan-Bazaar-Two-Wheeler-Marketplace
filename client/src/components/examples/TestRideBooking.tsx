import TestRideBooking from '../TestRideBooking';

export default function TestRideBookingExample() {
  return (
    <TestRideBooking
      vehicleName="Honda Activa 125"
      dealershipName="Vahan Bazar Central - Mumbai"
      onSubmit={(data) => console.log('Booking submitted:', data)}
    />
  );
}