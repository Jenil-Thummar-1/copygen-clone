export default function Footer() {
    return (
      <footer className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-500" />
              <span className="font-bold text-lg tracking-wide">COPYGEN</span>
            </div>
  
            <p className="mt-4 text-gray-600">
              Save time. Get inspired. Automatically generate blog articles, website copy,
              landing pages & digital ads for your business in seconds.
            </p>
  
            <p className="mt-6 text-sm text-gray-500">
              © 2023 CopyGenAI. Template Made by Softnio
            </p>
          </div>
  
          <div>
            <h4 className="font-bold">USE CASE</h4>
            <ul className="mt-4 space-y-2 text-gray-600">
              <li>AI Writer</li>
              <li>AI Article Writer</li>
              <li>Content Generator</li>
              <li>AI Content Writing</li>
              <li>Content Rewriter</li>
              <li>Blog Post Writer</li>
            </ul>
          </div>
  
          <div>
            <h4 className="font-bold">ABOUT</h4>
            <ul className="mt-4 space-y-2 text-gray-600">
              <li>Pricing</li>
              <li>Login</li>
              <li>Signup</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>
  
          <div>
            <h4 className="font-bold">COPYGEN</h4>
            <ul className="mt-4 space-y-2 text-gray-600">
              <li>Contact Us</li>
              <li>FAQs</li>
              <li>Affiliate Program</li>
            </ul>
          </div>
        </div>
      </footer>
    );
  }
  