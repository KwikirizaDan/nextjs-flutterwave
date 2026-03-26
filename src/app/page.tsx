import FlutterwavePayment from '@/components/FlutterwavePayment';

export default function Home() {
  return (
    <main className="min-h-screen p-24 bg-gray-50">
      <div className="max-w-5xl mx-auto flex flex-col items-center justify-center font-sans">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl mb-8">
          Next.js Flutterwave Payment Integration
        </h1>
        <p className="text-xl text-gray-500 mb-12 text-center max-w-2xl">
          Complete your payment securely using MTN or Airtel Mobile Money in Uganda (UGX).
        </p>

        <div className="w-full">
          <FlutterwavePayment />
        </div>
      </div>
    </main>
  );
}
