'use client';

/*
import { admissions } from "@/lib/contact";
import React from 'react';
import Link from 'next/link';
import { counsellors } from '@/data/applyPageData';

export function OriginalCounsellorContact() {
  return (
    <aside className="bg-white ">
      <div className="mb-6 text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          Need Help? Contact Our Team
        </h3>
        <p className="text-gray-600">
          Our admissions counsellors are here to guide you through the application process!
        </p>
      </div>

      <div className="space-y-6 flex gap-2">
        {counsellors.map((counsellor) => (
          <div
            key={counsellor.id}
            className="  p-5 "
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-start  gap-4">
              <div className="flex-1 text-center sm:text-left w-full">
                <h4 className="text-lg font-bold text-gray-900">{counsellor.name}</h4>
                <p className="text-green-700 font-medium text-sm mb-3">{counsellor.role}</p>

                <div className="space-y-2 text-sm">
                  <div className="flex items-start justify-center sm:justify-start gap-2">
                    <span className="text-[#5f6368] font-semibold mt-0.5">Email:</span>
                    <a
                      href={`mailto:${counsellor.email}`}
                      className="text-green-700 hover:text-green-800 hover:underline transition-colors break-all"
                    >
                      {counsellor.email}
                    </a>
                  </div>

                  <div className="flex items-center justify-center sm:justify-start gap-2">
                    <span className="text-[#5f6368] font-semibold">Phone:</span>
                    <a
                      href={`tel:${counsellor.phone}`}
                      className="text-green-700 hover:text-green-800 hover:underline transition-colors"
                    >
                      {counsellor.phone}
                    </a>
                  </div>


                  <a
                    href={`tel:${counsellor.phone.replace(/\s/g, '')}`}
                    className="inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-2 px-4 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg text-sm"
                  >
                    Call Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-center p-4 ">
        <p className="text-sm text-gray-500 mb-2 font-medium">Available Monday to Friday, 10 AM - 7 PM IST</p>
        <p className="text-sm text-[#5f6368]">
          <span className="font-semibold">General Inquiries:</span>{' '}
          <a
            href={`mailto:${admissions.email}`}
            className="text-green-700 font-semibold hover:underline"
          >
            {admissions.email}
          </a>
        </p>
        <p className="text-xs text-gray-600 mt-2">
          Our team typically responds within 24 hours during business days
        </p>
      </div>
    </aside>
  );
}
*/

export default function CounsellorContact() {
  return null;
}
