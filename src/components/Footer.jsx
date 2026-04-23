import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer({ elementProps = {} }) {
  const {
    contactLinks = [
      { id: '1', text: 'hello@brandname.com', url: 'mailto:hello@brandname.com' },
      { id: '2', text: '+1 234 567 890', url: 'tel:+1234567890' }
    ]
  } = elementProps;

  return (
    <footer className="w-full h-full bg-white border-t border-gray-100 p-8 flex flex-col justify-between">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 bg-blue-600 rounded-md"></div>
            <span className="font-bold text-lg text-gray-900">BrandName</span>
          </div>
          <p className="text-sm text-gray-500 mb-6 max-w-xs">
            We build digital products that empower people.
          </p>
          <div className="flex gap-4 text-gray-400">
            <span className="text-sm hover:text-blue-600 cursor-pointer">Facebook</span>
            <span className="text-sm hover:text-blue-400 cursor-pointer">Twitter</span>
            <span className="text-sm hover:text-blue-700 cursor-pointer">LinkedIn</span>
            <span className="text-sm hover:text-pink-600 cursor-pointer">Instagram</span>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm text-gray-600">
            {contactLinks.map((link) => (
              <li key={link.id} className="flex items-center gap-3">
                {link.url.startsWith('mailto:') ? (
                  <Mail className="w-4 h-4 text-gray-400" />
                ) : link.url.startsWith('tel:') ? (
                  <Phone className="w-4 h-4 text-gray-400" />
                ) : (
                  <MapPin className="w-4 h-4 text-gray-400" />
                )}
                <a href={link.url} className="hover:text-blue-600 transition-colors">
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-4">We'd love your feedback</h4>
          <form className="flex flex-col gap-3">
            <textarea 
              rows="3" 
              placeholder="Your feedback..." 
              className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            ></textarea>
            <button type="button" className="bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors self-start">
              Submit
            </button>
          </form>
        </div>
      </div>
      
      <div className="mt-8 pt-8 border-t border-gray-100 text-center text-sm text-gray-400">
        &copy; 2026 BrandName. All rights reserved.
      </div>
    </footer>
  );
}
