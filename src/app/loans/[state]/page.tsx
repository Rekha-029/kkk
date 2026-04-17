import { Metadata } from "next";
import Howitworks from "../../work/page"
type Props = {
  params: Promise<{
    state: string;
  }>;
};

function formatStateName(state?: string) {
  if (!state) return "";
  return state.charAt(0).toUpperCase() + state.slice(1);
}

// ✅ FIXED Metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params; // 🔥 fix
  const stateName = formatStateName(resolvedParams.state);

  return {
    // title: `Personal Loan in ${stateName} - Instant Approval`,
    // description: `Apply for personal loan in ${stateName} with low interest rates.`,
  };
}

// ✅ Static params (same)
export async function generateStaticParams() {
  const states = ["rajasthan", "gujarat", "maharashtra", "haryana", "uttar-pradesh", "keral", "sikkim", "odisha", "meghalya", "tamilnadu"];
  return states.map((state) => ({ state }));
}

// ✅ FIXED Page
export default async function LoanPage({ params }: Props) {
  const resolvedParams = await params; // 🔥 fix

  console.log("Resolved params:", resolvedParams);

  const stateName = formatStateName(resolvedParams.state);

  return (
    <main className="min-h-screen mt-10 bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8 mt-10">

        {/* <h2 className="text-red-500"> */}
          {/* Params: {JSON.stringify(resolvedParams)} */}
        {/* </h2> */}

        <h1 className="text-3xl font-bold mb-4">
          Personal Loan in {stateName}
        </h1>
        {/* <h1 className="text-3xl font-bold mb-4">
  Personal Loan in {stateName}
</h1> */}

<p className="text-gray-600">
  Get instant personal loan in {stateName} with minimal documentation and quick approval.
</p>

<button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition duration-300">
  Apply Now
</button>

      </div>
       <div className="grid md:grid-cols-2 gap-6 p-6">
      
      {/* Left Card */}
      <div className="border rounded-xl p-6 shadow-sm bg-gray-50">
        <h2 className="text-xl font-semibold mb-4">
          Quick Personal Loans
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-gray-700">
          <li>Fast approval process</li>
          <li>Competitive interest rates</li>
          <li>Flexible repayment terms</li>
          <li>Minimal documentation</li>
        </ul>
      </div>

      {/* Right Card */}
      <div className="border rounded-xl p-6 shadow-sm bg-gray-50">
        <h2 className="text-xl font-semibold mb-4">
          Why Choose Us
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-gray-700">
          <li>Trusted by thousands in Sikkim</li>
          <li>24/7 customer support</li>
          <li>Secure and confidential process</li>
          <li>No hidden charges</li>
        </ul>
      </div>

    </div>
      <div>

      </div>
 <Howitworks/>
    </main>
   

  );
}