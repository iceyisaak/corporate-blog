export const Legal = () => {
  return (
    <div className="max-w-4xl mx-auto py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Legal Information</h1>
      
      <div className="space-y-8">
        {/* Privacy Policy */}
        <section className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Privacy Policy</h2>
          <div className="space-y-4 text-gray-700">
            <p className="text-sm text-gray-500 mb-4">Last updated: January 2026</p>
            
            <h3 className="font-semibold text-gray-900 mt-6">1. Introduction</h3>
            <p>
              AI Consultant GmbH ("we", "our", or "us") is committed to protecting your privacy. 
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
              when you visit our website and use our services.
            </p>

            <h3 className="font-semibold text-gray-900 mt-6">2. Information We Collect</h3>
            <p className="mb-2">We may collect the following types of information:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Personal Information:</strong> Name, email address, phone number, company name</li>
              <li><strong>Account Information:</strong> Username, password, profile details</li>
              <li><strong>Usage Data:</strong> IP address, browser type, pages visited, time spent</li>
              <li><strong>Cookies:</strong> We use cookies to enhance your browsing experience</li>
            </ul>

            <h3 className="font-semibold text-gray-900 mt-6">3. How We Use Your Information</h3>
            <p className="mb-2">We use the collected information for:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Providing and maintaining our services</li>
              <li>Improving user experience</li>
              <li>Communicating with you about services and updates</li>
              <li>Analyzing usage patterns and trends</li>
              <li>Ensuring security and preventing fraud</li>
            </ul>

            <h3 className="font-semibold text-gray-900 mt-6">4. Data Security</h3>
            <p>
              We implement appropriate technical and organizational security measures to protect 
              your personal information. However, no method of transmission over the Internet is 
              100% secure, and we cannot guarantee absolute security.
            </p>

            <h3 className="font-semibold text-gray-900 mt-6">5. Your Rights</h3>
            <p className="mb-2">Under GDPR and applicable data protection laws, you have the right to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Access your personal data</li>
              <li>Correct inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Object to processing</li>
              <li>Data portability</li>
              <li>Withdraw consent</li>
            </ul>

            <h3 className="font-semibold text-gray-900 mt-6">6. Contact Us</h3>
            <p>
              For any privacy-related questions or to exercise your rights, please contact us at: 
              <a href="mailto:privacy@aiconsultant.com" className="text-primary-600 hover:underline">
                privacy@aiconsultant.com
              </a>
            </p>
          </div>
        </section>

        {/* Terms of Service */}
        <section className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Terms of Service</h2>
          <div className="space-y-4 text-gray-700">
            <p className="text-sm text-gray-500 mb-4">Last updated: January 2026</p>

            <h3 className="font-semibold text-gray-900 mt-6">1. Acceptance of Terms</h3>
            <p>
              By accessing and using the AI Consultant website and services, you agree to be bound 
              by these Terms of Service. If you do not agree to these terms, please do not use our services.
            </p>

            <h3 className="font-semibold text-gray-900 mt-6">2. Use of Services</h3>
            <p className="mb-2">You agree to use our services only for lawful purposes and in accordance with these Terms. You agree not to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Use the services in any way that violates applicable laws</li>
              <li>Attempt to gain unauthorized access to any part of the services</li>
              <li>Interfere with or disrupt the services</li>
              <li>Upload or transmit malicious code</li>
              <li>Collect or harvest personal information of other users</li>
            </ul>

            <h3 className="font-semibold text-gray-900 mt-6">3. Intellectual Property</h3>
            <p>
              All content on this website, including text, graphics, logos, images, and software, 
              is the property of AI Consultant GmbH and is protected by copyright, trademark, and 
              other intellectual property laws. You may not reproduce, distribute, or create 
              derivative works without our express written permission.
            </p>

            <h3 className="font-semibold text-gray-900 mt-6">4. Disclaimer of Warranties</h3>
            <p>
              The services are provided on an "as is" and "as available" basis. We make no 
              warranties, expressed or implied, regarding the services' reliability, availability, 
              or fitness for a particular purpose.
            </p>

            <h3 className="font-semibold text-gray-900 mt-6">5. Limitation of Liability</h3>
            <p>
              To the maximum extent permitted by law, AI Consultant GmbH shall not be liable for 
              any indirect, incidental, special, consequential, or punitive damages arising from 
              your use of the services.
            </p>

            <h3 className="font-semibold text-gray-900 mt-6">6. Changes to Terms</h3>
            <p>
              We reserve the right to modify these Terms at any time. We will notify you of any 
              changes by posting the new Terms on this page. Your continued use of the services 
              after such modifications constitutes your acceptance of the revised Terms.
            </p>

            <h3 className="font-semibold text-gray-900 mt-6">7. Governing Law</h3>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of 
              Germany, without regard to its conflict of law provisions.
            </p>

            <h3 className="font-semibold text-gray-900 mt-6">8. Contact Information</h3>
            <p>
              For questions about these Terms, please contact us at: 
              <a href="mailto:legal@aiconsultant.com" className="text-primary-600 hover:underline">
                legal@aiconsultant.com
              </a>
            </p>
          </div>
        </section>

        {/* Cookie Policy */}
        <section className="bg-gray-50 rounded-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Cookie Policy</h2>
          <div className="space-y-4 text-gray-700">
            <p>
              We use cookies and similar tracking technologies to enhance your browsing experience, 
              analyze site traffic, and understand where our audience is coming from.
            </p>
            <p className="mb-2"><strong>Types of cookies we use:</strong></p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Essential Cookies:</strong> Required for the website to function properly</li>
              <li><strong>Analytical Cookies:</strong> Help us understand how visitors interact with our website</li>
              <li><strong>Functional Cookies:</strong> Remember your preferences and settings</li>
            </ul>
            <p className="mt-4">
              You can control cookies through your browser settings. Please note that disabling 
              certain cookies may affect the functionality of our website.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
