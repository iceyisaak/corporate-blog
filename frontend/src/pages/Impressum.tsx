export const Impressum = () => {
  return (
    <div className="max-w-4xl mx-auto py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Impressum</h1>
      
      <div className="space-y-8">
        {/* Company Information */}
        <section className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Company Information</h2>
          <div className="space-y-4 text-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold text-gray-900">Company Name</h3>
                <p>AI Consultant GmbH</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Legal Form</h3>
                <p>Gesellschaft mit beschränkter Haftung (GmbH)</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Registered Office</h3>
                <p>123 AI Street<br />Tech City, TC 12345<br />Germany</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Commercial Register</h3>
                <p>Amtsgericht Tech City<br />HRB 123456</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Contact Information</h2>
          <div className="space-y-4 text-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold text-gray-900">Email</h3>
                <p>contact@aiconsultant.com</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Phone</h3>
                <p>+49 (0) 123 456 789</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Website</h3>
                <p>www.aiconsultant.com</p>
              </div>
            </div>
          </div>
        </section>

        {/* Management */}
        <section className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Management</h2>
          <div className="text-gray-700">
            <p className="mb-2"><strong>Managing Directors:</strong></p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Dr. Sarah Johnson (CEO)</li>
              <li>Michael Chen (CTO)</li>
            </ul>
          </div>
        </section>

        {/* VAT ID */}
        <section className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">VAT Identification</h2>
          <div className="text-gray-700">
            <p><strong>VAT ID:</strong> DE123456789</p>
            <p className="mt-2 text-sm text-gray-500">
              Responsible for content according to § 55 Abs. 2 RStV: Dr. Sarah Johnson
            </p>
          </div>
        </section>

        {/* Dispute Resolution */}
        <section className="bg-gray-50 rounded-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Dispute Resolution</h2>
          <div className="text-gray-700 space-y-4">
            <p>
              The European Commission provides a platform for online dispute resolution (OS): 
              <a 
                href="https://ec.europa.eu/consumers/odr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary-600 hover:underline"
              >
                https://ec.europa.eu/consumers/odr
              </a>
            </p>
            <p>
              We are not obliged and not willing to participate in dispute resolution proceedings 
              before a consumer arbitration board.
            </p>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="bg-gray-50 rounded-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Disclaimer</h2>
          <div className="text-gray-700 space-y-4 text-sm">
            <p>
              <strong>Liability for Content:</strong> The contents of our pages have been created with the 
              greatest care. However, we cannot guarantee the contents' accuracy, completeness, or topicality. 
              As a service provider, we are responsible for our own content on these pages according to § 7 
              Abs.1 TMG (German Telemedia Act).
            </p>
            <p>
              <strong>Liability for Links:</strong> Our offer contains links to external websites of third 
              parties, on whose contents we have no influence. Therefore, we cannot assume any liability 
              for these external contents.
            </p>
            <p>
              <strong>Copyright:</strong> The content and works on these pages created by the site operator 
              are subject to German copyright law. Duplication, processing, distribution, and any kind of 
              exploitation outside the limits of copyright require the written consent of the respective 
              author or creator.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
